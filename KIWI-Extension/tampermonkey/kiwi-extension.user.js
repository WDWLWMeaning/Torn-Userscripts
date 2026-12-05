// ==UserScript==
// @name         KIWI-Extension
// @namespace    https://git.er-ic.ca/Kevin/torn-userscripts
// @version      0.1.0
// @description  Experimental right-side Torn sidebar with a temporary test button.
// @match        https://www.torn.com/*
// @grant        GM_addStyle
// ==/UserScript==

(() => {
  'use strict';

  const SIDEBAR_ID = 'kiwi-extension-sidebar';
  if (document.getElementById(SIDEBAR_ID)) return;

  GM_addStyle(`
    #${SIDEBAR_ID} {
      position: fixed; z-index: 99999; top: 50%; right: 0;
      transform: translateY(-50%); width: 56px; padding: 8px 6px;
      background: #333; border: 1px solid #555; border-right: 0;
      border-radius: 6px 0 0 6px; box-shadow: 0 2px 10px #0008;
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      font: 12px Arial, sans-serif; color: #ddd;
    }
    #${SIDEBAR_ID} button {
      width: 42px; min-height: 38px; border: 1px solid #555; border-radius: 4px;
      color: #ddd; background: linear-gradient(180deg,#777 0%,#444 100%);
      cursor: pointer; font: bold 11px Arial,sans-serif;
    }
    #${SIDEBAR_ID} button:hover { background: #555; }
  `);

  const sidebar = document.createElement('aside');
  sidebar.id = SIDEBAR_ID;
  sidebar.setAttribute('aria-label', 'KIWI-Extension sidebar');
  const testButton = document.createElement('button');
  testButton.type = 'button';
  testButton.textContent = 'Test';
  testButton.title = 'Temporary test button';
  testButton.addEventListener('click', () => window.alert('KIWI-Extension test button works!'));
  sidebar.append(testButton);
  document.body.append(sidebar);
})();
