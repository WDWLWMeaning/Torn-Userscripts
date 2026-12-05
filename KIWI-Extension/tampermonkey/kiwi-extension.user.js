// ==UserScript==
// @name         KIWI-Extension
// @namespace    https://git.er-ic.ca/Kevin/torn-userscripts
// @version      0.4.5
// @description  Experimental right-side Torn sidebar with a temporary test button.
// @match        https://www.torn.com/*
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @connect      *
// ==/UserScript==

(() => {
  'use strict';

  const SIDEBAR_ID = 'kiwi-extension-sidebar';
  const SETTINGS_ID = 'kiwi-extension-settings';
  const OC_CELL_CLASS = 'kiwi-oc-activity';
  const OC_ROW_CLASS = 'kiwi-oc-row';
  const DEFAULT_DAYS = 30;
  if (document.getElementById(SIDEBAR_ID)) return;

  GM_addStyle(`
    #${SIDEBAR_ID} {
      position: fixed; z-index: 99999; top: 50%; right: 0;
      transform: translateY(-50%); width: 56px; padding: 8px 6px;
      background: #000; border: 1px solid #fff; border-right: 0;
      border-radius: 6px 0 0 6px; box-shadow: 0 2px 10px #0008;
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      font: 12px Arial, sans-serif; color: #fff;
    }
    #${SIDEBAR_ID} button {
      width: 42px; min-height: 38px; border: 1px solid #fff; border-radius: 4px;
      color: #fff; background: #000;
      cursor: pointer; font: bold 11px Arial,sans-serif;
    }
    #${SIDEBAR_ID} button:hover { background: #fff; color: #000; }
    #${SETTINGS_ID} {
      position: fixed; z-index: 100000; inset: 0; display: grid; place-items: center;
      background: #000; font: 14px Arial,sans-serif; color: #fff;
    }
    #${SETTINGS_ID} .kiwi-panel {
      width: min(420px, calc(100vw - 32px)); padding: 18px; box-sizing: border-box;
      background: #000; border: 1px solid #fff; border-radius: 6px;
      box-shadow: 0 4px 18px #000a;
    }
    #${SETTINGS_ID} h2 { margin: 0 0 16px; font-size: 18px; }
    #${SETTINGS_ID} label { display: block; margin-bottom: 6px; }
    #${SETTINGS_ID} .kiwi-toggle { display:flex; align-items:center; gap:8px; margin-top:14px; }
    #${SETTINGS_ID} .kiwi-toggle input { width:auto; }
    .${OC_CELL_CLASS} { color:#fff; font:12px Arial,sans-serif; margin:4px 0 4px 12px; }
    li.table-row.${OC_CELL_CLASS} { display:block !important; width:auto !important; min-height:0 !important; padding:4px 8px 4px 12px !important; box-sizing:border-box; }
    .tt-last-action + .${OC_CELL_CLASS} { margin-top:4px; }
    .${OC_ROW_CLASS} { display:contents !important; }
    .${OC_ROW_CLASS} > li.${OC_CELL_CLASS} { display:block; width:100%; box-sizing:border-box; color:#fff; font:12px Arial,sans-serif; margin:4px 0; padding:4px 8px 4px 12px; }
    .${OC_CELL_CLASS} .kiwi-oc-track { height:6px; background:#000; border:1px solid #fff; margin-top:3px; }
    .${OC_CELL_CLASS} .kiwi-oc-fill { height:100%; background:#fff; }
    #${SETTINGS_ID} input { width: 100%; box-sizing: border-box; padding: 8px;
      background: #000; color: #fff; border: 1px solid #fff; border-radius: 4px; }
    #${SETTINGS_ID} .kiwi-actions { display:flex; justify-content:flex-end; gap:8px; margin-top:16px; }
    #${SETTINGS_ID} button { padding: 7px 12px; color:#fff; background:#000;
      border:1px solid #fff; border-radius:4px; cursor:pointer; }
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
      <input id="kiwi-api-url" type="url" placeholder="https://your-site.example" autocomplete="off">
      <label for="kiwi-api-token">API token (readiness:read or oc:read)</label>
      <input id="kiwi-api-token" type="password" autocomplete="off">
      <label class="kiwi-toggle"><input id="kiwi-show-oc" type="checkbox"> Show OC Percentage</label>
      <label for="kiwi-oc-days">Activity period (days)</label>
      <input id="kiwi-oc-days" type="number" min="1" max="3650" step="1">
      <div class="kiwi-actions"><button type="button" data-action="cancel">Cancel</button><button type="button" data-action="save">Save</button></div>
    </section>`;
    const input = overlay.querySelector('#kiwi-api-url');
    input.value = GM_getValue('apiUrl', '');
    overlay.querySelector('#kiwi-show-oc').checked = GM_getValue('showOcPercentage', false);
    overlay.querySelector('#kiwi-api-token').value = GM_getValue('apiToken', '');
    overlay.querySelector('#kiwi-oc-days').value = GM_getValue('ocDays', DEFAULT_DAYS);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target.closest('[data-action="cancel"]')) overlay.remove();
      if (event.target.closest('[data-action="save"]')) {
        GM_setValue('apiUrl', input.value.trim().replace(/\/+$/, ''));
        GM_setValue('showOcPercentage', overlay.querySelector('#kiwi-show-oc').checked);
        GM_setValue('apiToken', overlay.querySelector('#kiwi-api-token').value.trim());
        GM_setValue('ocDays', Math.max(1, Math.min(3650, Number(overlay.querySelector('#kiwi-oc-days').value) || DEFAULT_DAYS)));
        overlay.remove();
        refreshOcActivity();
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
  if (GM_getValue('showOcPercentage', false)) refreshOcActivity();

  function refreshOcActivity() {
    if (!GM_getValue('showOcPercentage', false)) { document.querySelectorAll(`.${OC_ROW_CLASS}`).forEach((el) => el.remove()); return; }
    const base = GM_getValue('apiUrl', '').trim().replace(/\/+$/, '');
    const token = GM_getValue('apiToken', '').trim();
    if (!base || !token || !location.pathname.includes('factions.php')) return;
    const days = Math.max(1, Math.min(3650, Number(GM_getValue('ocDays', DEFAULT_DAYS)) || DEFAULT_DAYS));
    GM_xmlhttpRequest({ method: 'GET', url: `${base}/api/v1/oc/activity?days=${days}`, headers: { Authorization: `Bearer ${token}` }, responseType: 'json',
      onload(response) {
        const data = response.response;
        if (response.status < 200 || response.status >= 300 || !data || !Array.isArray(data.rows)) return;
        const byId = new Map(data.rows.map((entry) => [String(entry.player_id), entry]));
        const table = document.querySelector('.f-war-list.members-list .table-body');
        if (!table) return;
        table.querySelectorAll('li.table-row').forEach((row) => {
          const href = row.querySelector('a[href*="profiles.php?XID="]')?.getAttribute('href') || '';
          const match = href.match(/[?&]XID=(\d+)/);
          const activity = match && byId.get(match[1]);
          if (!activity) return;
          let group = row.parentElement.querySelector(`:scope > .${OC_ROW_CLASS}[data-player-id="${match[1]}"]`);
          if (!group) { group = document.createElement('li'); group.className = OC_ROW_CLASS; group.dataset.playerId = match[1]; }
          let cell = group.querySelector(`.${OC_CELL_CLASS}`);
          if (!cell) { cell = document.createElement('div'); cell.className = OC_CELL_CLASS; }
          const pct = Math.max(0, Math.min(100, Number(activity.pct) * 100 || 0));
          cell.title = `Time in OCs: ${Math.round(Number(activity.inOcS) || 0)} seconds of ${Math.round(Number(activity.periodS) || 0)} tracked seconds`;
          cell.replaceChildren(document.createTextNode(`OC activity · ${pct.toFixed(1)}% (${Number(activity.crimes) || 0} crimes / ${days}d)`));
          cell.replaceChildren(document.createTextNode(`OC activity · ${pct.toFixed(1)}% (${Number(activity.crimes) || 0} crimes / ${days}d`));
          const track = document.createElement('div'); track.className = 'kiwi-oc-track';
          const fill = document.createElement('div'); fill.className = 'kiwi-oc-fill'; fill.style.width = `${pct}%`;
          track.append(fill); cell.append(track);
          group.replaceChildren(cell);
          row.insertAdjacentElement('afterend', group);
        });
      },
      onerror() { console.warn('KIWI: OC activity request failed'); }
    });
  }
})();
