/**
 * Content Script Entry Point
 * Injects the Page Pins top bar into web pages
 */

import { TopBar } from './ui/topbar';

// Create and mount the top bar
const topBar = new TopBar();
topBar.mount();

// Listen for messages from background script
chrome.runtime.onMessage.addListener((message, _sender, _sendResponse) => {
    if (message.type === 'CREATE_PAGE_PIN') {
        console.log('[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut');
        topBar.createPagePin();
    }
});

console.log('[Page Pins] Content script loaded');
