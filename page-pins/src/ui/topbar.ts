/**
 * Top Bar Component
 * Creates and manages the Page Pins top bar UI in Shadow DOM
 */

import { topBarStyles } from './styles';
import {
    Pin,
    createPagePin,
    getContainerFromSelector,
    scrollContainer,
    getScrollPosition,
    findScrollContainerFromViewport
} from '../lib/types';
import { getPinsForCurrentUrl, addPin, deletePin, updatePin } from '../lib/storage';
import {
    createElementPin,
    findAnchorRangeNear,
    findAnchoredElement,
    highlightElement,
    highlightRange,
    scrollToElement,
    scrollToRange
} from '../lib/anchor';
import { getPageChunks, TextChunk } from '../lib/chunker';
import { exactSearch, SearchResult, createMatchRange, findQueryInElement } from '../lib/search';

/**
 * Creates the top bar HTML structure
 */
function createTopBarHTML(): string {
    return `
    <style>${topBarStyles}</style>
    
    <div class="topbar" id="topbar">
      <div class="topbar-left">
        <div class="pin-list" id="pin-list">
          <span class="empty-hint">暂无 Pin，点击 Pin 添加</span>
        </div>
      </div>

      <div class="topbar-right">
        <div class="search-container" id="search-container">
          <input 
            type="text" 
            class="search-input" 
            id="search-input" 
            placeholder="查找定位..."
          />
          <div class="search-results" id="search-results" style="display: none;"></div>
        </div>

        <button class="add-pin-btn" id="add-pin-btn">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Pin
        </button>
      </div>
    </div>
    
    <button class="toggle-btn" id="toggle-btn" title="折叠/展开">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>

    <div class="toast" id="toast" role="status" aria-live="polite"></div>
  `;
}

/**
 * TopBar class - manages the top bar UI component
 */
export class TopBar {
    private hostElement: HTMLDivElement;
    private shadowRoot: ShadowRoot;
    private isCollapsed: boolean = false;
    private pins: Pin[] = [];
    private isSelecting: boolean = false;
    private rebindPinId: string | null = null;
    private editingPinId: string | null = null;
    private lastHighlightedElement: HTMLElement | null = null;
    private toastTimeout: number | null = null;
    private previousCursor: string | null = null;
    private pendingSelectionRange: Range | null = null;
    private pendingSelectionElement: Element | null = null;
    private pendingSelectionAt: number = 0;
    private readonly pendingSelectionGraceMs: number = 1000;
    private lastAddPinAt: number = 0;

    // Search state
    private searchResults: SearchResult[] = [];
    private searchDebounceTimer: number | null = null;
    private pageChunks: TextChunk[] = [];
    private chunksInitialized: boolean = false;
    private currentSearchHighlight: HTMLElement | null = null;

    constructor() {
        // Create host element for Shadow DOM
        this.hostElement = document.createElement('div');
        this.hostElement.id = 'page-pins-root';

        // Create closed Shadow DOM for style isolation
        this.shadowRoot = this.hostElement.attachShadow({ mode: 'closed' });
        this.shadowRoot.innerHTML = createTopBarHTML();

        this.setupEventListeners();
        this.setupGlobalListeners();
    }

    /**
     * Setup global event listeners (outside Shadow DOM)
     */
    private setupGlobalListeners(): void {
        document.addEventListener('click', (e) => this.handleGlobalClick(e), true);

        // Hover highlight for selection mode
        document.addEventListener('mouseover', (e) => {
            if (this.isSelecting && !this.hostElement.contains(e.target as Node)) {
                this.handleSelectionHover(e.target as Element);
            }
        }, true);

        // Prevent default behavior when selecting
        document.addEventListener('mousedown', (e) => {
            if ((this.isSelecting || e.altKey) && !this.hostElement.contains(e.target as Node)) {
                // e.preventDefault(); // Optional: prevent text selection if desired
            }
        }, true);

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isSelecting) {
                this.setSelectionMode(false);
                this.showToast('已取消重新绑定');
            }
        });
    }

    /**
     * Handle hover during selection
     */
    private handleSelectionHover(element: Element): void {
        // Clear previous highlight
        if (this.lastHighlightedElement && this.lastHighlightedElement !== element) {
            this.lastHighlightedElement.style.outline = '';
            this.lastHighlightedElement = null;
        }

        if (element instanceof HTMLElement) {
            element.style.outline = '2px dashed #007bff';
            this.lastHighlightedElement = element;
        }
    }

    private clearHoverHighlight(): void {
        if (this.lastHighlightedElement) {
            this.lastHighlightedElement.style.outline = '';
            this.lastHighlightedElement = null;
        }
    }

    private setSelectionMode(active: boolean): void {
        this.isSelecting = active;
        if (active) {
            if (this.previousCursor === null) {
                this.previousCursor = document.body.style.cursor || '';
            }
            document.body.style.cursor = 'crosshair';
        } else if (this.previousCursor !== null) {
            document.body.style.cursor = this.previousCursor;
            this.previousCursor = null;
        }

        if (!active) {
            this.clearHoverHighlight();
            this.rebindPinId = null;
        }
    }

    /**
     * Handle global click events (capture phase)
     */
    private handleGlobalClick(e: MouseEvent): void {
        // Ignore clicks inside our top bar
        if (this.hostElement.contains(e.target as Node)) {
            return;
        }

        const target = this.getEventTargetElement(e);
        if (!target) {
            return;
        }

        // Check for Alt + Click (Element Pin creation)
        if (e.altKey && !this.isSelecting) {
            e.preventDefault();
            e.stopPropagation();
            void this.handleElementSelection(target, e, null);
            return;
        }

        // Handle rebind selection mode
        if (this.isSelecting) {
            e.preventDefault();
            e.stopPropagation();
            void this.handleElementSelection(target, e, this.rebindPinId);
            this.setSelectionMode(false);
        }
    }

    private getEventTargetElement(e: MouseEvent): Element | null {
        const target = e.target as Node | null;
        if (!target) return null;
        if (target instanceof Element) return target;
        return target.parentElement;
    }

    private getRangeFromPoint(e: MouseEvent): Range | null {
        const doc = document as Document & {
            caretRangeFromPoint?: (x: number, y: number) => Range | null;
            caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
        };

        if (doc.caretRangeFromPoint) {
            return doc.caretRangeFromPoint(e.clientX, e.clientY);
        }

        const position = doc.caretPositionFromPoint?.(e.clientX, e.clientY);
        if (position && position.offsetNode) {
            const range = document.createRange();
            range.setStart(position.offsetNode, position.offset);
            range.collapse(true);
            return range;
        }

        return null;
    }

    private isRangeWithinElement(range: Range, element: Element): boolean {
        const container = range.commonAncestorContainer;
        if (container instanceof Element) {
            return element.contains(container);
        }
        return container.parentElement ? element.contains(container.parentElement) : false;
    }

    private getRangeContainerElement(range: Range): Element | null {
        const container = range.commonAncestorContainer;
        if (container instanceof Element) {
            return container;
        }
        return container.parentElement;
    }

    private isElementInTopBar(element: Element): boolean {
        if (this.hostElement.contains(element)) {
            return true;
        }
        return this.shadowRoot.contains(element);
    }

    private captureSelectionForPin(): void {
        const selection = window.getSelection();
        if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            return;
        }

        const text = selection.toString().trim();
        if (!text) {
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            return;
        }

        const range = selection.getRangeAt(0);
        const element = this.getRangeContainerElement(range);
        if (!element || this.isElementInTopBar(element)) {
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            return;
        }

        this.pendingSelectionRange = range.cloneRange();
        this.pendingSelectionElement = element;
        this.pendingSelectionAt = Date.now();
    }

    private triggerAddPinFromButton(): void {
        const now = Date.now();
        if (now - this.lastAddPinAt < 400) {
            return;
        }
        this.lastAddPinAt = now;
        void this.handleAddPin(true);
    }

    private getSelectionContext(): { element: Element; range: Range } | null {
        if (!this.pendingSelectionRange || !this.pendingSelectionElement) {
            return null;
        }

        const selectionAge = Date.now() - this.pendingSelectionAt;
        if (selectionAge > this.pendingSelectionGraceMs) {
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            return null;
        }

        if (!document.contains(this.pendingSelectionElement)) {
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            return null;
        }

        return {
            element: this.pendingSelectionElement,
            range: this.pendingSelectionRange.cloneRange()
        };
    }

    private showToast(message: string, tone: 'info' | 'error' = 'info'): void {
        const toast = this.shadowRoot.getElementById('toast');
        if (!toast) return;

        if (!message) {
            this.hideToast();
            return;
        }

        toast.textContent = message;
        toast.classList.remove('info', 'error');
        toast.classList.add('show');
        if (tone === 'error') {
            toast.classList.add('error');
        }

        if (this.toastTimeout) {
            window.clearTimeout(this.toastTimeout);
        }

        this.toastTimeout = window.setTimeout(() => {
            this.hideToast();
        }, 2000);
    }

    private hideToast(): void {
        const toast = this.shadowRoot.getElementById('toast');
        if (!toast) return;
        toast.classList.remove('show', 'info', 'error');
        toast.textContent = '';
    }

    /**
     * Handle element selection for Pin creation or rebinding
     */
    private async handleElementSelection(element: Element, event?: MouseEvent, rebindPinId?: string | null): Promise<void> {
        try {
            const rangeHint = event ? this.getRangeFromPoint(event) : null;
            const usableRangeHint = rangeHint && this.isRangeWithinElement(rangeHint, element)
                ? rangeHint
                : null;

            // Apply highlight effect
            highlightElement(element);

            if (rebindPinId) {
                // Rebind existing pin
                const pin = this.pins.find(p => p.id === rebindPinId);
                if (pin) {
                    const newPinData = await createElementPin(element, usableRangeHint);

                    // Update pin data
                    pin.anchor = newPinData.anchor;
                    pin.scrollY = newPinData.scrollY;
                    pin.percent = newPinData.percent;
                    pin.containerSelector = newPinData.containerSelector;
                    pin.textElementSelector = newPinData.textElementSelector;
                    pin.isInvalid = false;

                    // Save updates
                    await updatePin(pin.id, {
                        anchor: pin.anchor,
                        scrollY: pin.scrollY,
                        percent: pin.percent,
                        containerSelector: pin.containerSelector,
                        textElementSelector: pin.textElementSelector,
                        isInvalid: false
                    });

                    this.renderPinList();
                    this.showToast('重新绑定成功');
                    console.log(`[Page Pins] Pin rebound: ${pin.label}`);
                }
            } else {
                // Create new Element Pin
                const pin = await createElementPin(element, usableRangeHint);
                await addPin(pin);
                this.pins.push(pin);
                this.renderPinList(pin.id); // Render and start editing
                console.log(`[Page Pins] Element Pin created: ${pin.label}`);
            }
        } catch (error) {
            console.error('[Page Pins] Failed to process element selection:', error);
            this.showToast('无法创建该位置的 Pin', 'error');
        }
    }

    /**
     * Start rebind mode for a pin
     */
    private startRebind(pinId: string): void {
        this.rebindPinId = pinId;
        this.setSelectionMode(true);
        this.showToast('重新绑定：请点击页面元素');
        console.log(`[Page Pins] Started rebinding for pin: ${pinId}. Please click on an element.`);
        // TODO: Show a toast or notification asking user to select an element
        // For now, reliance on console log or user intuition
    }

    /**
     * Mount the top bar to the document
     */
    mount(): void {
        const doMount = async () => {
            if (document.body) {
                document.body.prepend(this.hostElement);
                console.log('[Page Pins] Top bar mounted successfully');

                // Inject search highlight style to main document
                this.injectSearchHighlightStyle();

                // Load existing pins for this URL
                await this.loadPins();
            } else {
                console.error('[Page Pins] document.body not available');
            }
        };

        // Check document ready state
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', doMount);
            console.log('[Page Pins] Waiting for DOMContentLoaded...');
        } else {
            doMount();
        }
    }

    /**
     * Inject search highlight CSS into the main document
     */
    private injectSearchHighlightStyle(): void {
        if (document.getElementById('page-pins-search-style')) return;

        const style = document.createElement('style');
        style.id = 'page-pins-search-style';
        style.textContent = `
            .page-pins-search-highlight {
                background-color: #ffeb3b !important;
                outline: 2px solid #ff9800 !important;
                outline-offset: 1px;
                border-radius: 2px;
                animation: page-pins-search-pulse 0.3s ease-in-out;
            }
            
            @keyframes page-pins-search-pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.01); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Unmount the top bar from the document
     */
    unmount(): void {
        this.hostElement.remove();
        console.log('[Page Pins] Top bar unmounted');
    }

    /**
     * Load pins from storage and render
     */
    private getAnchorScope(pin: Pin, container: Element | Window): Element | undefined {
        if (pin.textElementSelector) {
            try {
                const exactElement = document.querySelector(pin.textElementSelector);
                if (exactElement) {
                    return exactElement;
                }
            } catch (error) {
                console.warn('[Page Pins] Invalid text element selector:', pin.textElementSelector, error);
            }
        }

        if (container instanceof Element && container !== document.body) {
            return container;
        }

        return undefined;
    }

    private async isElementPinValid(pin: Pin): Promise<boolean> {
        if (!pin.anchor) return false;

        const container = getContainerFromSelector(pin.containerSelector);
        const range = await this.resolveAnchorRange(pin, container);

        if (pin.anchor.exact.startsWith('[IMG:')) {
            const scope = this.getAnchorScope(pin, container);
            const element = await findAnchoredElement(pin.anchor, scope);
            return !!element;
        }

        return !!range;
    }

    private async resolveAnchorRange(pin: Pin, container: Element | Window): Promise<Range | null> {
        if (!pin.anchor || pin.anchor.exact.startsWith('[IMG:')) return null;
        const scope = this.getAnchorScope(pin, container);
        const containerScope = container instanceof Element ? container : document.body;
        const fallbackScope = containerScope !== scope ? containerScope : undefined;
        const positionScope = scope || containerScope;
        return await findAnchorRangeNear(pin.anchor, scope, fallbackScope, pin.scrollY, container, positionScope, pin.anchorX);
    }

    private async loadPins(): Promise<void> {
        try {
            this.pins = await getPinsForCurrentUrl();

            // Validate element pins
            for (const pin of this.pins) {
                if (pin.type === 'element' && pin.anchor) {
                    const isValid = await this.isElementPinValid(pin);

                    if (isValid && pin.isInvalid) {
                        pin.isInvalid = false;
                        await updatePin(pin.id, { isInvalid: false });
                    }
                }
            }

            this.renderPinList();
            console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`);
        } catch (error) {
            console.error('[Page Pins] Failed to load pins:', error);
        }
    }

    /**
     * Render the pin list
     */
    private renderPinList(newPinId?: string): void {
        const pinList = this.shadowRoot.getElementById('pin-list');
        if (!pinList) return;

        if (this.pins.length === 0) {
            pinList.innerHTML = '<span class="empty-hint">暂无 Pin，点击 Pin 添加</span>';
            return;
        }

        pinList.innerHTML = this.pins.map(pin => {
            const isEditing = this.editingPinId === pin.id;
            if (isEditing) {
                return `
                    <div class="pin-item editing" data-pin-id="${pin.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(pin.label)}" data-pin-id="${pin.id}" />
                    </div>
                `;
            }

            const invalidClass = pin.isInvalid ? 'invalid' : '';
            const rebindBtn = pin.isInvalid
                ? `<button class="pin-rebind" data-pin-id="${pin.id}" title="重新绑定">↻</button>`
                : '';

            return `
                <div class="pin-item ${invalidClass}" data-pin-id="${pin.id}">
                    <span class="pin-label">${this.escapeHtml(pin.label)}</span>
                    ${rebindBtn}
                    <button class="pin-delete" data-pin-id="${pin.id}" title="删除">×</button>
                </div>
            `;
        }).join('');

        // Add event handlers for pins
        this.pins.forEach(pin => {
            const pinElement = pinList.querySelector(`[data-pin-id="${pin.id}"]`) as HTMLElement;
            if (!pinElement) return;

            const isEditing = this.editingPinId === pin.id;

            if (isEditing) {
                // Setup editing input
                const input = pinElement.querySelector('.pin-input') as HTMLInputElement;
                if (input) {
                    // Focus and select all text
                    input.focus();
                    input.select();

                    // Handle Enter to save
                    input.addEventListener('keydown', (e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            this.saveRename(pin.id, input.value);
                        } else if (e.key === 'Escape') {
                            e.preventDefault();
                            this.cancelRename(pin);
                        }
                    });

                    // Handle blur to save
                    input.addEventListener('blur', () => {
                        // Use setTimeout to allow click events to fire first
                        setTimeout(() => {
                            if (this.editingPinId === pin.id) {
                                this.saveRename(pin.id, input.value);
                            }
                        }, 100);
                    });

                    // Prevent click propagation
                    input.addEventListener('click', (e) => e.stopPropagation());
                }
            } else {
                // Click to navigate (single click)
                pinElement.addEventListener('click', (e) => {
                    const target = e.target as HTMLElement;

                    // Handle rebind click
                    if (target.classList.contains('pin-rebind')) {
                        e.stopPropagation();
                        this.startRebind(pin.id);
                        return;
                    }

                    // Don't navigate if clicking delete button or rebind button or in editing mode
                    if (!target.classList.contains('pin-delete') && !target.classList.contains('pin-rebind') && !this.editingPinId) {
                        void this.navigateToPin(pin);
                    }
                });

                // Double click to edit
                const labelSpan = pinElement.querySelector('.pin-label') as HTMLElement;
                if (labelSpan) {
                    labelSpan.addEventListener('dblclick', (e) => {
                        e.stopPropagation();
                        this.startRename(pin.id);
                    });
                }

                // Delete button handler
                const deleteBtn = pinElement.querySelector('.pin-delete') as HTMLElement;
                if (deleteBtn) {
                    deleteBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        this.handleDeletePin(pin.id);
                    });
                }
            }
        });

        // If this is a newly created pin, start editing immediately
        if (newPinId) {
            this.startRename(newPinId);
        }
    }

    /**
     * Start renaming a pin
     */
    private startRename(pinId: string): void {
        this.editingPinId = pinId;
        this.renderPinList();
    }

    /**
     * Save the renamed pin
     */
    private async saveRename(pinId: string, newLabel: string): Promise<void> {
        const pin = this.pins.find(p => p.id === pinId);
        if (!pin) return;

        // Trim and validate
        const trimmedLabel = newLabel.trim();
        const finalLabel = trimmedLabel || pin.defaultLabel;

        // Truncate if too long (max 15 chars as per design doc)
        const truncatedLabel = finalLabel.length > 15 ? finalLabel.slice(0, 15) + '…' : finalLabel;

        // Update local state
        pin.label = truncatedLabel;
        this.editingPinId = null;

        // Save to storage
        try {
            await updatePin(pinId, { label: truncatedLabel });
            console.log(`[Page Pins] Pin renamed to: ${truncatedLabel}`);
        } catch (error) {
            console.error('[Page Pins] Failed to save rename:', error);
        }

        this.renderPinList();
    }

    /**
     * Cancel renaming (revert to default label)
     */
    private cancelRename(pin: Pin): void {
        this.editingPinId = null;
        this.renderPinList();
    }

    /**
     * Escape HTML to prevent XSS
     */
    private escapeHtml(text: string): string {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    /**
     * Navigate to a pin's position
     */
    private async navigateToPin(pin: Pin): Promise<void> {
        console.log(`[Page Pins] Navigating to pin: ${pin.label}`);

        // Get the correct scroll container (for SPA apps)
        const container = getContainerFromSelector(pin.containerSelector);

        // Handle Element Pin
        if (pin.type === 'element' && pin.anchor) {
            const scope = this.getAnchorScope(pin, container);

            if (pin.anchor.exact.startsWith('[IMG:')) {
                const element = await findAnchoredElement(pin.anchor, scope);
                if (element) {
                    await scrollToElement(element, container);
                    highlightElement(element);
                    if (pin.isInvalid) {
                        pin.isInvalid = false;
                        await updatePin(pin.id, { isInvalid: false });
                        this.renderPinList();
                    }
                    return;
                }

                await this.markPinInvalid(pin);
                return;
            }

            let range = await this.resolveAnchorRange(pin, container);
            if (range) {
                await scrollToRange(range, container);
                highlightRange(range);
                if (pin.isInvalid) {
                    pin.isInvalid = false;
                    await updatePin(pin.id, { isInvalid: false });
                    this.renderPinList();
                }
                return;
            }

            // If not found, scroll to stored position and retry once (handles virtualized DOM)
            if (typeof pin.scrollY === 'number') {
                scrollContainer(container, pin.scrollY);
                await new Promise(resolve => setTimeout(resolve, 400));
                range = await this.resolveAnchorRange(pin, container);
                if (range) {
                    await scrollToRange(range, container);
                    highlightRange(range);
                    if (pin.isInvalid) {
                        pin.isInvalid = false;
                        await updatePin(pin.id, { isInvalid: false });
                        this.renderPinList();
                    }
                    return;
                }
            }

            await this.markPinInvalid(pin);
            return;
        }

        // Fallback to Scroll Position (Page Pin)
        let targetContainer = container;
        const { scrollHeight, clientHeight } = getScrollPosition(targetContainer);
        if (scrollHeight - clientHeight <= 10) {
            const fallback = findScrollContainerFromViewport();
            if (fallback !== targetContainer) {
                targetContainer = fallback;
            }
        }

        const { scrollHeight: targetScrollHeight, clientHeight: targetClientHeight } = getScrollPosition(targetContainer);
        const targetMaxScroll = targetScrollHeight - targetClientHeight;
        let targetScrollY = pin.scrollY;
        if (targetMaxScroll > 10) {
            const percentTarget = Math.round((pin.percent / 100) * targetMaxScroll);
            if (targetScrollY > targetMaxScroll + 10 || targetScrollY < 0) {
                targetScrollY = percentTarget;
            }
        }

        scrollContainer(targetContainer, targetScrollY);

        if (targetContainer !== container && container !== window) {
            scrollContainer(container, targetScrollY);
        }

        // Show temporary highlight marker
        this.showScrollMarker(targetScrollY, targetContainer);
    }

    private async markPinInvalid(pin: Pin): Promise<void> {
        if (!pin.isInvalid) {
            pin.isInvalid = true;
            await updatePin(pin.id, { isInvalid: true });
            this.renderPinList();
        }
        this.showToast('定位失败：该 Pin 的锚点已失效（页面内容可能已更新）', 'error');
    }

    /**
     * Show a temporary marker at the scroll position
     */
    private showScrollMarker(scrollY: number, _container?: Element | Window): void {
        // Create a marker element
        const marker = document.createElement('div');
        marker.style.cssText = `
      position: absolute;
      left: 0;
      right: 0;
      top: ${scrollY}px;
      height: 3px;
      background: linear-gradient(90deg, transparent, #007bff, transparent);
      z-index: 2147483646;
      pointer-events: none;
      animation: page-pins-marker-fade 2s ease-out forwards;
    `;

        // Add animation style if not exists
        if (!document.getElementById('page-pins-marker-style')) {
            const style = document.createElement('style');
            style.id = 'page-pins-marker-style';
            style.textContent = `
        @keyframes page-pins-marker-fade {
          0% { opacity: 1; transform: scaleY(1); }
          70% { opacity: 1; }
          100% { opacity: 0; transform: scaleY(0); }
        }
      `;
            document.head.appendChild(style);
        }

        document.body.appendChild(marker);

        // Remove marker after animation
        setTimeout(() => marker.remove(), 2000);
    }

    /**
     * Handle delete pin
     */
    private async handleDeletePin(pinId: string): Promise<void> {
        try {
            await deletePin(pinId);
            this.pins = this.pins.filter(p => p.id !== pinId);
            this.renderPinList();
            console.log(`[Page Pins] Pin deleted: ${pinId}`);
        } catch (error) {
            console.error('[Page Pins] Failed to delete pin:', error);
        }
    }

    /**
     * Setup event listeners for UI interactions
     */
    private setupEventListeners(): void {
        // Toggle button - collapse/expand top bar
        const toggleBtn = this.shadowRoot.getElementById('toggle-btn');
        const topbar = this.shadowRoot.getElementById('topbar');

        if (toggleBtn && topbar) {
            toggleBtn.addEventListener('click', () => {
                this.isCollapsed = !this.isCollapsed;
                topbar.classList.toggle('collapsed', this.isCollapsed);
                console.log(`[Page Pins] Top bar ${this.isCollapsed ? 'collapsed' : 'expanded'}`);
            });
        }

        // Add Pin button
        const addPinBtn = this.shadowRoot.getElementById('add-pin-btn');
        if (addPinBtn) {
            addPinBtn.addEventListener('mousedown', () => {
                this.captureSelectionForPin();
                this.triggerAddPinFromButton();
            });
            addPinBtn.addEventListener('click', () => {
                this.triggerAddPinFromButton();
            });
        }

        // Search input
        const searchInput = this.shadowRoot.getElementById('search-input') as HTMLInputElement;
        if (searchInput) {
            // Enter key to search immediately
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    this.performSearch(searchInput.value);
                } else if (e.key === 'Escape') {
                    this.hideSearchResults();
                    searchInput.blur();
                }
            });

            // Debounced auto-search on input
            searchInput.addEventListener('input', () => {
                this.handleSearchInput(searchInput.value);
            });

            // Hide results on blur (with delay to allow clicking results)
            searchInput.addEventListener('blur', () => {
                setTimeout(() => {
                    this.hideSearchResults();
                }, 200);
            });

            // Show results on focus if there's a query
            searchInput.addEventListener('focus', () => {
                if (searchInput.value.trim() && this.searchResults.length > 0) {
                    this.showSearchResults();
                }
            });
        }
    }

    /**
     * Handle Add Pin button click
     */
    private async handleAddPin(respectSelection: boolean): Promise<void> {
        try {
            const selectionContext = respectSelection ? this.getSelectionContext() : null;
            this.pendingSelectionRange = null;
            this.pendingSelectionElement = null;
            if (selectionContext) {
                try {
                    const pin = await createElementPin(selectionContext.element, selectionContext.range);
                    await addPin(pin);
                    this.pins.push(pin);
                    this.renderPinList(pin.id);
                    console.log(`[Page Pins] Element Pin created from selection: ${pin.label}`);
                    return;
                } catch (error) {
                    console.error('[Page Pins] Failed to create element pin from selection:', error);
                }
            }

            // Create a new Page Pin (auto-detects scroll container)
            const pin = createPagePin();

            // Save to storage
            await addPin(pin);

            // Add to local list and re-render with immediate editing
            this.pins.push(pin);
            this.renderPinList(pin.id);  // Pass pin.id to trigger editing

            console.log(`[Page Pins] Pin created: ${pin.label} at scrollY=${pin.scrollY}`);
        } catch (error) {
            console.error('[Page Pins] Failed to create pin:', error);
        }
    }

    /**
     * Create a Page Pin (called from keyboard shortcut)
     */
    createPagePin(): void {
        this.handleAddPin(false);
    }

    // ==================== Search Methods ====================

    /**
     * Initialize page chunks for searching
     */
    private initializeChunks(): void {
        if (this.chunksInitialized) return;

        try {
            this.pageChunks = getPageChunks();
            this.chunksInitialized = true;
            console.log(`[Page Pins] Initialized ${this.pageChunks.length} text chunks for search`);
        } catch (error) {
            console.error('[Page Pins] Failed to initialize chunks:', error);
            this.pageChunks = [];
        }
    }

    /**
     * Handle search input with debouncing
     */
    private handleSearchInput(query: string): void {
        // Clear existing debounce timer
        if (this.searchDebounceTimer !== null) {
            window.clearTimeout(this.searchDebounceTimer);
        }

        const trimmedQuery = query.trim();
        if (!trimmedQuery) {
            this.hideSearchResults();
            return;
        }

        // Set debounce timer (300ms as per requirements)
        this.searchDebounceTimer = window.setTimeout(() => {
            this.performSearch(query);
        }, 300);
    }

    /**
     * Perform the search
     */
    private performSearch(query: string): void {
        const trimmedQuery = query.trim();

        if (!trimmedQuery) {
            this.hideSearchResults();
            return;
        }

        // Initialize chunks if not done
        this.initializeChunks();

        // Perform exact search
        this.searchResults = exactSearch(trimmedQuery, this.pageChunks);

        console.log(`[Page Pins] Search "${trimmedQuery}": found ${this.searchResults.length} results`);

        // Render results
        this.renderSearchResults(trimmedQuery);
    }

    /**
     * Render search results dropdown
     */
    private renderSearchResults(query: string): void {
        const resultsContainer = this.shadowRoot.getElementById('search-results');
        if (!resultsContainer) return;

        if (this.searchResults.length === 0) {
            resultsContainer.innerHTML = `
                <div class="search-no-result">无匹配结果</div>
            `;
        } else {
            const countHtml = `<div class="search-result-count">找到 ${this.searchResults.length} 个结果</div>`;

            const resultsHtml = this.searchResults.slice(0, 50).map((result, index) => {
                const highlightedSnippet = this.highlightMatches(result.snippet, result.matchRanges);
                return `
                    <div class="search-result-item" data-result-index="${index}">
                        ${highlightedSnippet}
                    </div>
                `;
            }).join('');

            resultsContainer.innerHTML = countHtml + resultsHtml;

            // Add click handlers to results (use mousedown to fire before blur)
            const resultItems = resultsContainer.querySelectorAll('.search-result-item');
            resultItems.forEach((item, index) => {
                item.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const result = this.searchResults[index];
                    if (result) {
                        this.navigateToSearchResult(result);
                    }
                });
            });
        }

        this.showSearchResults();
    }

    /**
     * Highlight matches in snippet
     */
    private highlightMatches(snippet: string, matchRanges: { start: number; end: number }[]): string {
        if (matchRanges.length === 0) {
            return this.escapeHtml(snippet);
        }

        // Sort ranges by start position (descending to avoid index shifting)
        const sortedRanges = [...matchRanges].sort((a, b) => b.start - a.start);

        let result = snippet;
        for (const range of sortedRanges) {
            const before = result.substring(0, range.start);
            const match = result.substring(range.start, range.end);
            const after = result.substring(range.end);
            result = before + `\u0000HIGHLIGHT_START\u0000${match}\u0000HIGHLIGHT_END\u0000` + after;
        }

        // Escape HTML first, then replace markers
        result = this.escapeHtml(result);
        result = result.replace(/\u0000HIGHLIGHT_START\u0000/g, '<span class="search-result-highlight">');
        result = result.replace(/\u0000HIGHLIGHT_END\u0000/g, '</span>');

        return result;
    }

    /**
     * Show search results dropdown
     */
    private showSearchResults(): void {
        const resultsContainer = this.shadowRoot.getElementById('search-results');
        if (resultsContainer) {
            resultsContainer.style.display = 'block';
        }
    }

    /**
     * Hide search results dropdown
     */
    private hideSearchResults(): void {
        const resultsContainer = this.shadowRoot.getElementById('search-results');
        if (resultsContainer) {
            resultsContainer.style.display = 'none';
        }

        // Clear highlight
        this.clearSearchHighlight();
    }

    /**
     * Navigate to a search result
     */
    private navigateToSearchResult(result: SearchResult): void {
        console.log('[Page Pins] Navigating to search result');

        try {
            const range = result.chunk.range;

            // Check if the range is still valid
            if (!range.commonAncestorContainer || !document.contains(range.commonAncestorContainer)) {
                this.showToast('该位置已失效，请重新搜索', 'error');
                return;
            }

            // Get the element containing the result
            const element = result.chunk.element;

            // Check if element still exists in DOM
            if (!document.contains(element)) {
                this.showToast('该位置已失效，请重新搜索', 'error');
                return;
            }

            // Get the search query
            const searchInput = this.shadowRoot.getElementById('search-input') as HTMLInputElement;
            const query = searchInput?.value?.trim() || '';

            // Use scrollIntoView for more reliable scrolling (works with any scroll container)
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'center',
                inline: 'nearest'
            });

            // Wait for scroll to completely stop, then show flash
            let lastTop = -99999;
            let stableCount = 0;
            const waitForScrollStop = () => {
                const rect = element.getBoundingClientRect();
                const currentTop = rect.top;

                // Check if position is stable (hasn't changed for 2 consecutive checks)
                if (Math.abs(currentTop - lastTop) < 1) {
                    stableCount++;
                } else {
                    stableCount = 0;
                }
                lastTop = currentTop;

                if (stableCount >= 2) {
                    // Scroll has stopped, now show flash at exact keyword position
                    requestAnimationFrame(() => {
                        const keywordRange = findQueryInElement(element, query);
                        if (keywordRange) {
                            const keywordRect = keywordRange.getBoundingClientRect();
                            this.showSearchFlashAtRect(keywordRect);
                        } else {
                            this.showSearchFlash(element);
                        }
                    });
                } else {
                    // Keep checking
                    requestAnimationFrame(waitForScrollStop);
                }
            };

            // Start checking after initial delay
            setTimeout(waitForScrollStop, 100);

            // Hide results dropdown after a brief delay
            setTimeout(() => {
                this.hideSearchResults();
            }, 50);

        } catch (error) {
            console.error('[Page Pins] Failed to navigate to search result:', error);
            this.showToast('跳转失败', 'error');
        }
    }

    /**
     * Show a blue flash effect at a specific rect position (for keyword highlighting)
     */
    private showSearchFlashAtRect(rect: DOMRect): void {
        // Create the flash bar (full width blue line) - use fixed position
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            left: 0;
            right: 0;
            top: ${rect.top - 2}px;
            height: ${Math.max(rect.height + 4, 8)}px;
            background: linear-gradient(90deg, transparent, rgba(0, 123, 255, 0.5), rgba(0, 123, 255, 0.7), rgba(0, 123, 255, 0.5), transparent);
            z-index: 2147483646;
            pointer-events: none;
            animation: page-pins-search-flash 1.5s ease-out forwards;
        `;

        this.ensureFlashStyle();
        document.body.appendChild(flash);
        setTimeout(() => flash.remove(), 1600);
    }

    /**
     * Ensure flash animation style exists
     */
    private ensureFlashStyle(): void {
        if (!document.getElementById('page-pins-search-flash-style')) {
            const style = document.createElement('style');
            style.id = 'page-pins-search-flash-style';
            style.textContent = `
                @keyframes page-pins-search-flash {
                    0% { 
                        opacity: 1;
                        transform: scaleY(1.5);
                    }
                    30% {
                        opacity: 1;
                        transform: scaleY(1);
                    }
                    100% { 
                        opacity: 0;
                        transform: scaleY(0.5);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Show a blue flash effect at the element's position
     */
    private showSearchFlash(element: Element): void {
        const rect = element.getBoundingClientRect();
        this.showSearchFlashAtRect(rect);
    }

    /**
     * Highlight search target element (fallback)
     */
    private highlightSearchTarget(element: Element): void {
        // Clear previous highlight
        this.clearSearchHighlight();

        if (element instanceof HTMLElement) {
            // Add highlight class
            element.classList.add('page-pins-search-highlight');
            this.currentSearchHighlight = element;

            // Remove highlight after 2 seconds
            setTimeout(() => {
                this.clearSearchHighlight();
            }, 2000);
        }
    }

    /**
     * Highlight the matched keyword text using mark element
     */
    private highlightSearchKeyword(result: SearchResult): void {
        // Clear previous highlight
        this.clearSearchHighlight();

        try {
            // Get the search input value as the query
            const searchInput = this.shadowRoot.getElementById('search-input') as HTMLInputElement;
            const query = searchInput?.value?.trim();

            if (!query) {
                console.log('[Page Pins] No query, using element highlight');
                this.highlightSearchTarget(result.chunk.element);
                return;
            }

            console.log('[Page Pins] Trying to highlight keyword:', query);

            // Try method 1: Create a range for the matched text using chunk info
            let matchRange = createMatchRange(result.chunk, result.matchIndex, query.length);

            // Try method 2: Search for query in the element directly
            if (!matchRange) {
                console.log('[Page Pins] createMatchRange failed, trying findQueryInElement');
                matchRange = findQueryInElement(result.chunk.element, query);
            }

            if (matchRange) {
                console.log('[Page Pins] Found match range, wrapping with mark');
                // Use surroundContents to wrap with mark element
                const mark = document.createElement('mark');
                mark.className = 'page-pins-search-highlight';
                mark.style.cssText = 'background-color: #ffeb3b !important; outline: 2px solid #ff9800 !important; outline-offset: 1px; border-radius: 2px; padding: 0 2px;';

                try {
                    matchRange.surroundContents(mark);
                    this.currentSearchHighlight = mark;
                    console.log('[Page Pins] Successfully highlighted keyword');

                    // Remove highlight after 2 seconds
                    setTimeout(() => {
                        this.clearSearchHighlight();
                    }, 2000);

                    return;
                } catch (e) {
                    // surroundContents may fail if range crosses element boundaries
                    console.warn('[Page Pins] Could not wrap text with mark:', e);
                }
            }

            // Fallback: highlight the entire element
            console.log('[Page Pins] Falling back to element highlight');
            this.highlightSearchTarget(result.chunk.element);

        } catch (error) {
            console.error('[Page Pins] Failed to highlight keyword:', error);
            this.highlightSearchTarget(result.chunk.element);
        }
    }

    /**
     * Clear search highlight
     */
    private clearSearchHighlight(): void {
        // Remove mark element if exists
        if (this.currentSearchHighlight && this.currentSearchHighlight.tagName === 'MARK') {
            const mark = this.currentSearchHighlight;
            const parent = mark.parentNode;
            if (parent) {
                // Unwrap the mark element (restore original text)
                while (mark.firstChild) {
                    parent.insertBefore(mark.firstChild, mark);
                }
                parent.removeChild(mark);
            }
            this.currentSearchHighlight = null;
        } else if (this.currentSearchHighlight) {
            this.currentSearchHighlight.classList.remove('page-pins-search-highlight');
            this.currentSearchHighlight = null;
        }

        // Also remove any orphaned highlights
        document.querySelectorAll('.page-pins-search-highlight').forEach(el => {
            el.classList.remove('page-pins-search-highlight');
        });

        // Remove any orphaned mark elements
        document.querySelectorAll('mark.page-pins-search-highlight').forEach(mark => {
            const parent = mark.parentNode;
            if (parent) {
                while (mark.firstChild) {
                    parent.insertBefore(mark.firstChild, mark);
                }
                parent.removeChild(mark);
            }
        });
    }
}
