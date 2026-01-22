/**
 * Anchor Module
 * Handles text-based element anchoring using TextQuoteSelector
 * Based on W3C Web Annotation standard
 */

import type { TextQuoteAnchor, Pin } from './types';
import { generatePinId, getScrollPosition, findScrollContainer, calculateScrollPercent } from './types';

/**
 * Text node match result
 */
interface TextNodeMatch {
    node: Text;
    offset: number;
}

/**
 * Extract visible text from an element or selection
 */
function getElementText(element: Element): string {
    // For images, return empty string (will be handled by naming logic)
    if (element.tagName === 'IMG') {
        return '';
    }

    // Get text content, clean up whitespace
    const text = element.textContent || '';
    return text.replace(/\s+/g, ' ').trim();
}

/**
 * Get text context for selection/range
 */
function getSelectionContext(range: Range, contextLength: number = 32): { prefix: string; suffix: string } {
    const container = range.commonAncestorContainer;
    const textContent = container.textContent || '';

    // This is a simplified context extraction.
    // For robust context, we would need to walk the DOM.
    // Here we use the text content of the common ancestor.

    const selectedText = range.toString();
    // We can't easily get the index in the full textContent from just the Range object reliably across all node types without normalization.
    // But we can try to find the selected text in the container's text.

    // A better approach for robust anchoring is using the text content of the parent element
    // and the offset logic.

    // For now, let's use a simpler heuristic:
    // If we have a robust selection, the user likely selected a unique phrase.
    // We will attempt to use the element text context logic if the range is inside one element.

    if (container.nodeType === Node.TEXT_NODE) {
        const text = container.textContent || '';
        const start = range.startOffset;
        const end = range.endOffset;

        const prefix = text.slice(Math.max(0, start - contextLength), start).trim();
        const suffix = text.slice(end, end + contextLength).trim();
        return { prefix, suffix };
    }

    // If across multiple nodes, fallback to element context
    if (container instanceof Element) {
        return getTextContext(container, contextLength);
    }

    if (container.parentElement) {
        return getTextContext(container.parentElement, contextLength);
    }

    return { prefix: '', suffix: '' };
}


/**
 * Get text context around a target element for disambiguation
 */
function getTextContext(element: Element, contextLength: number = 32): { prefix: string; suffix: string } {
    const parent = element.parentElement;
    if (!parent) {
        return { prefix: '', suffix: '' };
    }

    const parentText = parent.textContent || '';
    const elementText = element.textContent || '';

    const index = parentText.indexOf(elementText);
    if (index === -1) {
        return { prefix: '', suffix: '' };
    }

    const prefix = parentText.slice(Math.max(0, index - contextLength), index).trim();
    const suffix = parentText.slice(index + elementText.length, index + elementText.length + contextLength).trim();

    return { prefix, suffix };
}

/**
 * Create a TextQuoteAnchor from Range (Selection)
 */
export function createAnchorFromRange(range: Range): TextQuoteAnchor | null {
    const exact = range.toString().replace(/\s+/g, ' ').trim();
    if (!exact) return null;

    const { prefix, suffix } = getSelectionContext(range);

    return {
        exact: exact.slice(0, 200),
        prefix,
        suffix
    };
}

/**
 * Create a TextQuoteAnchor for an element
 */
export function createTextQuoteAnchor(element: Element): TextQuoteAnchor | null {
    const exact = getElementText(element);

    // If no text, can't create a text anchor
    if (!exact) {
        // For images, create an anchor based on alt text or src
        if (element.tagName === 'IMG') {
            const img = element as HTMLImageElement;
            const alt = img.alt || '';
            const src = img.src || '';

            // Use alt text if available, otherwise use part of src
            const anchorText = alt || src.split('/').pop()?.split('?')[0] || 'image';
            return {
                exact: `[IMG:${anchorText}]`,
                prefix: '',
                suffix: '',
            };
        }
        return null;
    }

    const { prefix, suffix } = getTextContext(element);

    return {
        exact: exact.slice(0, 200), // Limit exact text length
        prefix,
        suffix,
    };
}

/**
 * Find the range matching the anchor within a scope (default: document)
 */
function findAnchorRange(anchor: TextQuoteAnchor, scope?: Element): Range | null {
    if (!anchor || !anchor.exact) return null;

    // Create a TreeWalker to search text nodes
    const root = scope || document.body;
    const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        null
    );

    let node: Text | null;
    while ((node = walker.nextNode() as Text | null)) {
        const text = node.textContent || '';

        // Clean text for matching
        const cleanText = text.replace(/\s+/g, ' ');
        const index = cleanText.indexOf(anchor.exact);

        if (index !== -1) {
            // Verify context if available
            const parent = node.parentElement;
            if (parent) {
                const parentText = parent.textContent || '';
                const cleanParentText = parentText.replace(/\s+/g, ' ');

                // Check prefix and suffix for disambiguation
                if (anchor.prefix || anchor.suffix) {
                    const pIndex = cleanParentText.indexOf(anchor.exact);
                    if (pIndex === -1) continue;

                    const beforeText = cleanParentText.slice(0, pIndex);
                    const afterText = cleanParentText.slice(pIndex + anchor.exact.length);

                    // Use loose matching for context (trim)
                    if (anchor.prefix && !beforeText.trim().endsWith(anchor.prefix.trim())) {
                        continue;
                    }
                    if (anchor.suffix && !afterText.trim().startsWith(anchor.suffix.trim())) {
                        continue;
                    }
                }

                // Found match! Create range
                const range = document.createRange();
                // We need to map the clean index back to the original text index
                // This is tricky if there are multiple spaces. 
                // For now, let's try strict matching on the node content first.

                const strictIndex = text.indexOf(anchor.exact);
                if (strictIndex !== -1) {
                    range.setStart(node, strictIndex);
                    range.setEnd(node, strictIndex + anchor.exact.length);
                    return range;
                }

                // Fallback: simple text match in the node
                // Warning: whitespace normalization might make precise highlighting tricky
                // But highlighting the parent element is a safe fallback implemented in findAnchoredElement
            }
        }
    }
    return null;
}

/**
 * Find an element on the page matching the TextQuoteAnchor
 * Returns the text node's parent element, or the image element
 */
export function findAnchoredElement(anchor: TextQuoteAnchor, scope?: Element): Element | null {
    if (!anchor || !anchor.exact) {
        return null;
    }

    // Handle image anchors specially
    if (anchor.exact.startsWith('[IMG:')) {
        const imgIdentifier = anchor.exact.slice(5, -1);
        const root = scope || document;
        const images = root.querySelectorAll('img');
        for (const img of images) {
            if (img.alt === imgIdentifier || img.src.includes(imgIdentifier)) {
                return img;
            }
        }
        return null;
    }

    // Attempt to find specific range within scope
    const range = findAnchorRange(anchor, scope);
    if (range) {
        return range.commonAncestorContainer instanceof Element
            ? range.commonAncestorContainer
            : range.commonAncestorContainer.parentElement;
    }

    // Fallback: use legacy strict text matching
    // Create a TreeWalker to search text nodes
    const root = scope || document.body;
    const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        null
    );

    let node: Text | null;
    while ((node = walker.nextNode() as Text | null)) {
        const text = node.textContent || '';

        // Check if this text node contains our anchor
        if (text.includes(anchor.exact)) {
            // Verify context if available
            const parent = node.parentElement;
            if (parent) {
                const parentText = parent.textContent || '';

                // Check prefix and suffix for disambiguation
                if (anchor.prefix || anchor.suffix) {
                    const index = parentText.indexOf(anchor.exact);
                    if (index === -1) continue;

                    const beforeText = parentText.slice(0, index);
                    const afterText = parentText.slice(index + anchor.exact.length);

                    if (anchor.prefix && !beforeText.endsWith(anchor.prefix)) {
                        continue;
                    }
                    if (anchor.suffix && !afterText.startsWith(anchor.suffix)) {
                        continue;
                    }
                }

                return parent;
            }
        }
    }

    return null;
}

/**
 * Generate a default label for an Element Pin
 */
export function generateElementPinLabel(element: Element | null, scrollPercent: number, anchor?: TextQuoteAnchor): string {
    // Priority 1: Use anchor text (user selection)
    if (anchor && anchor.exact && !anchor.exact.startsWith('[IMG:')) {
        const cleaned = anchor.exact;
        return cleaned.length <= 15 ? cleaned : cleaned.slice(0, 15) + '…';
    }

    // Priority 2: Use element text
    if (element) {
        const text = getElementText(element);
        if (text) {
            const cleaned = text.slice(0, 15);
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
export function createElementPin(element: Element): Pin {
    const container = findScrollContainer();
    const { scrollY } = getScrollPosition(container);
    const percent = calculateScrollPercent(container);

    // Check for user selection first
    const selection = window.getSelection();
    let anchor: TextQuoteAnchor | null = null;

    if (selection && !selection.isCollapsed) {
        // Use selection
        const range = selection.getRangeAt(0);
        anchor = createAnchorFromRange(range);
        selection.removeAllRanges(); // Clear selection after Pin creation
    }

    // Fallback to clicked element's full text
    if (!anchor) {
        anchor = createTextQuoteAnchor(element);
    }

    const defaultLabel = generateElementPinLabel(element, percent, anchor || undefined);

    // Get container selector for navigation
    let containerSelector: string | null = null;
    if (container !== window && container instanceof Element) {
        containerSelector = getElementSelector(container);
    }

    // Get exact element selector for robustness (Step 3 refinement)
    // If we have a selection, use the common ancestor element
    // Otherwise use the clicked element
    let targetElement = element;

    // If anchor was created from range, try to find the specific element it belongs to
    // We can't access 'range' here directly if it was cleared, but createAnchorFromRange doesn't return the element
    // So distinct logic: re-evaluate selection context just for selector
    if (selection && !selection.isCollapsed) {
        const range = selection.getRangeAt(0);
        const common = range.commonAncestorContainer;
        targetElement = (common instanceof Element) ? common : (common.parentElement || element);
    }

    const textElementSelector = getElementSelector(targetElement);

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
        textElementSelector, // Store exact DOM path
    };
}

/**
 * Highlight an element or text match temporarily
 */
/**
 * Highlight an element or text match temporarily
 */
export function highlightElement(element: Element, duration: number = 2000, anchor?: TextQuoteAnchor | null, retryCount = 0, scope?: Element): void {
    // Try to highlight exact range first if anchor provided
    if (anchor && !anchor.exact.startsWith('[IMG:')) {
        const range = findAnchorRange(anchor, scope);
        if (range) {
            // Force reflow to ensure rects are up to date
            void (element as HTMLElement).offsetHeight;

            const rects = range.getClientRects();

            // If no rects yet (maybe simply not rendered), retry a few times
            if (rects.length === 0 && retryCount < 5) {
                setTimeout(() => highlightElement(element, duration, anchor, retryCount + 1, scope), 100);
                return;
            }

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
                overlay.style.backgroundColor = 'rgba(255, 235, 59, 0.4)'; // Yellow highlight
                overlay.style.pointerEvents = 'none';
                overlay.style.zIndex = '2147483647';
                overlay.style.transition = 'opacity 0.3s ease';

                document.body.appendChild(overlay);
                overlays.push(overlay);
            }

            if (overlays.length > 0) {
                // Fade out
                setTimeout(() => {
                    overlays.forEach(o => o.style.opacity = '0');
                    setTimeout(() => {
                        overlays.forEach(o => o.remove());
                    }, 300);
                }, duration);

                return;
            }
        }
    }

    // Fallback to element highlight
    const originalOutline = (element as HTMLElement).style.outline;
    const originalBackground = (element as HTMLElement).style.backgroundColor;
    const originalTransition = (element as HTMLElement).style.transition;

    // Apply highlight
    (element as HTMLElement).style.transition = 'background-color 0.3s ease, outline 0.3s ease';
    (element as HTMLElement).style.outline = '2px solid #007bff';
    (element as HTMLElement).style.backgroundColor = 'rgba(0, 123, 255, 0.1)';

    // Fade out and restore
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
 * Scroll to an element smoothly
 */
/**
 * Scroll to an element smoothly and return promise when done
 */
export function scrollToElement(element: Element, container: Element | Window): Promise<void> {
    const rect = element.getBoundingClientRect();

    if (container === window) {
        const scrollY = window.scrollY + rect.top - 100; // 100px offset from top
        window.scrollTo({ top: scrollY, behavior: 'smooth' });
    } else {
        const containerEl = container as Element;
        const containerRect = containerEl.getBoundingClientRect();
        const scrollTop = containerEl.scrollTop + rect.top - containerRect.top - 100;
        containerEl.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }

    // Wait for smooth scroll to finish (approximate)
    return new Promise(resolve => setTimeout(resolve, 600));
}
