"use strict";(()=>{var C=`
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
`;function E(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function g(n=window.location.href){let e=new URL(n);return e.hash="",e.href}function f(){let n=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let o of n){let s=document.querySelector(o);if(s&&s.scrollHeight>s.clientHeight+10)return s}let e=null,t=0,i=o=>{let l=window.getComputedStyle(o).overflowY;if(l==="auto"||l==="scroll"||l==="overlay"){let a=o.scrollHeight-o.clientHeight;a>50&&a>t&&(t=a,e=o)}};if(i(document.body),document.body.childNodes.forEach(o=>{o instanceof Element&&i(o)}),e&&t>100)return e;if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let r=document.querySelectorAll("*");for(let o of r){let s=window.getComputedStyle(o);if((s.overflowY==="auto"||s.overflowY==="scroll")&&o.scrollHeight>o.clientHeight+50)return o}return window}function _(n){if(n.id)return`#${n.id}`;let e=n.tagName.toLowerCase(),t=Array.from(n.classList).slice(0,2).join(".");if(t){let r=`${e}.${t}`;if(document.querySelectorAll(r).length===1)return r}let i=n.parentElement;if(i){let o=Array.from(i.children).indexOf(n)+1;return`${e}:nth-child(${o})`}return null}function m(n){if(n===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let e=n;return{scrollY:e.scrollTop,scrollHeight:e.scrollHeight,clientHeight:e.clientHeight}}}function M(n,e){n===window?window.scrollTo({top:e,behavior:"smooth"}):n.scrollTo({top:e,behavior:"smooth"})}function I(n){return n&&document.querySelector(n)||window}function v(n){let e=n||f(),{scrollY:t,scrollHeight:i,clientHeight:r}=m(e),o=i-r;return o<=10?0:Math.round(t/o*100)}function R(){let n=f(),{scrollY:e}=m(n),t=v(n),i=`Page ${t}%`,r=null;return n!==window&&n instanceof Element&&(r=_(n)),{id:E(),label:i,defaultLabel:i,type:"page",anchor:null,scrollY:e,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:r}}var w="page_pins_data";async function h(){let e=(await chrome.storage.local.get(w))[w];return e?e.version<1?{...e,version:1}:e:{version:1,pins:{}}}async function T(n){await chrome.storage.local.set({[w]:n})}async function $(){let n=g();return(await h()).pins[n]||[]}async function k(n){let e=g(),t=await h();t.pins[e]||(t.pins[e]=[]),t.pins[e].push(n),await T(t),console.log(`[Page Pins] Pin added: ${n.label} (${n.id})`)}async function x(n,e){let t=g(),i=await h(),r=i.pins[t];if(!r)return;let o=r.findIndex(s=>s.id===n);o!==-1&&(i.pins[t][o]={...r[o],...e},await T(i),console.log(`[Page Pins] Pin updated: ${n}`))}async function A(n){let e=g(),t=await h(),i=t.pins[e];i&&(t.pins[e]=i.filter(r=>r.id!==n),t.pins[e].length===0&&delete t.pins[e],await T(t),console.log(`[Page Pins] Pin deleted: ${n}`))}function N(n){return n.tagName==="IMG"?"":(n.textContent||"").replace(/\s+/g," ").trim()}function G(n,e=32){let t=n.commonAncestorContainer,i=t.textContent||"",r=n.toString();if(t.nodeType===Node.TEXT_NODE){let o=t.textContent||"",s=n.startOffset,l=n.endOffset,a=o.slice(Math.max(0,s-e),s).trim(),c=o.slice(l,l+e).trim();return{prefix:a,suffix:c}}return t instanceof Element?L(t,e):t.parentElement?L(t.parentElement,e):{prefix:"",suffix:""}}function L(n,e=32){let t=n.parentElement;if(!t)return{prefix:"",suffix:""};let i=t.textContent||"",r=n.textContent||"",o=i.indexOf(r);if(o===-1)return{prefix:"",suffix:""};let s=i.slice(Math.max(0,o-e),o).trim(),l=i.slice(o+r.length,o+r.length+e).trim();return{prefix:s,suffix:l}}function z(n){let e=n.toString().replace(/\s+/g," ").trim();if(!e)return null;let{prefix:t,suffix:i}=G(n);return{exact:e.slice(0,200),prefix:t,suffix:i}}function D(n){let e=N(n);if(!e){if(n.tagName==="IMG"){let r=n,o=r.alt||"",s=r.src||"";return{exact:`[IMG:${o||s.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}return null}let{prefix:t,suffix:i}=L(n);return{exact:e.slice(0,200),prefix:t,suffix:i}}function Y(n){if(!n||!n.exact)return null;let e=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),t;for(;t=e.nextNode();){let i=t.textContent||"";if(i.replace(/\s+/g," ").indexOf(n.exact)!==-1){let s=t.parentElement;if(s){let a=(s.textContent||"").replace(/\s+/g," ");if(n.prefix||n.suffix){let u=a.indexOf(n.exact);if(u===-1)continue;let d=a.slice(0,u),W=a.slice(u+n.exact.length);if(n.prefix&&!d.trim().endsWith(n.prefix.trim())||n.suffix&&!W.trim().startsWith(n.suffix.trim()))continue}let c=document.createRange(),p=i.indexOf(n.exact);if(p!==-1)return c.setStart(t,p),c.setEnd(t,p+n.exact.length),c}}}return null}function S(n){if(!n||!n.exact)return null;if(n.exact.startsWith("[IMG:")){let r=n.exact.slice(5,-1),o=document.querySelectorAll("img");for(let s of o)if(s.alt===r||s.src.includes(r))return s;return null}let e=Y(n);if(e)return e.commonAncestorContainer instanceof Element?e.commonAncestorContainer:e.commonAncestorContainer.parentElement;let t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),i;for(;i=t.nextNode();)if((i.textContent||"").includes(n.exact)){let o=i.parentElement;if(o){let s=o.textContent||"";if(n.prefix||n.suffix){let l=s.indexOf(n.exact);if(l===-1)continue;let a=s.slice(0,l),c=s.slice(l+n.exact.length);if(n.prefix&&!a.endsWith(n.prefix)||n.suffix&&!c.startsWith(n.suffix))continue}return o}}return null}function F(n,e,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let i=t.exact;return i.length<=15?i:i.slice(0,15)+"\u2026"}if(n){let i=N(n);if(i){let r=i.slice(0,15);return r.length<i.length?r+"\u2026":r}if(n.tagName==="IMG"){let r=n;if(r.alt){let o=r.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(o.length<r.alt.length?o+"\u2026":o)}return"\u56FE\u7247"}}return`Page ${e}%`}function Q(n){if(n.id)return`#${n.id}`;let e=[],t=n;for(;t&&t!==document.body;){let i=t.tagName.toLowerCase();if(t.id){i=`#${t.id}`,e.unshift(i);break}let r=t.parentElement;if(r){let o=Array.from(r.children).filter(s=>s.tagName===t.tagName);if(o.length>1){let s=o.indexOf(t)+1;i+=`:nth-of-type(${s})`}}e.unshift(i),t=r}return e.length>0?e.join(" > "):null}function H(n){let e=f(),{scrollY:t}=m(e),i=v(e),r=window.getSelection(),o=null;if(r&&!r.isCollapsed){let a=r.getRangeAt(0);o=z(a),r.removeAllRanges()}o||(o=D(n));let s=F(n,i,o||void 0),l=null;return e!==window&&e instanceof Element&&(l=Q(e)),{id:E(),label:s,defaultLabel:s,type:"element",anchor:o,scrollY:t,percent:i,createdAt:Date.now(),isInvalid:!1,containerSelector:l}}function b(n,e=2e3,t,i=0){if(t&&!t.exact.startsWith("[IMG:")){let l=Y(t);if(l){n.offsetHeight;let a=l.getClientRects();if(a.length===0&&i<5){setTimeout(()=>b(n,e,t,i+1),100);return}let c=[];for(let p=0;p<a.length;p++){let u=a[p];if(u.width===0||u.height===0)continue;let d=document.createElement("div");d.style.position="fixed",d.style.left=`${u.left}px`,d.style.top=`${u.top}px`,d.style.width=`${u.width}px`,d.style.height=`${u.height}px`,d.style.backgroundColor="rgba(255, 235, 59, 0.4)",d.style.pointerEvents="none",d.style.zIndex="2147483647",d.style.transition="opacity 0.3s ease",document.body.appendChild(d),c.push(d)}if(c.length>0){setTimeout(()=>{c.forEach(p=>p.style.opacity="0"),setTimeout(()=>{c.forEach(p=>p.remove())},300)},e);return}}}let r=n.style.outline,o=n.style.backgroundColor,s=n.style.transition;n.style.transition="background-color 0.3s ease, outline 0.3s ease",n.style.outline="2px solid #007bff",n.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{n.style.backgroundColor="rgba(0, 123, 255, 0)",n.style.outline="transparent",setTimeout(()=>{n.style.outline=r,n.style.backgroundColor=o,n.style.transition=s},300)},e)}function B(n,e){let t=n.getBoundingClientRect();if(e===window){let i=window.scrollY+t.top-100;window.scrollTo({top:i,behavior:"smooth"})}else{let i=e,r=i.getBoundingClientRect(),o=i.scrollTop+t.top-r.top-100;i.scrollTo({top:o,behavior:"smooth"})}return new Promise(i=>setTimeout(i,600))}function q(){return`
    <style>${C}</style>
    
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
        placeholder="\u67E5\u627E\u5B9A\u4F4D..."
      />
      
      <div class="pin-list" id="pin-list">
        <span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>
      </div>
    </div>
    
    <button class="toggle-btn" id="toggle-btn" title="\u6298\u53E0/\u5C55\u5F00">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  `}var P=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=q(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",e=>this.handleGlobalClick(e),!0),document.addEventListener("mouseover",e=>{this.isSelecting&&!this.hostElement.contains(e.target)&&this.handleSelectionHover(e.target)},!0),document.addEventListener("mousedown",e=>{(this.isSelecting||e.altKey)&&this.hostElement.contains(e.target)},!0)}handleSelectionHover(e){this.lastHighlightedElement&&this.lastHighlightedElement!==e&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),e instanceof HTMLElement&&(e.style.outline="2px dashed #007bff",this.lastHighlightedElement=e)}handleGlobalClick(e){if(!this.hostElement.contains(e.target)){if(e.altKey&&!this.isSelecting){e.preventDefault(),e.stopPropagation(),this.handleElementSelection(e.target);return}this.isSelecting&&(e.preventDefault(),e.stopPropagation(),this.handleElementSelection(e.target),this.isSelecting=!1,this.rebindPinId=null,this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null))}}async handleElementSelection(e){try{if(b(e),this.rebindPinId){let t=this.pins.find(i=>i.id===this.rebindPinId);if(t){let i=H(e);t.anchor=i.anchor,t.scrollY=i.scrollY,t.percent=i.percent,t.containerSelector=i.containerSelector,t.isInvalid=!1,await x(t.id,{anchor:t.anchor,scrollY:t.scrollY,percent:t.percent,containerSelector:t.containerSelector,isInvalid:!1}),this.renderPinList(),console.log(`[Page Pins] Pin rebound: ${t.label}`)}}else{let t=H(e);await k(t),this.pins.push(t),this.renderPinList(t.id),console.log(`[Page Pins] Element Pin created: ${t.label}`)}}catch(t){console.error("[Page Pins] Failed to process element selection:",t)}}startRebind(e){this.isSelecting=!0,this.rebindPinId=e,console.log(`[Page Pins] Started rebinding for pin: ${e}. Please click on an element.`)}mount(){let e=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",e),console.log("[Page Pins] Waiting for DOMContentLoaded...")):e()}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}async loadPins(){try{this.pins=await $();let e=!1;for(let t of this.pins)if(t.type==="element"&&t.anchor){let i=!!S(t.anchor);t.isInvalid!==!i&&(t.isInvalid=!i,e=!0,await x(t.id,{isInvalid:!i}))}this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(e){console.error("[Page Pins] Failed to load pins:",e)}}renderPinList(e){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(i=>{if(this.editingPinId===i.id)return`
                    <div class="pin-item editing" data-pin-id="${i.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(i.label)}" data-pin-id="${i.id}" />
                    </div>
                `;let o=i.isInvalid?"invalid":"",s=i.isInvalid?`<button class="pin-rebind" data-pin-id="${i.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${o}" data-pin-id="${i.id}">
                    <span class="pin-label">${this.escapeHtml(i.label)}</span>
                    ${s}
                    <button class="pin-delete" data-pin-id="${i.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(i=>{let r=t.querySelector(`[data-pin-id="${i.id}"]`);if(!r)return;if(this.editingPinId===i.id){let s=r.querySelector(".pin-input");s&&(s.focus(),s.select(),s.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(i.id,s.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(i))}),s.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===i.id&&this.saveRename(i.id,s.value)},100)}),s.addEventListener("click",l=>l.stopPropagation()))}else{r.addEventListener("click",a=>{let c=a.target;if(c.classList.contains("pin-rebind")){a.stopPropagation(),this.startRebind(i.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(i)});let s=r.querySelector(".pin-label");s&&s.addEventListener("dblclick",a=>{a.stopPropagation(),this.startRename(i.id)});let l=r.querySelector(".pin-delete");l&&l.addEventListener("click",a=>{a.stopPropagation(),this.handleDeletePin(i.id)})}}),e&&this.startRename(e)}}startRename(e){this.editingPinId=e,this.renderPinList()}async saveRename(e,t){let i=this.pins.find(l=>l.id===e);if(!i)return;let o=t.trim()||i.defaultLabel,s=o.length>15?o.slice(0,15)+"\u2026":o;i.label=s,this.editingPinId=null;try{await x(e,{label:s}),console.log(`[Page Pins] Pin renamed to: ${s}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(e){this.editingPinId=null,this.renderPinList()}escapeHtml(e){let t=document.createElement("div");return t.textContent=e,t.innerHTML}navigateToPin(e){console.log(`[Page Pins] Navigating to pin: ${e.label}`);let t=I(e.containerSelector);if(e.type==="element"&&e.anchor){let i=S(e.anchor);if(i){B(i,t).then(()=>{b(i,2e3,e.anchor)});return}else console.warn("[Page Pins] Element anchor not found (invalidated)")}M(t,e.scrollY),this.showScrollMarker(e.scrollY,t)}showScrollMarker(e,t){let i=document.createElement("div");if(i.style.cssText=`
      position: absolute;
      left: 0;
      right: 0;
      top: ${e}px;
      height: 3px;
      background: linear-gradient(90deg, transparent, #007bff, transparent);
      z-index: 2147483646;
      pointer-events: none;
      animation: page-pins-marker-fade 2s ease-out forwards;
    `,!document.getElementById("page-pins-marker-style")){let r=document.createElement("style");r.id="page-pins-marker-style",r.textContent=`
        @keyframes page-pins-marker-fade {
          0% { opacity: 1; transform: scaleY(1); }
          70% { opacity: 1; }
          100% { opacity: 0; transform: scaleY(0); }
        }
      `,document.head.appendChild(r)}document.body.appendChild(i),setTimeout(()=>i.remove(),2e3)}async handleDeletePin(e){try{await A(e),this.pins=this.pins.filter(t=>t.id!==e),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${e}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let e=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");e&&t&&e.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let i=this.shadowRoot.getElementById("add-pin-btn");i&&i.addEventListener("click",()=>{this.handleAddPin()});let r=this.shadowRoot.getElementById("search-input");r&&r.addEventListener("keydown",o=>{o.key==="Enter"&&console.log("[Page Pins] Search triggered:",r.value)})}async handleAddPin(){try{let e=R();await k(e),this.pins.push(e),this.renderPinList(e.id),console.log(`[Page Pins] Pin created: ${e.label} at scrollY=${e.scrollY}`)}catch(e){console.error("[Page Pins] Failed to create pin:",e)}}createPagePin(){this.handleAddPin()}};var O=new P;O.mount();chrome.runtime.onMessage.addListener((n,e,t)=>{n.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),O.createPagePin())});console.log("[Page Pins] Content script loaded");})();
//# sourceMappingURL=content.js.map
