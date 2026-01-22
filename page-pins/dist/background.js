"use strict";(()=>{chrome.commands.onCommand.addListener(r=>{r==="create-pin"&&chrome.tabs.query({active:!0,currentWindow:!0},e=>{e[0]?.id&&chrome.tabs.sendMessage(e[0].id,{type:"CREATE_PAGE_PIN"})})});console.log("[Page Pins] Background service worker started");})();
//# sourceMappingURL=background.js.map
