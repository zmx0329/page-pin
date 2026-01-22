/**
 * Page Chunker Module
 * Splits page content into searchable text chunks
 */

/**
 * Text chunk representation
 */
export interface TextChunk {
    /** The text content of the chunk */
    text: string;
    /** The DOM Range covering this chunk */
    range: Range;
    /** The element containing this chunk */
    element: Element;
    /** Scroll Y position hint for fallback navigation */
    posHint: number;
}

/**
 * Elements to skip during text extraction
 */
const SKIP_ELEMENTS = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'IFRAME',
    'SVG', 'CANVAS', 'VIDEO', 'AUDIO', 'OBJECT', 'EMBED'
]);

/**
 * Check if an element is visible
 */
function isElementVisible(element: Element): boolean {
    const style = window.getComputedStyle(element);
    if (style.display === 'none' || style.visibility === 'hidden') {
        return false;
    }
    // Check if element has dimensions
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
}

/**
 * Get the Y position of an element relative to the document
 */
function getElementYPosition(element: Element): number {
    const rect = element.getBoundingClientRect();
    return window.scrollY + rect.top;
}

/**
 * Extract text chunks from the page
 * Each chunk represents a text node's content with its position info
 */
export function getPageChunks(): TextChunk[] {
    const chunks: TextChunk[] = [];
    
    // Create a TreeWalker to iterate through all text nodes
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: (node: Text) => {
                const parent = node.parentElement;
                if (!parent) return NodeFilter.FILTER_REJECT;
                
                // Skip elements in the skip list
                if (SKIP_ELEMENTS.has(parent.tagName)) {
                    return NodeFilter.FILTER_REJECT;
                }
                
                // Skip empty or whitespace-only text
                const text = node.textContent?.trim();
                if (!text || text.length === 0) {
                    return NodeFilter.FILTER_REJECT;
                }
                
                // Skip hidden elements
                if (!isElementVisible(parent)) {
                    return NodeFilter.FILTER_REJECT;
                }
                
                return NodeFilter.FILTER_ACCEPT;
            }
        }
    );
    
    let textNode: Text | null;
    while ((textNode = walker.nextNode() as Text | null)) {
        const text = textNode.textContent?.trim();
        if (!text) continue;
        
        const parent = textNode.parentElement;
        if (!parent) continue;
        
        // Create a Range for this text node
        const range = document.createRange();
        range.selectNodeContents(textNode);
        
        chunks.push({
            text: text,
            range: range,
            element: parent,
            posHint: getElementYPosition(parent)
        });
    }
    
    return chunks;
}

/**
 * Get chunks with merged adjacent text nodes for better context
 * This provides better search results by grouping related text
 */
export function getMergedChunks(): TextChunk[] {
    const rawChunks = getPageChunks();
    const mergedChunks: TextChunk[] = [];
    
    // Group chunks by parent element
    const elementGroups = new Map<Element, TextChunk[]>();
    
    for (const chunk of rawChunks) {
        const parent = chunk.element;
        if (!elementGroups.has(parent)) {
            elementGroups.set(parent, []);
        }
        elementGroups.get(parent)!.push(chunk);
    }
    
    // Merge chunks within each element
    for (const [element, chunks] of elementGroups) {
        if (chunks.length === 0) continue;
        
        // Combine all text from the same element
        const combinedText = chunks.map(c => c.text).join(' ');
        
        // Create a range covering all text in this element
        const range = document.createRange();
        range.setStart(chunks[0].range.startContainer, chunks[0].range.startOffset);
        range.setEnd(
            chunks[chunks.length - 1].range.endContainer,
            chunks[chunks.length - 1].range.endOffset
        );
        
        mergedChunks.push({
            text: combinedText,
            range: range,
            element: element,
            posHint: getElementYPosition(element)
        });
    }
    
    return mergedChunks;
}
