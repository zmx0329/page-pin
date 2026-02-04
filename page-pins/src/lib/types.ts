/**
 * Pin Types and Data Structures
 * Defines the core types for Pin management
 */

/**
 * Type of Pin
 * - 'page': Page Pin based on scroll position
 * - 'element': Element Pin based on DOM anchor (implemented in Step 3)
 */
export type PinType = 'page' | 'element';

/**
 * TextQuoteAnchor for Element Pin (W3C Web Annotation standard)
 * Used for robust element anchoring
 */
export interface TextQuoteAnchor {
    /** The exact text content */
    exact: string;
    /** Text before the target (for disambiguation) */
    prefix?: string;
    /** Text after the target (for disambiguation) */
    suffix?: string;
    /** Exact text position within a scope (for precise relocation) */
    position?: TextPositionAnchor;
}

export interface TextPositionAnchor {
    type: 'TextPositionSelector';
    start: number;
    end: number;
}

/**
 * Pin data structure
 */
export interface Pin {
    /** Unique identifier */
    id: string;
    /** User-defined or auto-generated label */
    label: string;
    /** Auto-generated default label (used when user clears the name) */
    defaultLabel: string;
    /** Type of pin */
    type: PinType;
    /** Text quote anchor for Element Pin (null for Page Pin) */
    anchor: TextQuoteAnchor | null;
    /** Scroll Y position when pin was created */
    scrollY: number;
    /** Page scroll percentage (0-100) */
    percent: number;
    /** Creation timestamp */
    createdAt: number;
    /** Whether the anchor is invalid (for Element Pin) */
    isInvalid: boolean;
    /** CSS selector for the scroll container (for SPA apps) */
    containerSelector?: string | null;
    /** CSS selector for the element containing the text anchor (for robust positioning) */
    textElementSelector?: string | null;
    /** Anchor X position when pin was created (for distinguishing left/right columns) */
    anchorX?: number | null;
}

/**
 * Storage structure for pins
 * Keyed by URL (without hash)
 */
export interface PinStore {
    /** Data version for future migrations */
    version: number;
    /** Pins grouped by URL */
    pins: Record<string, Pin[]>;
}

/**
 * Current storage version
 */
export const STORAGE_VERSION = 1;

/**
 * Generate a unique ID for a new pin
 */
export function generatePinId(): string {
    return `pin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get the normalized URL (without hash) for storage key
 */
export function getNormalizedUrl(url: string = window.location.href): string {
    const urlObj = new URL(url);
    urlObj.hash = '';
    return urlObj.href;
}

function isScrollableElement(el: Element): boolean {
    const style = window.getComputedStyle(el);
    const overflowY = style.overflowY;
    if (overflowY !== 'auto' && overflowY !== 'scroll' && overflowY !== 'overlay') {
        return false;
    }
    return el.scrollHeight > el.clientHeight + 10;
}

function findBestScrollableAncestor(element: Element | null): Element | null {
    let current: Element | null = element;
    let best: Element | null = null;
    let bestScrollArea = 0;
    while (current && current !== document.body) {
        if (isScrollableElement(current)) {
            const scrollableHeight = current.scrollHeight - current.clientHeight;
            if (scrollableHeight > bestScrollArea) {
                bestScrollArea = scrollableHeight;
                best = current;
            }
        }
        current = current.parentElement;
    }

    if (document.body && isScrollableElement(document.body)) {
        const scrollableHeight = document.body.scrollHeight - document.body.clientHeight;
        if (scrollableHeight > bestScrollArea) {
            bestScrollArea = scrollableHeight;
            best = document.body;
        }
    }

    return best;
}

/**
 * Find the actual scrolling container
 * Some SPAs (like Feishu) use an inner div as the scroll container
 */
export function findScrollContainer(): Element | Window {
    // If the window itself scrolls, prefer it.
    if (document.documentElement.scrollHeight > window.innerHeight + 10) {
        return window;
    }

    // First check common SPA scroll container patterns
    const commonSelectors = [
        '[data-scroll-container]',
        '.scroll-container',
        '.main-content',
        'main',
        '[role="main"]',
        '.content-wrapper',
    ];

    for (const selector of commonSelectors) {
        const el = document.querySelector(selector);
        if (el && isScrollableElement(el)) {
            return el;
        }
    }

    // Look for the element with the largest scrollable area
    let bestContainer: Element | null = null;
    let bestScrollArea = 0;

    const checkElement = (el: Element) => {
        if (isScrollableElement(el)) {
            const scrollableHeight = el.scrollHeight - el.clientHeight;
            if (scrollableHeight > 50 && scrollableHeight > bestScrollArea) {
                bestScrollArea = scrollableHeight;
                bestContainer = el;
            }
        }
    };

    if (document.body) {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
        let current = walker.currentNode as Element | null;
        while (current) {
            checkElement(current);
            current = walker.nextNode() as Element | null;
        }
    }

    // If found a good container, use it
    if (bestContainer && bestScrollArea > 100) {
        return bestContainer;
    }

    return window;
}

export function findScrollContainerFromViewport(): Element | Window {
    if (document.documentElement.scrollHeight > window.innerHeight + 10) {
        return window;
    }

    const x = Math.floor(window.innerWidth / 2);
    const y = Math.floor(window.innerHeight / 2);
    const target = document.elementFromPoint(x, y);
    const element = target instanceof Element ? target : target?.parentElement || null;
    const nearest = findBestScrollableAncestor(element);
    if (nearest) {
        return nearest;
    }

    return findScrollContainer();
}

/**
 * Find the nearest scroll container for a given element, otherwise fallback to global detection.
 */
export function findScrollContainerForElement(element: Element | null): Element | Window {
    const nearest = findBestScrollableAncestor(element);
    if (nearest) {
        return nearest;
    }
    return findScrollContainer();
}

/**
 * Get a CSS selector for an element
 */
function getElementSelector(el: Element): string | null {
    const escapeIdentifier = (value: string): string => {
        if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
            return CSS.escape(value);
        }
        return value.replace(/([ !"#$%&'()*+,./:;<=>?@[\\\]^`{|}~])/g, '\\$1');
    };

    if (el.id) {
        return `#${escapeIdentifier(el.id)}`;
    }

    // Try nth-child with recursion for robustness
    const path: string[] = [];
    let current: Element | null = el;

    while (current && current !== document.body && current !== document.documentElement) {
        let selector = current.tagName.toLowerCase();

        if (current.id) {
            selector = `#${current.id}`;
            path.unshift(selector);
            break; // Stop at ID
        } else {
            const parent = current.parentElement;
            if (parent) {
                const siblings = Array.from(parent.children).filter(c => c.tagName.toLowerCase() === current!.tagName.toLowerCase());
                if (siblings.length > 1) {
                    const index = siblings.indexOf(current) + 1;
                    selector += `:nth-of-type(${index})`;
                }
            }
            path.unshift(selector);
            current = current.parentElement;
        }
    }

    return path.join(' > ');

    return null;
}

/**
 * Get scroll position from a container
 */
export function getScrollPosition(container: Element | Window): { scrollY: number; scrollHeight: number; clientHeight: number } {
    if (container === window) {
        return {
            scrollY: window.scrollY,
            scrollHeight: document.documentElement.scrollHeight,
            clientHeight: window.innerHeight,
        };
    } else {
        const el = container as Element;
        return {
            scrollY: el.scrollTop,
            scrollHeight: el.scrollHeight,
            clientHeight: el.clientHeight,
        };
    }
}

/**
 * Scroll a container to a position
 */
export function scrollContainer(container: Element | Window, scrollY: number): void {
    if (container === window) {
        window.scrollTo({ top: scrollY, behavior: 'smooth' });
    } else {
        (container as Element).scrollTo({ top: scrollY, behavior: 'smooth' });
    }
}

/**
 * Get scroll container from a pin's stored selector
 */
export function getContainerFromSelector(selector: string | null | undefined): Element | Window {
    if (!selector) return findScrollContainerFromViewport();

    try {
        const el = document.querySelector(selector);
        if (el && isScrollableElement(el)) {
            return el;
        }
    } catch (error) {
        console.warn('[Page Pins] Invalid container selector:', selector, error);
    }
    return findScrollContainerFromViewport();
}

/**
 * Calculate scroll percentage from a container
 */
export function calculateScrollPercent(container?: Element | Window): number {
    const target = container || findScrollContainer();
    const { scrollY, scrollHeight, clientHeight } = getScrollPosition(target);

    const maxScroll = scrollHeight - clientHeight;
    if (maxScroll <= 10) return 0;

    return Math.round((scrollY / maxScroll) * 100);
}

/**
 * Create a Page Pin at current scroll position
 */
export function createPagePin(): Pin {
    const container = findScrollContainerFromViewport();
    const { scrollY } = getScrollPosition(container);
    const percent = calculateScrollPercent(container);
    const defaultLabel = `Page ${percent}%`;

    // Store the container selector for later navigation
    let containerSelector: string | null = null;
    if (container !== window && container instanceof Element) {
        containerSelector = getElementSelector(container);
    }

    return {
        id: generatePinId(),
        label: defaultLabel,
        defaultLabel,
        type: 'page',
        anchor: null,
        scrollY,
        percent,
        createdAt: Date.now(),
        isInvalid: false,
        containerSelector,
    };
}
