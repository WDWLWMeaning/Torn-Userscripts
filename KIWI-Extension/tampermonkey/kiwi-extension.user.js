// ==UserScript==
// @name         KIWI-Extension
// @namespace    https://git.er-ic.ca/Kevin/torn-userscripts
// @version      0.3.0
// @description  Experimental right-side Torn sidebar with a temporary test button.
// @match        https://www.torn.com/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// ==/UserScript==

(() => {
  'use strict';

  const SIDEBAR_ID = 'kiwi-extension-sidebar';
  const SETTINGS_ID = 'kiwi-extension-settings';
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
    #${SETTINGS_ID} {
      position: fixed; z-index: 100000; inset: 0; display: grid; place-items: center;
      background: #0009; font: 14px Arial,sans-serif; color: #ddd;
    }
    #${SETTINGS_ID} .kiwi-panel {
      width: min(420px, calc(100vw - 32px)); padding: 18px; box-sizing: border-box;
      background: #333; border: 1px solid #555; border-radius: 6px;
      box-shadow: 0 4px 18px #000a;
    }
    #${SETTINGS_ID} h2 { margin: 0 0 16px; font-size: 18px; }
    #${SETTINGS_ID} label { display: block; margin-bottom: 6px; }
    #${SETTINGS_ID} input { width: 100%; box-sizing: border-box; padding: 8px;
      background: #222; color: #ddd; border: 1px solid #555; border-radius: 4px; }
    #${SETTINGS_ID} .kiwi-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:16px; }
    #${SETTINGS_ID} button { padding: 7px 12px; color:#ddd; background:#444;
      border:1px solid #555; border-radius:4px; cursor:pointer; }
  `);

  const sidebar = document.createElement('aside');
  sidebar.id = SIDEBAR_ID;
  sidebar.setAttribute('aria-label', 'KIWI-Extension sidebar');
  const testButton = document.createElement('button');
  testButton.type = 'button';
  testButton.textContent = 'Test';
  testButton.title = 'Temporary test button';
  testButton.addEventListener('click', () => window.alert('KIWI-Extension test button works!'));
  const settingsButton = document.createElement('button');
  settingsButton.type = 'button';
  settingsButton.textContent = '⚙';
  settingsButton.title = 'Settings';
  settingsButton.setAttribute('aria-label', 'Open settings');
  settingsButton.addEventListener('click', openSettings);
  sidebar.append(testButton, settingsButton);

  function openSettings() {
    if (document.getElementById(SETTINGS_ID)) return;
    const overlay = document.createElement('div');
    overlay.id = SETTINGS_ID;
    overlay.innerHTML = `<section class="kiwi-panel" role="dialog" aria-modal="true" aria-labelledby="kiwi-settings-title">
      <h2 id="kiwi-settings-title">KIWI-Extension Settings</h2>
      <label for="kiwi-api-url">API_URL</label>
      <input id="kiwi-api-url" type="text" placeholder="https://example.com/api" autocomplete="off">
      <label class="kiwi-toggle"><input id="kiwi-show-oc" type="checkbox"> Show OC Percentage</label>
      <div class="kiwi-actions"><button type="button" data-action="cancel">Cancel</button><button type="button" data-action="save">Save</button></div>
    </section>`;
    const input = overlay.querySelector('#kiwi-api-url');
    input.value = GM_getValue('apiUrl', '');
    overlay.querySelector('#kiwi-show-oc').checked = GM_getValue('showOcPercentage', false);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-action="cancel"]')) overlay.remove();
      if (event.target.closest('[data-action="save"]')) {
        GM_setValue('apiUrl', input.value.trim());
        GM_setValue('showOcPercentage', overlay.querySelector('#kiwi-show-oc').checked);
        overlay.remove();
      }
    });
    document.addEventListener('keydown', function onEscape(event) {
      if (event.key === 'Escape' && document.getElementById(SETTINGS_ID) === overlay) {
        overlay.remove();
        document.removeEventListener('keydown', onEscape);
      }
    });
    document.body.append(overlay);
    input.focus();
  }
  document.body.append(sidebar);
})();
