/**
 * Background Service Worker
 * Handles keyboard shortcuts and forwards messages to content scripts
 */

// Listen for keyboard shortcut commands
chrome.commands.onCommand.addListener((command) => {
    if (command === 'create-pin') {
        // Forward the command to the active tab's content script
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            if (tabs[0]?.id) {
                chrome.tabs.sendMessage(tabs[0].id, { type: 'CREATE_PAGE_PIN' });
            }
        });
    }
});

// Log when the service worker starts
console.log('[Page Pins] Background service worker started');
