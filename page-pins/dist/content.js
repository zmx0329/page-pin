"use strict";(()=>{var M=`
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
`;function v(){return`pin_${Date.now()}_${Math.random().toString(36).substr(2,9)}`}function f(n=window.location.href){let e=new URL(n);return e.hash="",e.href}function m(){let n=["[data-scroll-container]",".scroll-container",".main-content","main",'[role="main"]',".content-wrapper"];for(let r of n){let s=document.querySelector(r);if(s&&s.scrollHeight>s.clientHeight+10)return s}let e=null,t=0,o=r=>{let l=window.getComputedStyle(r).overflowY;if(l==="auto"||l==="scroll"||l==="overlay"){let a=r.scrollHeight-r.clientHeight;a>50&&a>t&&(t=a,e=r)}};if(o(document.body),document.body.childNodes.forEach(r=>{r instanceof Element&&o(r)}),e&&t>100)return e;if(document.documentElement.scrollHeight>window.innerHeight+10)return window;let i=document.querySelectorAll("*");for(let r of i){let s=window.getComputedStyle(r);if((s.overflowY==="auto"||s.overflowY==="scroll")&&r.scrollHeight>r.clientHeight+50)return r}return window}function D(n){if(n.id)return`#${n.id}`;let e=n.tagName.toLowerCase(),t=Array.from(n.classList).slice(0,2).join(".");if(t){let r=`${e}.${t}`;if(document.querySelectorAll(r).length===1)return r}let o=[],i=n;for(;i&&i!==document.body&&i!==document.documentElement;){let r=i.tagName.toLowerCase();if(i.id){r=`#${i.id}`,o.unshift(r);break}else{let s=i.parentElement;if(s){let l=Array.from(s.children).filter(a=>a.tagName.toLowerCase()===i.tagName.toLowerCase());if(l.length>1){let a=l.indexOf(i)+1;r+=`:nth-of-type(${a})`}}o.unshift(r),i=i.parentElement}}return o.join(" > ")}function h(n){if(n===window)return{scrollY:window.scrollY,scrollHeight:document.documentElement.scrollHeight,clientHeight:window.innerHeight};{let e=n;return{scrollY:e.scrollTop,scrollHeight:e.scrollHeight,clientHeight:e.clientHeight}}}function I(n,e){n===window?window.scrollTo({top:e,behavior:"smooth"}):n.scrollTo({top:e,behavior:"smooth"})}function R(n){return n&&document.querySelector(n)||window}function y(n){let e=n||m(),{scrollY:t,scrollHeight:o,clientHeight:i}=h(e),r=o-i;return r<=10?0:Math.round(t/r*100)}function A(){let n=m(),{scrollY:e}=h(n),t=y(n),o=`Page ${t}%`,i=null;return n!==window&&n instanceof Element&&(i=D(n)),{id:v(),label:o,defaultLabel:o,type:"page",anchor:null,scrollY:e,percent:t,createdAt:Date.now(),isInvalid:!1,containerSelector:i}}var T="page_pins_data";async function x(){let e=(await chrome.storage.local.get(T))[T];return e?e.version<1?{...e,version:1}:e:{version:1,pins:{}}}async function k(n){await chrome.storage.local.set({[T]:n})}async function $(){let n=f();return(await x()).pins[n]||[]}async function L(n){let e=f(),t=await x();t.pins[e]||(t.pins[e]=[]),t.pins[e].push(n),await k(t),console.log(`[Page Pins] Pin added: ${n.label} (${n.id})`)}async function b(n,e){let t=f(),o=await x(),i=o.pins[t];if(!i)return;let r=i.findIndex(s=>s.id===n);r!==-1&&(o.pins[t][r]={...i[r],...e},await k(o),console.log(`[Page Pins] Pin updated: ${n}`))}async function N(n){let e=f(),t=await x(),o=t.pins[e];o&&(t.pins[e]=o.filter(i=>i.id!==n),t.pins[e].length===0&&delete t.pins[e],await k(t),console.log(`[Page Pins] Pin deleted: ${n}`))}function B(n){return n.tagName==="IMG"?"":(n.textContent||"").replace(/\s+/g," ").trim()}function F(n,e=32){let t=n.commonAncestorContainer,o=t.textContent||"",i=n.toString();if(t.nodeType===Node.TEXT_NODE){let r=t.textContent||"",s=n.startOffset,l=n.endOffset,a=r.slice(Math.max(0,s-e),s).trim(),c=r.slice(l,l+e).trim();return{prefix:a,suffix:c}}return t instanceof Element?S(t,e):t.parentElement?S(t.parentElement,e):{prefix:"",suffix:""}}function S(n,e=32){let t=n.parentElement;if(!t)return{prefix:"",suffix:""};let o=t.textContent||"",i=n.textContent||"",r=o.indexOf(i);if(r===-1)return{prefix:"",suffix:""};let s=o.slice(Math.max(0,r-e),r).trim(),l=o.slice(r+i.length,r+i.length+e).trim();return{prefix:s,suffix:l}}function Q(n){let e=n.toString().replace(/\s+/g," ").trim();if(!e)return null;let{prefix:t,suffix:o}=F(n);return{exact:e.slice(0,200),prefix:t,suffix:o}}function q(n){let e=B(n);if(!e){if(n.tagName==="IMG"){let i=n,r=i.alt||"",s=i.src||"";return{exact:`[IMG:${r||s.split("/").pop()?.split("?")[0]||"image"}]`,prefix:"",suffix:""}}return null}let{prefix:t,suffix:o}=S(n);return{exact:e.slice(0,200),prefix:t,suffix:o}}function O(n,e){if(!n||!n.exact)return null;let t=e||document.body,o=document.createTreeWalker(t,NodeFilter.SHOW_TEXT,null),i;for(;i=o.nextNode();){let r=i.textContent||"";if(r.replace(/\s+/g," ").indexOf(n.exact)!==-1){let a=i.parentElement;if(a){let u=(a.textContent||"").replace(/\s+/g," ");if(n.prefix||n.suffix){let p=u.indexOf(n.exact);if(p===-1)continue;let G=u.slice(0,p),z=u.slice(p+n.exact.length);if(n.prefix&&!G.trim().endsWith(n.prefix.trim())||n.suffix&&!z.trim().startsWith(n.suffix.trim()))continue}let d=document.createRange(),g=r.indexOf(n.exact);if(g!==-1)return d.setStart(i,g),d.setEnd(i,g+n.exact.length),d}}}return null}function H(n,e){if(!n||!n.exact)return null;if(n.exact.startsWith("[IMG:")){let s=n.exact.slice(5,-1),a=(e||document).querySelectorAll("img");for(let c of a)if(c.alt===s||c.src.includes(s))return c;return null}let t=O(n,e);if(t)return t.commonAncestorContainer instanceof Element?t.commonAncestorContainer:t.commonAncestorContainer.parentElement;let o=e||document.body,i=document.createTreeWalker(o,NodeFilter.SHOW_TEXT,null),r;for(;r=i.nextNode();)if((r.textContent||"").includes(n.exact)){let l=r.parentElement;if(l){let a=l.textContent||"";if(n.prefix||n.suffix){let c=a.indexOf(n.exact);if(c===-1)continue;let u=a.slice(0,c),d=a.slice(c+n.exact.length);if(n.prefix&&!u.endsWith(n.prefix)||n.suffix&&!d.startsWith(n.suffix))continue}return l}}return null}function j(n,e,t){if(t&&t.exact&&!t.exact.startsWith("[IMG:")){let o=t.exact;return o.length<=15?o:o.slice(0,15)+"\u2026"}if(n){let o=B(n);if(o){let i=o.slice(0,15);return i.length<o.length?i+"\u2026":i}if(n.tagName==="IMG"){let i=n;if(i.alt){let r=i.alt.slice(0,10);return"\u56FE\u7247\uFF1A"+(r.length<i.alt.length?r+"\u2026":r)}return"\u56FE\u7247"}}return`Page ${e}%`}function Y(n){if(n.id)return`#${n.id}`;let e=[],t=n;for(;t&&t!==document.body;){let o=t.tagName.toLowerCase();if(t.id){o=`#${t.id}`,e.unshift(o);break}let i=t.parentElement;if(i){let r=Array.from(i.children).filter(s=>s.tagName===t.tagName);if(r.length>1){let s=r.indexOf(t)+1;o+=`:nth-of-type(${s})`}}e.unshift(o),t=i}return e.length>0?e.join(" > "):null}function C(n){let e=m(),{scrollY:t}=h(e),o=y(e),i=window.getSelection(),r=null;if(i&&!i.isCollapsed){let u=i.getRangeAt(0);r=Q(u),i.removeAllRanges()}r||(r=q(n));let s=j(n,o,r||void 0),l=null;e!==window&&e instanceof Element&&(l=Y(e));let a=n;if(i&&!i.isCollapsed){let d=i.getRangeAt(0).commonAncestorContainer;a=d instanceof Element?d:d.parentElement||n}let c=Y(a);return{id:v(),label:s,defaultLabel:s,type:"element",anchor:r,scrollY:t,percent:o,createdAt:Date.now(),isInvalid:!1,containerSelector:l,textElementSelector:c}}function E(n,e=2e3,t,o=0,i){if(t&&!t.exact.startsWith("[IMG:")){let a=O(t,i);if(a){n.offsetHeight;let c=a.getClientRects();if(c.length===0&&o<5){setTimeout(()=>E(n,e,t,o+1,i),100);return}let u=[];for(let d=0;d<c.length;d++){let g=c[d];if(g.width===0||g.height===0)continue;let p=document.createElement("div");p.style.position="fixed",p.style.left=`${g.left}px`,p.style.top=`${g.top}px`,p.style.width=`${g.width}px`,p.style.height=`${g.height}px`,p.style.backgroundColor="rgba(255, 235, 59, 0.4)",p.style.pointerEvents="none",p.style.zIndex="2147483647",p.style.transition="opacity 0.3s ease",document.body.appendChild(p),u.push(p)}if(u.length>0){setTimeout(()=>{u.forEach(d=>d.style.opacity="0"),setTimeout(()=>{u.forEach(d=>d.remove())},300)},e);return}}}let r=n.style.outline,s=n.style.backgroundColor,l=n.style.transition;n.style.transition="background-color 0.3s ease, outline 0.3s ease",n.style.outline="2px solid #007bff",n.style.backgroundColor="rgba(0, 123, 255, 0.1)",setTimeout(()=>{n.style.backgroundColor="rgba(0, 123, 255, 0)",n.style.outline="transparent",setTimeout(()=>{n.style.outline=r,n.style.backgroundColor=s,n.style.transition=l},300)},e)}function W(n,e){let t=n.getBoundingClientRect();if(e===window){let o=window.scrollY+t.top-100;window.scrollTo({top:o,behavior:"smooth"})}else{let o=e,i=o.getBoundingClientRect(),r=o.scrollTop+t.top-i.top-100;o.scrollTo({top:r,behavior:"smooth"})}return new Promise(o=>setTimeout(o,600))}function U(){return`
    <style>${M}</style>
    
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
  `}var P=class{constructor(){this.isCollapsed=!1;this.pins=[];this.isSelecting=!1;this.rebindPinId=null;this.editingPinId=null;this.lastHighlightedElement=null;this.hostElement=document.createElement("div"),this.hostElement.id="page-pins-root",this.shadowRoot=this.hostElement.attachShadow({mode:"closed"}),this.shadowRoot.innerHTML=U(),this.setupEventListeners(),this.setupGlobalListeners()}setupGlobalListeners(){document.addEventListener("click",e=>this.handleGlobalClick(e),!0),document.addEventListener("mouseover",e=>{this.isSelecting&&!this.hostElement.contains(e.target)&&this.handleSelectionHover(e.target)},!0),document.addEventListener("mousedown",e=>{(this.isSelecting||e.altKey)&&this.hostElement.contains(e.target)},!0)}handleSelectionHover(e){this.lastHighlightedElement&&this.lastHighlightedElement!==e&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null),e instanceof HTMLElement&&(e.style.outline="2px dashed #007bff",this.lastHighlightedElement=e)}handleGlobalClick(e){if(!this.hostElement.contains(e.target)){if(e.altKey&&!this.isSelecting){e.preventDefault(),e.stopPropagation(),this.handleElementSelection(e.target);return}this.isSelecting&&(e.preventDefault(),e.stopPropagation(),this.handleElementSelection(e.target),this.isSelecting=!1,this.rebindPinId=null,this.lastHighlightedElement&&(this.lastHighlightedElement.style.outline="",this.lastHighlightedElement=null))}}async handleElementSelection(e){try{if(E(e),this.rebindPinId){let t=this.pins.find(o=>o.id===this.rebindPinId);if(t){let o=C(e);t.anchor=o.anchor,t.scrollY=o.scrollY,t.percent=o.percent,t.containerSelector=o.containerSelector,t.isInvalid=!1,await b(t.id,{anchor:t.anchor,scrollY:t.scrollY,percent:t.percent,containerSelector:t.containerSelector,isInvalid:!1}),this.renderPinList(),console.log(`[Page Pins] Pin rebound: ${t.label}`)}}else{let t=C(e);await L(t),this.pins.push(t),this.renderPinList(t.id),console.log(`[Page Pins] Element Pin created: ${t.label}`)}}catch(t){console.error("[Page Pins] Failed to process element selection:",t)}}startRebind(e){this.isSelecting=!0,this.rebindPinId=e,console.log(`[Page Pins] Started rebinding for pin: ${e}. Please click on an element.`)}mount(){let e=async()=>{document.body?(document.body.prepend(this.hostElement),console.log("[Page Pins] Top bar mounted successfully"),await this.loadPins()):console.error("[Page Pins] document.body not available")};document.readyState==="loading"?(document.addEventListener("DOMContentLoaded",e),console.log("[Page Pins] Waiting for DOMContentLoaded...")):e()}unmount(){this.hostElement.remove(),console.log("[Page Pins] Top bar unmounted")}async loadPins(){try{this.pins=await $();let e=!1;for(let t of this.pins)if(t.type==="element"&&t.anchor){let o=!!H(t.anchor);t.isInvalid!==!o&&(t.isInvalid=!o,e=!0,await b(t.id,{isInvalid:!o}))}this.renderPinList(),console.log(`[Page Pins] Loaded ${this.pins.length} pins for current URL`)}catch(e){console.error("[Page Pins] Failed to load pins:",e)}}renderPinList(e){let t=this.shadowRoot.getElementById("pin-list");if(t){if(this.pins.length===0){t.innerHTML='<span class="empty-hint">\u6682\u65E0 Pin\uFF0C\u70B9\u51FB Pin \u6DFB\u52A0</span>';return}t.innerHTML=this.pins.map(o=>{if(this.editingPinId===o.id)return`
                    <div class="pin-item editing" data-pin-id="${o.id}">
                        <input type="text" class="pin-input" value="${this.escapeHtml(o.label)}" data-pin-id="${o.id}" />
                    </div>
                `;let r=o.isInvalid?"invalid":"",s=o.isInvalid?`<button class="pin-rebind" data-pin-id="${o.id}" title="\u91CD\u65B0\u7ED1\u5B9A">\u21BB</button>`:"";return`
                <div class="pin-item ${r}" data-pin-id="${o.id}">
                    <span class="pin-label">${this.escapeHtml(o.label)}</span>
                    ${s}
                    <button class="pin-delete" data-pin-id="${o.id}" title="\u5220\u9664">\xD7</button>
                </div>
            `}).join(""),this.pins.forEach(o=>{let i=t.querySelector(`[data-pin-id="${o.id}"]`);if(!i)return;if(this.editingPinId===o.id){let s=i.querySelector(".pin-input");s&&(s.focus(),s.select(),s.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),this.saveRename(o.id,s.value)):l.key==="Escape"&&(l.preventDefault(),this.cancelRename(o))}),s.addEventListener("blur",()=>{setTimeout(()=>{this.editingPinId===o.id&&this.saveRename(o.id,s.value)},100)}),s.addEventListener("click",l=>l.stopPropagation()))}else{i.addEventListener("click",a=>{let c=a.target;if(c.classList.contains("pin-rebind")){a.stopPropagation(),this.startRebind(o.id);return}!c.classList.contains("pin-delete")&&!c.classList.contains("pin-rebind")&&!this.editingPinId&&this.navigateToPin(o)});let s=i.querySelector(".pin-label");s&&s.addEventListener("dblclick",a=>{a.stopPropagation(),this.startRename(o.id)});let l=i.querySelector(".pin-delete");l&&l.addEventListener("click",a=>{a.stopPropagation(),this.handleDeletePin(o.id)})}}),e&&this.startRename(e)}}startRename(e){this.editingPinId=e,this.renderPinList()}async saveRename(e,t){let o=this.pins.find(l=>l.id===e);if(!o)return;let r=t.trim()||o.defaultLabel,s=r.length>15?r.slice(0,15)+"\u2026":r;o.label=s,this.editingPinId=null;try{await b(e,{label:s}),console.log(`[Page Pins] Pin renamed to: ${s}`)}catch(l){console.error("[Page Pins] Failed to save rename:",l)}this.renderPinList()}cancelRename(e){this.editingPinId=null,this.renderPinList()}escapeHtml(e){let t=document.createElement("div");return t.textContent=e,t.innerHTML}navigateToPin(e){console.log(`[Page Pins] Navigating to pin: ${e.label}`);let t=R(e.containerSelector);if(e.type==="element"&&e.anchor){let o;if(e.textElementSelector){let r=document.querySelector(e.textElementSelector);r&&(o=r)}!o&&t instanceof Element&&t!==document.body&&(o=t);let i=H(e.anchor,o);if(i){W(i,t).then(()=>{E(i,2e3,e.anchor,0,o)});return}else console.warn("[Page Pins] Element anchor not found (invalidated)")}I(t,e.scrollY),this.showScrollMarker(e.scrollY,t)}showScrollMarker(e,t){let o=document.createElement("div");if(o.style.cssText=`
      position: absolute;
      left: 0;
      right: 0;
      top: ${e}px;
      height: 3px;
      background: linear-gradient(90deg, transparent, #007bff, transparent);
      z-index: 2147483646;
      pointer-events: none;
      animation: page-pins-marker-fade 2s ease-out forwards;
    `,!document.getElementById("page-pins-marker-style")){let i=document.createElement("style");i.id="page-pins-marker-style",i.textContent=`
        @keyframes page-pins-marker-fade {
          0% { opacity: 1; transform: scaleY(1); }
          70% { opacity: 1; }
          100% { opacity: 0; transform: scaleY(0); }
        }
      `,document.head.appendChild(i)}document.body.appendChild(o),setTimeout(()=>o.remove(),2e3)}async handleDeletePin(e){try{await N(e),this.pins=this.pins.filter(t=>t.id!==e),this.renderPinList(),console.log(`[Page Pins] Pin deleted: ${e}`)}catch(t){console.error("[Page Pins] Failed to delete pin:",t)}}setupEventListeners(){let e=this.shadowRoot.getElementById("toggle-btn"),t=this.shadowRoot.getElementById("topbar");e&&t&&e.addEventListener("click",()=>{this.isCollapsed=!this.isCollapsed,t.classList.toggle("collapsed",this.isCollapsed),console.log(`[Page Pins] Top bar ${this.isCollapsed?"collapsed":"expanded"}`)});let o=this.shadowRoot.getElementById("add-pin-btn");o&&o.addEventListener("click",()=>{this.handleAddPin()});let i=this.shadowRoot.getElementById("search-input");i&&i.addEventListener("keydown",r=>{r.key==="Enter"&&console.log("[Page Pins] Search triggered:",i.value)})}async handleAddPin(){try{let e=A();await L(e),this.pins.push(e),this.renderPinList(e.id),console.log(`[Page Pins] Pin created: ${e.label} at scrollY=${e.scrollY}`)}catch(e){console.error("[Page Pins] Failed to create pin:",e)}}createPagePin(){this.handleAddPin()}};var _=new P;_.mount();chrome.runtime.onMessage.addListener((n,e,t)=>{n.type==="CREATE_PAGE_PIN"&&(console.log("[Page Pins] Received CREATE_PAGE_PIN command from keyboard shortcut"),_.createPagePin())});console.log("[Page Pins] Content script loaded");})();
//# sourceMappingURL=content.js.map
