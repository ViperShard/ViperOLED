/*
 * ViperOLED — content script
 * Adds/removes the .viperoled class on <html> and injects a small
 * floating toggle so the user can disable per-tab without uninstalling.
 * State is stored in sessionStorage so it resets when the tab closes.
 */
(() => {
  'use strict';

  const CLS = 'viperoled';
  const KEY = 'viperoled-off';
  const BTN = 'viperoled-btn';

  function isOff() {
    try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; }
  }

  function setActive(on) {
    document.documentElement.classList.toggle(CLS, on);
    const btn = document.getElementById(BTN);
    if (btn) {
      btn.textContent = on ? '◉ OLED' : '○ OLED';
      btn.title = on ? 'ViperOLED on — click to disable for this tab' : 'ViperOLED off — click to enable';
    }
  }

  // Apply immediately (document_start) to prevent white flash before DOM loads.
  if (!isOff()) document.documentElement.classList.add(CLS);

  function addButton() {
    if (document.getElementById(BTN)) return;

    const btn = document.createElement('button');
    btn.id = BTN;
    const on = document.documentElement.classList.contains(CLS);
    btn.textContent = on ? '◉ OLED' : '○ OLED';
    btn.title = on ? 'ViperOLED on — click to disable for this tab' : 'ViperOLED off — click to enable';

    Object.assign(btn.style, {
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: '2147483647',
      padding: '3px 9px',
      background: '#111',
      color: '#ddd',
      border: '1px solid rgba(255,255,255,0.2)',
      borderRadius: '999px',
      font: '11px/1.6 system-ui, sans-serif',
      cursor: 'pointer',
      opacity: '0.6',
      transition: 'opacity 0.15s',
      pointerEvents: 'auto',
    });

    btn.addEventListener('mouseenter', () => { btn.style.opacity = '1'; });
    btn.addEventListener('mouseleave', () => { btn.style.opacity = '0.6'; });

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const nowOn = document.documentElement.classList.contains(CLS);
      try {
        if (nowOn) sessionStorage.setItem(KEY, '1');
        else sessionStorage.removeItem(KEY);
      } catch {}
      setActive(!nowOn);
    });

    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addButton, { once: true });
  } else {
    addButton();
  }
})();
