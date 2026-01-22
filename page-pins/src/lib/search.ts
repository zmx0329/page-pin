/**
 * Search Module
 * Implements Exact (substring) search functionality
 */

import { TextChunk } from './chunker';

/**
 * Match range within a snippet
 */
export interface MatchRange {
    /** Start index within snippet */
    start: number;
    /** End index within snippet */
    end: number;
}

/**
 * Search result representation
 */
export interface SearchResult {
    /** The matched chunk */
    chunk: TextChunk;
    /** Snippet with context (20-40 chars) */
    snippet: string;
    /** Match positions within the snippet for highlighting */
    matchRanges: MatchRange[];
    /** Original match position in chunk text */
    matchIndex: number;
}

/**
 * Context size for snippet (characters before/after match)
 */
const SNIPPET_CONTEXT_SIZE = 25;

/**
 * Maximum snippet length
 */
const MAX_SNIPPET_LENGTH = 60;

/**
 * Generate a snippet with context around the match
 */
function generateSnippet(text: string, matchStart: number, matchEnd: number): { snippet: string; matchRanges: MatchRange[] } {
    const matchLength = matchEnd - matchStart;

    // Calculate snippet boundaries
    let snippetStart = Math.max(0, matchStart - SNIPPET_CONTEXT_SIZE);
    let snippetEnd = Math.min(text.length, matchEnd + SNIPPET_CONTEXT_SIZE);

    // Adjust to not cut words (find word boundaries)
    if (snippetStart > 0) {
        // Find the start of the previous word or use a reasonable boundary
        const searchStart = Math.max(0, snippetStart - 10);
        const beforeText = text.substring(searchStart, snippetStart);
        const spaceIndex = beforeText.lastIndexOf(' ');
        if (spaceIndex !== -1) {
            snippetStart = searchStart + spaceIndex + 1;
        }
    }

    if (snippetEnd < text.length) {
        // Find the end of the next word
        const afterText = text.substring(snippetEnd, Math.min(text.length, snippetEnd + 10));
        const spaceIndex = afterText.indexOf(' ');
        if (spaceIndex !== -1) {
            snippetEnd = snippetEnd + spaceIndex;
        }
    }

    // Extract snippet
    let snippet = text.substring(snippetStart, snippetEnd);

    // Add ellipsis if truncated
    const prefix = snippetStart > 0 ? '...' : '';
    const suffix = snippetEnd < text.length ? '...' : '';

    // Calculate match position in snippet
    const matchStartInSnippet = prefix.length + (matchStart - snippetStart);

    return {
        snippet: prefix + snippet + suffix,
        matchRanges: [{
            start: matchStartInSnippet,
            end: matchStartInSnippet + matchLength
        }]
    };
}

/**
 * Perform exact (substring) search
 * @param query Search query string
 * @param chunks Array of text chunks to search
 * @returns Array of search results
 */
export function exactSearch(query: string, chunks: TextChunk[]): SearchResult[] {
    if (!query || query.trim().length === 0) {
        return [];
    }

    const normalizedQuery = query.toLowerCase().trim();
    const results: SearchResult[] = [];

    for (const chunk of chunks) {
        const text = chunk.text;
        const normalizedText = text.toLowerCase();

        // Find all matches in this chunk
        let searchStart = 0;
        let matchIndex: number;

        while ((matchIndex = normalizedText.indexOf(normalizedQuery, searchStart)) !== -1) {
            const matchEnd = matchIndex + normalizedQuery.length;

            // Generate snippet with context
            const { snippet, matchRanges } = generateSnippet(text, matchIndex, matchEnd);

            results.push({
                chunk,
                snippet,
                matchRanges,
                matchIndex
            });

            // Move past this match to find next one
            searchStart = matchIndex + 1;
        }
    }

    // Sort results by position in document (using posHint)
    results.sort((a, b) => a.chunk.posHint - b.chunk.posHint);

    return results;
}

/**
 * Highlight matches in a specific Range
 * Creates Range objects covering the matched text for highlighting
 */
export function createMatchRange(chunk: TextChunk, matchIndex: number, matchLength: number): Range | null {
    try {
        const originalRange = chunk.range;
        const textNode = originalRange.startContainer;

        if (textNode.nodeType !== Node.TEXT_NODE) {
            return null;
        }

        const text = textNode.textContent || '';

        // Find the chunk text position in the text node
        const chunkStartInNode = text.indexOf(chunk.text);
        if (chunkStartInNode === -1) {
            // Try with trimmed text
            const trimmedChunk = chunk.text.trim();
            const trimmedStart = text.indexOf(trimmedChunk);
            if (trimmedStart === -1) {
                return null;
            }
            // Calculate actual position
            const actualStart = trimmedStart + matchIndex;
            const actualEnd = actualStart + matchLength;

            if (actualEnd > text.length || actualStart < 0) {
                return null;
            }

            const matchRange = document.createRange();
            matchRange.setStart(textNode, actualStart);
            matchRange.setEnd(textNode, actualEnd);
            return matchRange;
        }

        // Calculate actual position in text node
        const actualStart = chunkStartInNode + matchIndex;
        const actualEnd = actualStart + matchLength;

        if (actualEnd > text.length || actualStart < 0) {
            return null;
        }

        const matchRange = document.createRange();
        matchRange.setStart(textNode, actualStart);
        matchRange.setEnd(textNode, actualEnd);

        return matchRange;
    } catch (error) {
        console.warn('[Page Pins] Failed to create match range:', error);
        return null;
    }
}

/**
 * Find and create a range for the query text within an element
 */
export function findQueryInElement(element: Element, query: string): Range | null {
    const normalizedQuery = query.toLowerCase();

    // Walk through all text nodes in the element
    const walker = document.createTreeWalker(
        element,
        NodeFilter.SHOW_TEXT,
        null
    );

    let textNode: Text | null;
    while ((textNode = walker.nextNode() as Text | null)) {
        const text = textNode.textContent || '';
        const normalizedText = text.toLowerCase();
        const matchIndex = normalizedText.indexOf(normalizedQuery);

        if (matchIndex !== -1) {
            try {
                const range = document.createRange();
                range.setStart(textNode, matchIndex);
                range.setEnd(textNode, matchIndex + query.length);
                return range;
            } catch (e) {
                continue;
            }
        }
    }

    return null;
}
