/**
 * Anchor Module
 * Handles text-based element anchoring using TextQuoteSelector
 * Based on W3C Web Annotation standard
 */

import {
    describeTextQuote,
    createTextQuoteSelectorMatcher,
    describeTextPosition,
    createTextPositionSelectorMatcher
} from '@apache-annotator/dom';
import type { TextQuoteAnchor, Pin, TextPositionAnchor } from './types';
import { generatePinId, getScrollPosition, findScrollContainerForElement, calculateScrollPercent } from './types';

const MAX_LABEL_LENGTH = 15;
const MAX_ANCHOR_RANGE = 32;
const MAX_MATCH_TEXT_LENGTH = 200;

/**
 * Check if element is an image
 */
function isImageElement(element: Element): element is HTMLImageElement {
    return element.tagName === 'IMG';
}

/**
 * Extract visible text from an element
 */
function getElementText(element: Element): string {
    if (isImageElement(element)) {
        return '';
    }

    const text = element.textContent || '';
    return text.replace(/\s+/g, ' ').trim();
}

function normalizeText(value: string): string {
    return value.replace(/\s+/g, ' ').trim();
}

function rangeMatchesAnchor(range: Range, anchor: TextQuoteAnchor): boolean {
    const exact = normalizeText(anchor.exact || '');
    if (!exact) return false;
    const raw = range.toString();
    const rangeText = normalizeText(raw);
    if (!rangeText) return false;

    const shortened = rangeText.length > MAX_MATCH_TEXT_LENGTH
        ? rangeText.slice(0, MAX_MATCH_TEXT_LENGTH)
        : rangeText;

    if (shortened === exact) return true;
    if (shortened.includes(exact)) return true;
    if (exact.includes(shortened)) return true;
    return false;
}

/**
 * Build an image anchor from alt/src
 */
function createImageAnchor(img: HTMLImageElement): TextQuoteAnchor {
    const alt = img.alt || '';
    const src = img.src || '';
    const anchorText = alt || src.split('/').pop()?.split('?')[0] || 'image';

    return {
        exact: `[IMG:${anchorText}]`,
        prefix: '',
        suffix: '',
    };
}

/**
 * Find first non-empty text node within an element
 */
function findFirstTextNode(root: Element): Text | null {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    let node = walker.nextNode() as Text | null;

    while (node) {
        if ((node.textContent || '').trim().length > 0) {
            return node;
        }
        node = walker.nextNode() as Text | null;
    }

    return null;
}

/**
 * Create a small range from a text node
 */
function createRangeFromTextNode(node: Text, maxLength: number = MAX_ANCHOR_RANGE): Range | null {
    const text = node.textContent || '';
    if (!text) return null;

    const range = document.createRange();
    const endOffset = Math.min(text.length, maxLength);
    range.setStart(node, 0);
    range.setEnd(node, endOffset);
    return range;
}

/**
 * Expand a collapsed range into a small text slice
 */
function expandCollapsedRange(range: Range, maxLength: number = MAX_ANCHOR_RANGE): Range | null {
    if (!range.collapsed) return range;

    let container: Node = range.startContainer;
    let offset = range.startOffset;

    if (container.nodeType !== Node.TEXT_NODE) {
        if (container instanceof Element) {
            const textNode = findFirstTextNode(container);
            if (!textNode) return null;
            container = textNode;
            offset = 0;
        } else {
            return null;
        }
    }

    const textNode = container as Text;
    const text = textNode.textContent || '';
    if (!text) return null;

    const half = Math.floor(maxLength / 2);
    const start = Math.max(0, Math.min(offset, text.length) - half);
    const end = Math.min(text.length, start + maxLength);

    const expanded = document.createRange();
    expanded.setStart(textNode, start);
    expanded.setEnd(textNode, end);
    return expanded;
}

/**
 * Create a TextQuoteAnchor from Range (Selection)
 */
async function createAnchorFromRange(range: Range | null): Promise<TextQuoteAnchor | null> {
    if (!range) return null;

    const normalized = expandCollapsedRange(range);
    if (!normalized || normalized.toString().trim() === '') return null;

    try {
        const selector = await describeTextQuote(normalized);
        return {
            exact: selector.exact,
            prefix: selector.prefix,
            suffix: selector.suffix,
        };
    } catch (error) {
        console.warn('[Page Pins] Failed to describe text quote:', error);
        return null;
    }
}

async function createPositionAnchorFromRange(range: Range | null, scope?: Node | Range): Promise<TextPositionAnchor | null> {
    if (!range) return null;
    try {
        const selector = await describeTextPosition(range, scope);
        return {
            type: selector.type,
            start: selector.start,
            end: selector.end,
        };
    } catch (error) {
        console.warn('[Page Pins] Failed to describe text position:', error);
        return null;
    }
}

/**
 * Create a range from a clicked element (fallback)
 */
function createRangeFromElement(element: Element): Range | null {
    const textNode = findFirstTextNode(element);
    if (!textNode) return null;
    return createRangeFromTextNode(textNode, MAX_ANCHOR_RANGE);
}

/**
 * Find the range matching the anchor within a scope (default: document)
 */
export async function findAnchorRange(anchor: TextQuoteAnchor, scope?: Element): Promise<Range | null> {
    if (!anchor || !anchor.exact || anchor.exact.startsWith('[IMG:')) return null;

    if (anchor.position) {
        const positionMatch = await matchPosition(anchor.position, scope || document.body, anchor);
        if (positionMatch) return positionMatch;
    }

    const fullSelector = {
        type: 'TextQuoteSelector',
        exact: anchor.exact,
        prefix: anchor.prefix,
        suffix: anchor.suffix,
    };

    const exactSelector = {
        type: 'TextQuoteSelector',
        exact: anchor.exact,
    };

    const matchSelector = async (selector: { type: 'TextQuoteSelector'; exact: string; prefix?: string; suffix?: string }, scopeNode: Element | Document): Promise<Range | null> => {
        try {
            const matches = createTextQuoteSelectorMatcher(selector)(scopeNode);
            const result = await matches.next();
            return result.done ? null : result.value;
        } catch (error) {
            console.warn('[Page Pins] Failed to match text quote:', error);
            return null;
        }
    };

    const primaryScope = scope || document.body;

    let range = await matchSelector(fullSelector, primaryScope);
    if (range) return range;

    range = await matchSelector(exactSelector, primaryScope);
    if (range) return range;

    return null;
}

function getRangeScrollTop(range: Range, container: Element | Window | undefined): number | null {
    const rect = range.getBoundingClientRect();
    if (!container) {
        return window.scrollY + rect.top;
    }

    if (container === window) {
        return window.scrollY + rect.top;
    }

    const containerEl = container as Element;
    const containerRect = containerEl.getBoundingClientRect();
    return containerEl.scrollTop + rect.top - containerRect.top;
}

async function collectMatches(
    selector: { type: 'TextQuoteSelector'; exact: string; prefix?: string; suffix?: string },
    scopeNode: Element | Document,
    limit: number = 50
): Promise<Range[]> {
    try {
        const matches = createTextQuoteSelectorMatcher(selector)(scopeNode);
        const results: Range[] = [];
        for (let i = 0; i < limit; i += 1) {
            const result = await matches.next();
            if (result.done) break;
            results.push(result.value);
        }
        return results;
    } catch (error) {
        console.warn('[Page Pins] Failed to match text quote:', error);
        return [];
    }
}

async function matchPosition(selector: TextPositionAnchor, scopeNode: Element | Document, anchor: TextQuoteAnchor): Promise<Range | null> {
    try {
        const matches = createTextPositionSelectorMatcher(selector)(scopeNode);
        const result = await matches.next();
        if (result.done) return null;
        const range = result.value;
        if (rangeMatchesAnchor(range, anchor)) {
            return range;
        }
        return null;
    } catch (error) {
        console.warn('[Page Pins] Failed to match text position:', error);
        return null;
    }
}

function getRangeScrollLeft(range: Range, container: Element | Window | undefined): number | null {
    const rect = range.getBoundingClientRect();
    if (!container || container === window) {
        return window.scrollX + rect.left;
    }
    const containerEl = container as Element;
    const containerRect = containerEl.getBoundingClientRect();
    return containerEl.scrollLeft + rect.left - containerRect.left;
}

function pickClosestRange(
    ranges: Range[],
    scrollTopHint: number | null,
    container?: Element | Window,
    anchorXHint?: number | null
): Range | null {
    if (ranges.length === 0) return null;
    if (scrollTopHint === null && !anchorXHint) return ranges[0];

    let bestRange: Range = ranges[0];
    let bestDistance = Number.POSITIVE_INFINITY;

    for (const range of ranges) {
        const rangeTop = getRangeScrollTop(range, container);
        const rangeLeft = getRangeScrollLeft(range, container);

        // Calculate distance using both X and Y
        let distance = 0;
        if (rangeTop !== null && scrollTopHint !== null) {
            distance += Math.abs(rangeTop - scrollTopHint);
        }
        if (rangeLeft !== null && anchorXHint !== null && anchorXHint !== undefined) {
            // Weight X distance more heavily to distinguish left/right columns
            distance += Math.abs(rangeLeft - anchorXHint) * 2;
        }

        if (distance < bestDistance) {
            bestDistance = distance;
            bestRange = range;
        }
    }

    return bestRange;
}

/**
 * Find the best matching range near a stored scroll position.
 */
export async function findAnchorRangeNear(
    anchor: TextQuoteAnchor,
    scope?: Element,
    fallbackScope?: Element | Document,
    scrollTopHint: number | null = null,
    container?: Element | Window,
    positionScope?: Element | Document,
    anchorXHint?: number | null
): Promise<Range | null> {
    if (!anchor || !anchor.exact || anchor.exact.startsWith('[IMG:')) return null;

    const fullSelector = {
        type: 'TextQuoteSelector',
        exact: anchor.exact,
        prefix: anchor.prefix,
        suffix: anchor.suffix,
    };

    const exactSelector = {
        type: 'TextQuoteSelector',
        exact: anchor.exact,
    };

    const scopes: (Element | Document)[] = [];
    if (scope) scopes.push(scope);
    if (fallbackScope && fallbackScope !== scope) scopes.push(fallbackScope);
    if (scopes.length === 0) scopes.push(document.body);

    if (anchor.position && positionScope) {
        const positionMatch = await matchPosition(anchor.position, positionScope, anchor);
        if (positionMatch) return positionMatch;
    }

    for (const targetScope of scopes) {
        if (anchor.position) {
            const positionMatch = await matchPosition(anchor.position, targetScope, anchor);
            if (positionMatch) return positionMatch;
        }

        const fullMatches = await collectMatches(fullSelector, targetScope);
        const fullBest = pickClosestRange(fullMatches, scrollTopHint, container, anchorXHint);
        if (fullBest) return fullBest;

        const exactMatches = await collectMatches(exactSelector, targetScope);
        const exactBest = pickClosestRange(exactMatches, scrollTopHint, container, anchorXHint);
        if (exactBest) return exactBest;
    }

    return null;
}

/**
 * Find an element on the page matching the TextQuoteAnchor
 * Returns the text node's parent element, or the image element
 */
export async function findAnchoredElement(anchor: TextQuoteAnchor, scope?: Element): Promise<Element | null> {
    if (!anchor || !anchor.exact) return null;

    // Handle image anchors
    if (anchor.exact.startsWith('[IMG:')) {
        const imgIdentifier = anchor.exact.slice(5, -1);
        const searchRoots: (Element | Document)[] = [scope || document];

        for (const root of searchRoots) {
            const images = root.querySelectorAll('img');
            for (const img of images) {
                if (img.alt === imgIdentifier || img.src.includes(imgIdentifier)) {
                    return img;
                }
            }
        }

        return null;
    }

    const range = await findAnchorRange(anchor, scope);
    if (!range) return null;

    const container = range.commonAncestorContainer;
    return container instanceof Element ? container : container.parentElement;
}

/**
 * Generate a default label for an Element Pin
 */
export function generateElementPinLabel(element: Element | null, scrollPercent: number, anchor?: TextQuoteAnchor): string {
    // Priority 1: Use anchor text (user selection)
    if (anchor && anchor.exact && !anchor.exact.startsWith('[IMG:')) {
        const cleaned = anchor.exact.replace(/\s+/g, ' ').trim();
        if (cleaned) {
            return cleaned.length <= MAX_LABEL_LENGTH
                ? cleaned
                : cleaned.slice(0, MAX_LABEL_LENGTH) + '…';
        }
    }

    // Priority 2: Use element text
    if (element) {
        const text = getElementText(element);
        if (text) {
            const cleaned = text.slice(0, MAX_LABEL_LENGTH);
            return cleaned.length < text.length ? cleaned + '…' : cleaned;
        }

        // Priority 3: Image
        if (element.tagName === 'IMG') {
            const img = element as HTMLImageElement;
            if (img.alt) {
                const altText = img.alt.slice(0, 10);
                return '图片：' + (altText.length < img.alt.length ? altText + '…' : altText);
            }
            return '图片';
        }
    }

    // Priority 4: Fallback
    return `Page ${scrollPercent}%`;
}

/**
 * Get the CSS selector path for an element (for container storage)
 */
function getElementSelector(element: Element): string | null {
    if (element.id) {
        return `#${element.id}`;
    }

    const path: string[] = [];
    let current: Element | null = element;

    while (current && current !== document.body) {
        let selector = current.tagName.toLowerCase();

        if (current.id) {
            selector = `#${current.id}`;
            path.unshift(selector);
            break;
        }

        const parent: Element | null = current.parentElement;
        if (parent) {
            const siblings = Array.from(parent.children).filter((c: Element) => c.tagName === current!.tagName);
            if (siblings.length > 1) {
                const index = siblings.indexOf(current) + 1;
                selector += `:nth-of-type(${index})`;
            }
        }

        path.unshift(selector);
        current = parent;
    }

    return path.length > 0 ? path.join(' > ') : null;
}

/**
 * Create an Element Pin for a clicked element or selection
 */
export async function createElementPin(element: Element, rangeHint?: Range | null): Promise<Pin> {
    const selection = window.getSelection();
    const rawSelectionRange = selection && !selection.isCollapsed
        ? selection.getRangeAt(0).cloneRange()
        : null;

    const selectionContainer = rawSelectionRange?.commonAncestorContainer;
    const selectionInElement = selectionContainer
        ? (selectionContainer instanceof Element
            ? element.contains(selectionContainer)
            : selectionContainer.parentElement
                ? element.contains(selectionContainer.parentElement)
                : false)
        : false;

    const selectionRange = selectionInElement ? rawSelectionRange : null;

    if (selectionRange) {
        selection.removeAllRanges();
    }

    const selectionElement = selectionRange
        ? (selectionRange.commonAncestorContainer instanceof Element
            ? selectionRange.commonAncestorContainer
            : selectionRange.commonAncestorContainer.parentElement)
        : element;

    const container = findScrollContainerForElement(selectionElement || element);
    const { scrollY } = getScrollPosition(container);
    const percent = calculateScrollPercent(container);

    let anchor: TextQuoteAnchor | null = null;
    let anchorRange: Range | null = selectionRange || rangeHint || null;

    if (anchorRange && anchorRange.collapsed) {
        anchorRange = expandCollapsedRange(anchorRange);
    }

    if (!anchorRange || anchorRange.toString().trim() === '') {
        anchorRange = createRangeFromElement(element);
    }

    if (isImageElement(element)) {
        anchor = createImageAnchor(element);
    } else {
        anchor = await createAnchorFromRange(anchorRange);
    }

    if (!anchor) {
        throw new Error('No text anchor available for this element');
    }

    // Determine selector anchor element for scoped matching
    const rangeForSelector = selectionRange || anchorRange;
    const anchorElement = rangeForSelector
        ? (rangeForSelector.commonAncestorContainer instanceof Element
            ? rangeForSelector.commonAncestorContainer
            : rangeForSelector.commonAncestorContainer.parentElement)
        : element;

    const positionScopeNode: Node | Range | undefined = anchorElement || element || document.body;
    const position = await createPositionAnchorFromRange(rangeForSelector, positionScopeNode);
    if (position) {
        anchor.position = position;
    }

    const defaultLabel = generateElementPinLabel(element, percent, anchor || undefined);

    // Get container selector for navigation
    let containerSelector: string | null = null;
    if (container !== window && container instanceof Element) {
        containerSelector = getElementSelector(container);
    }

    const textElementSelector = anchorElement ? getElementSelector(anchorElement) : null;

    // Calculate anchor X position for left/right column distinction
    let anchorX: number | null = null;
    if (anchorRange) {
        const rect = anchorRange.getBoundingClientRect();
        anchorX = rect.left + window.scrollX;
    } else if (element) {
        const rect = element.getBoundingClientRect();
        anchorX = rect.left + window.scrollX;
    }

    return {
        id: generatePinId(),
        label: defaultLabel,
        defaultLabel,
        type: 'element',
        anchor,
        scrollY,
        percent,
        createdAt: Date.now(),
        isInvalid: false,
        containerSelector,
        textElementSelector,
        anchorX,
    };
}

/**
 * Highlight a text range temporarily
 */
export function highlightRange(range: Range, duration: number = 2000): void {
    const rects = range.getClientRects();
    if (rects.length === 0) return;

    const overlays: HTMLElement[] = [];

    for (let i = 0; i < rects.length; i++) {
        const rect = rects[i];
        if (rect.width === 0 || rect.height === 0) continue;

        const overlay = document.createElement('div');
        overlay.style.position = 'fixed';
        overlay.style.left = `${rect.left}px`;
        overlay.style.top = `${rect.top}px`;
        overlay.style.width = `${rect.width}px`;
        overlay.style.height = `${rect.height}px`;
        overlay.style.backgroundColor = 'rgba(255, 235, 59, 0.4)';
        overlay.style.pointerEvents = 'none';
        overlay.style.zIndex = '2147483647';
        overlay.style.transition = 'opacity 0.3s ease';

        document.body.appendChild(overlay);
        overlays.push(overlay);
    }

    if (overlays.length === 0) return;

    setTimeout(() => {
        overlays.forEach(o => o.style.opacity = '0');
        setTimeout(() => {
            overlays.forEach(o => o.remove());
        }, 300);
    }, duration);
}

/**
 * Highlight an element temporarily (fallback)
 */
export function highlightElement(element: Element, duration: number = 2000): void {
    const originalOutline = (element as HTMLElement).style.outline;
    const originalBackground = (element as HTMLElement).style.backgroundColor;
    const originalTransition = (element as HTMLElement).style.transition;

    (element as HTMLElement).style.transition = 'background-color 0.3s ease, outline 0.3s ease';
    (element as HTMLElement).style.outline = '2px solid #007bff';
    (element as HTMLElement).style.backgroundColor = 'rgba(0, 123, 255, 0.1)';

    setTimeout(() => {
        (element as HTMLElement).style.backgroundColor = 'rgba(0, 123, 255, 0)';
        (element as HTMLElement).style.outline = 'transparent';

        setTimeout(() => {
            (element as HTMLElement).style.outline = originalOutline;
            (element as HTMLElement).style.backgroundColor = originalBackground;
            (element as HTMLElement).style.transition = originalTransition;
        }, 300);
    }, duration);
}

/**
 * Scroll to a text range smoothly
 * Returns a promise that resolves when scroll has actually stopped
 */
export function scrollToRange(range: Range, container: Element | Window): Promise<void> {
    const rect = range.getBoundingClientRect();

    if (container === window) {
        const scrollY = window.scrollY + rect.top - 100;
        window.scrollTo({ top: scrollY, behavior: 'smooth' });
    } else {
        const containerEl = container as Element;
        const containerRect = containerEl.getBoundingClientRect();
        const scrollTop = containerEl.scrollTop + rect.top - containerRect.top - 100;
        containerEl.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }

    // Wait for scroll to actually stop by detecting stable position
    return waitForScrollStop(range);
}

/**
 * Wait for scroll to stop by detecting stable range position
 */
function waitForScrollStop(range: Range): Promise<void> {
    return new Promise(resolve => {
        let lastTop = -99999;
        let stableCount = 0;

        const check = () => {
            const rect = range.getBoundingClientRect();
            const currentTop = rect.top;

            if (Math.abs(currentTop - lastTop) < 1) {
                stableCount++;
            } else {
                stableCount = 0;
            }
            lastTop = currentTop;

            if (stableCount >= 3) {
                // Wait one more frame to ensure stability
                requestAnimationFrame(() => resolve());
            } else {
                requestAnimationFrame(check);
            }
        };

        // Start checking after initial delay
        setTimeout(check, 50);
    });
}

/**
 * Scroll to an element smoothly
 * Returns a promise that resolves when scroll has actually stopped
 */
export function scrollToElement(element: Element, container: Element | Window): Promise<void> {
    const rect = element.getBoundingClientRect();

    if (container === window) {
        const scrollY = window.scrollY + rect.top - 100;
        window.scrollTo({ top: scrollY, behavior: 'smooth' });
    } else {
        const containerEl = container as Element;
        const containerRect = containerEl.getBoundingClientRect();
        const scrollTop = containerEl.scrollTop + rect.top - containerRect.top - 100;
        containerEl.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }

    // Wait for scroll to actually stop
    return waitForElementScrollStop(element);
}

/**
 * Wait for scroll to stop by detecting stable element position
 */
function waitForElementScrollStop(element: Element): Promise<void> {
    return new Promise(resolve => {
        let lastTop = -99999;
        let stableCount = 0;

        const check = () => {
            const rect = element.getBoundingClientRect();
            const currentTop = rect.top;

            if (Math.abs(currentTop - lastTop) < 1) {
                stableCount++;
            } else {
                stableCount = 0;
            }
            lastTop = currentTop;

            if (stableCount >= 3) {
                requestAnimationFrame(() => resolve());
            } else {
                requestAnimationFrame(check);
            }
        };

        setTimeout(check, 50);
    });
}
