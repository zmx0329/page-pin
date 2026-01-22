/**
 * Top Bar Component
 * Creates and manages the Page Pins top bar UI in Shadow DOM
 */

import { topBarStyles } from './styles';
import { Pin, createPagePin, getContainerFromSelector, scrollContainer } from '../lib/types';
import { getPinsForCurrentUrl, addPin, deletePin, updatePin } from '../lib/storage';
import { createElementPin, findAnchoredElement, highlightElement, scrollToElement } from '../lib/anchor';

/**
 * Creates the top bar HTML structure
 */
function createTopBarHTML(): string {
    return `
    <style>${topBarStyles}</style>
    
    <div class="topbar" id="topbar">
      <button class="add-pin-btn" id="add-pin-btn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        Pin
      </button>
      
      <input 
        type="text" 
        class="search-input" 
        id="search-input" 
        placeholder="查找定位..."
      />
      
      <div class="pin-list" id="pin-list">
        <span class="empty-hint">暂无 Pin，点击 Pin 添加</span>
      </div>
    </div>
    
    <button class="toggle-btn" id="toggle-btn" title="折叠/展开">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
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

    /**
     * Handle global click events (capture phase)
     */
    private handleGlobalClick(e: MouseEvent): void {
        // Ignore clicks inside our top bar
        if (this.hostElement.contains(e.target as Node)) {
            return;
        }

        // Check for Alt + Click (Element Pin creation)
        if (e.altKey && !this.isSelecting) {
            e.preventDefault();
            e.stopPropagation();
            this.handleElementSelection(e.target as Element);
            return;
        }

        // Handle rebind selection mode
        if (this.isSelecting) {
            e.preventDefault();
            e.stopPropagation();
            this.handleElementSelection(e.target as Element);
            this.isSelecting = false;
            this.rebindPinId = null;
            if (this.lastHighlightedElement) {
                this.lastHighlightedElement.style.outline = '';
                this.lastHighlightedElement = null;
            }
        }
    }

    /**
     * Handle element selection for Pin creation or rebinding
     */
    private async handleElementSelection(element: Element): Promise<void> {
        try {
            // Apply highlight effect
            highlightElement(element);

            if (this.rebindPinId) {
                // Rebind existing pin
                const pin = this.pins.find(p => p.id === this.rebindPinId);
                if (pin) {
                    const newPinData = createElementPin(element);

                    // Update pin data
                    pin.anchor = newPinData.anchor;
                    pin.scrollY = newPinData.scrollY;
                    pin.percent = newPinData.percent;
                    pin.containerSelector = newPinData.containerSelector;
                    pin.isInvalid = false;

                    // Save updates
                    await updatePin(pin.id, {
                        anchor: pin.anchor,
                        scrollY: pin.scrollY,
                        percent: pin.percent,
                        containerSelector: pin.containerSelector,
                        isInvalid: false
                    });

                    this.renderPinList();
                    console.log(`[Page Pins] Pin rebound: ${pin.label}`);
                }
            } else {
                // Create new Element Pin
                const pin = createElementPin(element);
                await addPin(pin);
                this.pins.push(pin);
                this.renderPinList(pin.id); // Render and start editing
                console.log(`[Page Pins] Element Pin created: ${pin.label}`);
            }
        } catch (error) {
            console.error('[Page Pins] Failed to process element selection:', error);
        }
    }

    /**
     * Start rebind mode for a pin
     */
    private startRebind(pinId: string): void {
        this.isSelecting = true;
        this.rebindPinId = pinId;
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
     * Unmount the top bar from the document
     */
    unmount(): void {
        this.hostElement.remove();
        console.log('[Page Pins] Top bar unmounted');
    }

    /**
     * Load pins from storage and render
     */
    private async loadPins(): Promise<void> {
        try {
            this.pins = await getPinsForCurrentUrl();

            // Validate element pins
            let hasChanges = false;
            for (const pin of this.pins) {
                if (pin.type === 'element' && pin.anchor) {
                    const isValid = !!findAnchoredElement(pin.anchor);
                    if (pin.isInvalid !== !isValid) {
                        pin.isInvalid = !isValid;
                        hasChanges = true;
                        // Persist validation status
                        await updatePin(pin.id, { isInvalid: !isValid });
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
                        this.navigateToPin(pin);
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
    /**
     * Navigate to a pin's position
     */
    private navigateToPin(pin: Pin): void {
        console.log(`[Page Pins] Navigating to pin: ${pin.label}`);

        // Get the correct scroll container (for SPA apps)
        const container = getContainerFromSelector(pin.containerSelector);

        // Handle Element Pin
        if (pin.type === 'element' && pin.anchor) {
            // Strategy 1: Use exact DOM path (textElementSelector) if available
            // This is the most robust way to disambiguate identical text (e.g. sidebar vs content)
            let scope: Element | undefined = undefined;
            if (pin.textElementSelector) {
                const exactElement = document.querySelector(pin.textElementSelector);
                if (exactElement) {
                    scope = exactElement; // Narrow down scope to this exact element
                }
            }

            // Strategy 2: Use container as scope
            if (!scope && container instanceof Element && container !== document.body) {
                scope = container;
            }

            const element = findAnchoredElement(pin.anchor, scope);

            if (element) {
                // Element found, scroll to it and highlight
                scrollToElement(element, container).then(() => {
                    // Pass scope to highlightElement to ensure we highlight range inside the correct element
                    // Currently highlightElement re-searches range globally in findAnchorRange. 
                    // We need to update highlightElement to accept scope too, or pre-calculate range.
                    // For now, let's trust that findAnchorRange internally will find the best match or we can pass the found element as scope implicitly?
                    // Correction: highlightElement calls findAnchorRange(anchor). We need to update highlightElement to support scope.
                    highlightElement(element, 2000, pin.anchor, 0, scope);
                });
                return;
            } else {
                console.warn('[Page Pins] Element anchor not found (invalidated)');
                // TODO: Mark pin as invalid in UI (Step 3)
                // For now, allow fallback to scroll position but warn
            }
        }

        // Fallback to Scroll Position (Page Pin)
        scrollContainer(container, pin.scrollY);

        // Show temporary highlight marker
        this.showScrollMarker(pin.scrollY, container);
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
            addPinBtn.addEventListener('click', () => {
                this.handleAddPin();
            });
        }

        // Search input
        const searchInput = this.shadowRoot.getElementById('search-input') as HTMLInputElement;
        if (searchInput) {
            searchInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    console.log('[Page Pins] Search triggered:', searchInput.value);
                }
            });
        }
    }

    /**
     * Handle Add Pin button click
     */
    private async handleAddPin(): Promise<void> {
        try {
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
        this.handleAddPin();
    }
}
