/**
 * Top Bar Styles
 * CSS styles for the Page Pins top bar, isolated in Shadow DOM
 * Supports system theme (light/dark mode)
 */

export const topBarStyles = `
  :host {
    all: initial;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .topbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 2147483647;
    height: 40px;
    display: flex;
    align-items: center;
    padding: 0 12px;
    gap: 12px;
    font-size: 14px;
    transition: transform 0.2s ease, background-color 0.2s ease;

    /* Light mode (default) */
    background-color: rgba(255, 255, 255, 0.95);
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    color: #333;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .topbar-left {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
  }

  .topbar-right {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    .topbar {
      background-color: rgba(30, 30, 30, 0.95);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: #e0e0e0;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    }
  }

  .topbar.collapsed {
    transform: translateY(-100%);
  }

  .toggle-btn {
    position: fixed;
    top: 0;
    right: 20px;
    z-index: 2147483647;
    width: 32px;
    height: 20px;
    border: none;
    border-radius: 0 0 6px 6px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.2s ease, top 0.2s ease;
    
    /* Light mode */
    background-color: rgba(255, 255, 255, 0.95);
    color: #666;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  @media (prefers-color-scheme: dark) {
    .toggle-btn {
      background-color: rgba(30, 30, 30, 0.95);
      color: #aaa;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    }
  }

  .toggle-btn:hover {
    background-color: rgba(200, 200, 200, 0.95);
  }

  @media (prefers-color-scheme: dark) {
    .toggle-btn:hover {
      background-color: rgba(60, 60, 60, 0.95);
    }
  }

  .topbar:not(.collapsed) + .toggle-btn {
    top: 40px;
  }

  .toggle-btn svg {
    width: 14px;
    height: 14px;
    transition: transform 0.2s ease;
  }

  .topbar.collapsed + .toggle-btn svg {
    transform: rotate(180deg);
  }

  .add-pin-btn {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    transition: background-color 0.2s ease;

    /* Light mode */
    background-color: #007bff;
    color: white;
  }

  .add-pin-btn:hover {
    background-color: #0056b3;
  }

  @media (prefers-color-scheme: dark) {
    .add-pin-btn {
      background-color: #0a84ff;
    }
    .add-pin-btn:hover {
      background-color: #409cff;
    }
  }

  .search-input {
    flex: 0 0 200px;
    height: 28px;
    padding: 0 10px;
    border-radius: 6px;
    font-size: 13px;
    outline: none;
    transition: border-color 0.2s ease, background-color 0.2s ease;

    /* Light mode */
    background-color: #f5f5f5;
    border: 1px solid #ddd;
    color: #333;
  }

  .search-input::placeholder {
    color: #999;
  }

  .search-input:focus {
    border-color: #007bff;
    background-color: white;
  }

  @media (prefers-color-scheme: dark) {
    .search-input {
      background-color: #3a3a3a;
      border: 1px solid #555;
      color: #e0e0e0;
    }
    .search-input::placeholder {
      color: #888;
    }
    .search-input:focus {
      border-color: #0a84ff;
      background-color: #2a2a2a;
    }
  }

  .pin-list {
    flex: 1;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow-x: auto;
    overflow-y: hidden;
    padding: 4px 0;
    scrollbar-width: thin;
  }

  .pin-list::-webkit-scrollbar {
    height: 4px;
  }

  .pin-list::-webkit-scrollbar-track {
    background: transparent;
  }

  .pin-list::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 2px;
  }

  @media (prefers-color-scheme: dark) {
    .pin-list::-webkit-scrollbar-thumb {
      background-color: rgba(255, 255, 255, 0.2);
    }
  }

  .pin-item {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.2s ease;

    /* Light mode */
    background-color: #e9ecef;
    color: #495057;
  }

  .pin-item:hover {
    background-color: #dee2e6;
  }

  @media (prefers-color-scheme: dark) {
    .pin-item {
      background-color: #3a3a3a;
      color: #d0d0d0;
    }
    .pin-item:hover {
      background-color: #4a4a4a;
    }
  }

  .empty-hint {
    color: #999;
    font-size: 12px;
    font-style: italic;
  }

  @media (prefers-color-scheme: dark) {
    .empty-hint {
      color: #777;
    }
  }

  .pin-label {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .pin-delete {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #999;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.2s ease, background-color 0.2s ease;
  }

  .pin-item:hover .pin-delete {
    opacity: 1;
  }

  .pin-delete:hover {
    background-color: rgba(255, 0, 0, 0.2);
    color: #ff4444;
  }

  @media (prefers-color-scheme: dark) {
    .pin-delete {
      color: #888;
    }
    .pin-delete:hover {
      background-color: rgba(255, 100, 100, 0.2);
      color: #ff6666;
    }
  }

  .pin-item.editing {
    background-color: #fff;
    border: 1px solid #007bff;
  }

  @media (prefers-color-scheme: dark) {
    .pin-item.editing {
      background-color: #2a2a2a;
      border-color: #0a84ff;
    }
  }

  .pin-input {
    width: 100px;
    height: 22px;
    padding: 0 6px;
    border: none;
    border-radius: 3px;
    font-size: 12px;
    background: transparent;
    color: inherit;
    outline: none;
  }

  .pin-input::selection {
    background-color: #007bff;
    color: white;
  }

  @media (prefers-color-scheme: dark) {
    .pin-input::selection {
      background-color: #0a84ff;
    }
  }

  .pin-item.invalid {
    opacity: 0.6;
    background-color: #ffe6e6;
    border: 1px solid #ffcccc;
  }

  .pin-item.invalid .pin-label {
    text-decoration: line-through;
    color: #cc0000;
  }
  
  @media (prefers-color-scheme: dark) {
    .pin-item.invalid {
      background-color: #4a2a2a;
      border-color: #6a3a3a;
    }
    .pin-item.invalid .pin-label {
      color: #ff6666;
    }
  }

  .pin-rebind {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #999;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.2s ease;
  }

  .pin-rebind:hover {
    background-color: rgba(0, 123, 255, 0.2);
    color: #007bff;
  }

  @media (prefers-color-scheme: dark) {
    .pin-rebind {
      color: #888;
    }
    .pin-rebind:hover {
      background-color: rgba(10, 132, 255, 0.2);
      color: #0a84ff;
    }
  }

  .toast {
    position: fixed;
    top: 48px;
    right: 16px;
    z-index: 2147483647;
    max-width: 280px;
    padding: 8px 10px;
    border-radius: 6px;
    font-size: 12px;
    line-height: 1.4;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease;

    background-color: rgba(0, 0, 0, 0.75);
    color: #fff;
  }

  .toast.show {
    opacity: 1;
  }

  .toast.error {
    background-color: rgba(200, 60, 60, 0.9);
  }

  @media (prefers-color-scheme: dark) {
    .toast {
      background-color: rgba(20, 20, 20, 0.9);
      color: #f1f1f1;
    }
    .toast.error {
      background-color: rgba(160, 50, 50, 0.95);
    }
  }

  /* Search Results Dropdown */
  .search-container {
    position: relative;
    flex: 0 0 auto;
  }

  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    min-width: 300px;
    max-width: 450px;
    max-height: 400px;
    margin-top: 4px;
    overflow-y: auto;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    z-index: 2147483647;

    /* Light mode */
    background-color: #fff;
    border: 1px solid #ddd;
  }

  @media (prefers-color-scheme: dark) {
    .search-results {
      background-color: #2a2a2a;
      border-color: #444;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    }
  }

  .search-result-item {
    padding: 10px 12px;
    cursor: pointer;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    font-size: 13px;
    line-height: 1.5;
    transition: background-color 0.15s ease;

    /* Light mode */
    color: #333;
  }

  .search-result-item:last-child {
    border-bottom: none;
  }

  .search-result-item:hover {
    background-color: #f5f5f5;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-item {
      border-bottom-color: rgba(255, 255, 255, 0.05);
      color: #e0e0e0;
    }
    .search-result-item:hover {
      background-color: #3a3a3a;
    }
  }

  .search-result-highlight {
    background-color: #fff3cd;
    color: #856404;
    padding: 1px 2px;
    border-radius: 2px;
    font-weight: 500;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-highlight {
      background-color: #5a4a00;
      color: #ffd700;
    }
  }

  .search-no-result {
    padding: 16px 12px;
    text-align: center;
    font-size: 13px;
    font-style: italic;

    /* Light mode */
    color: #999;
  }

  @media (prefers-color-scheme: dark) {
    .search-no-result {
      color: #777;
    }
  }

  .search-result-count {
    padding: 8px 12px;
    font-size: 11px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);

    /* Light mode */
    color: #666;
    background-color: #f9f9f9;
  }

  @media (prefers-color-scheme: dark) {
    .search-result-count {
      color: #999;
      background-color: #252525;
      border-bottom-color: rgba(255, 255, 255, 0.1);
    }
  }

  /* Temporary search highlight on page */
  .page-pins-search-highlight {
    background-color: #ffeb3b !important;
    outline: 2px solid #ff9800 !important;
    outline-offset: 1px;
    border-radius: 2px;
    animation: search-highlight-pulse 0.3s ease-in-out;
  }

  @keyframes search-highlight-pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
    100% {
      transform: scale(1);
    }
  }
`;
