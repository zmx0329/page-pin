/**
 * Top Bar Component
 * Creates and manages the Page Pins top bar UI in Shadow DOM
 */

import { topBarStyles } from './styles';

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
        + Pin
      </button>
      
      <input 
        type="text" 
        class="search-input" 
        id="search-input" 
        placeholder="查找定位..."
      />
      
      <div class="pin-list" id="pin-list">
        <span class="empty-hint">暂无 Pin，点击 + Pin 添加</span>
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

    constructor() {
        // Create host element for Shadow DOM
        this.hostElement = document.createElement('div');
        this.hostElement.id = 'page-pins-root';

        // Create closed Shadow DOM for style isolation
        this.shadowRoot = this.hostElement.attachShadow({ mode: 'closed' });
        this.shadowRoot.innerHTML = createTopBarHTML();

        this.setupEventListeners();
    }

    /**
     * Mount the top bar to the document
     */
    mount(): void {
        const doMount = () => {
            if (document.body) {
                document.body.prepend(this.hostElement);
                console.log('[Page Pins] Top bar mounted successfully');
            } else {
                console.error('[Page Pins] document.body not available');
            }
        };

        // Check document ready state
        if (document.readyState === 'loading') {
            // DOM is still loading, wait for DOMContentLoaded
            document.addEventListener('DOMContentLoaded', doMount);
            console.log('[Page Pins] Waiting for DOMContentLoaded...');
        } else {
            // DOM is already ready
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
    private handleAddPin(): void {
        const scrollY = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = scrollHeight > 0 ? Math.round((scrollY / scrollHeight) * 100) : 0;

        console.log(`[Page Pins] + Pin clicked at position: scrollY=${scrollY}, percent=${percent}%`);
        // TODO: Implement actual pin creation in Step 2
    }

    /**
     * Create a Page Pin (called from keyboard shortcut)
     */
    createPagePin(): void {
        this.handleAddPin();
    }
}
