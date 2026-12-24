// ─── Config & State ───────────────────────────────────────────────────────────

const isMac = (navigator.userAgentData && navigator.userAgentData.platform === 'macOS')
    || /Mac|iPhone|iPod|iPad/.test(navigator.userAgent);

const MOD_EVENT_KEY = { meta: 'Meta', alt: 'Alt', ctrl: 'Control', shift: 'Shift' };
/** Mac：带符号；Windows/Linux：仅文字（无 ⌘⌥ 等） */
const MOD_LABELS = isMac
    ? {
        meta: '⌘ Command',
        alt: '⌥ Option',
        ctrl: '⌃ Control',
        shift: '⇧ Shift',
    }
    : {
        ctrl: 'Ctrl',
        alt: 'Alt',
        shift: 'Shift',
    };

function modifierKeysForPlatform() {
    return isMac ? ['meta', 'alt', 'ctrl', 'shift'] : ['ctrl', 'alt', 'shift'];
}

function defaultModifierKeyForPlatform() {
    return isMac ? 'meta' : 'ctrl';
}

function normalizeStoredModifierKey(stored) {
    const allowed = new Set(modifierKeysForPlatform());
    if (stored && allowed.has(stored)) return stored;
    return defaultModifierKeyForPlatform();
}

/** 与标签面板共用：浮动统计等未打开面板时也能使用 --ys-text-* / --ys-accent */
function ensureYsThemeStylesInjected() {
    if (document.getElementById('ys-theme-vars')) return;
    const style = document.createElement('style');
    style.id = 'ys-theme-vars';
    const darkVars = `
          --ys-overlay-bg: rgba(0, 0, 0, 0.32);
          --ys-card-bg: rgba(22, 24, 30, 0.48);
          --ys-card-border: rgba(255, 255, 255, 0.14);
          --ys-card-shadow: inset 1.5px 1.5px 1px -1px rgba(255, 255, 255, 0.32), inset -1.5px -1.5px 1px -1px rgba(255, 255, 255, 0.16), inset 0 0 0 0.5px rgba(255, 255, 255, 0.14), 0 0 0 0.5px rgba(0, 0, 0, 0.55), 0 28px 68px rgba(0, 0, 0, 0.54);
          --ys-card-inner-light: radial-gradient(105% 75% at 10% 4%, rgba(255, 255, 255, 0.11) 0%, rgba(255, 255, 255, 0) 56%), inset 1px 1px 12px rgba(255, 255, 255, 0.06);
          --ys-glass-filter: blur(12px) saturate(170%) brightness(0.88);
          --ys-solid-fallback: rgba(24, 26, 32, 0.97);
          --ys-divider: rgba(255, 255, 255, 0.09);
          --ys-text-title: #F4F7FB;
          --ys-text-primary: #EEF2F7;
          --ys-text-secondary: #A6B0C2;
          --ys-text-muted: #8893A7;
          --ys-search-bg: rgba(255, 255, 255, 0.06);
          --ys-search-border: rgba(255, 255, 255, 0.12);
          --ys-search-icon: #8893A7;
          --ys-search-shadow: none;
          --ys-search-focus-bg: rgba(255, 255, 255, 0.10);
          --ys-search-focus-border: #60A5FA;
          --ys-search-focus-shadow: 0 0 0 2px rgba(96, 165, 250, 0.25);
          --ys-accent: #60A5FA;
          --ys-ico-search: #9AA6B8;
          --ys-ico-search-soft: #D7DBE3;
          --ys-ico-sparkles: #8B6CFF;
          --ys-ico-sparkles-soft: #D1C4FF;
          --ys-ico-undo-2: #F07A58;
          --ys-ico-undo-2-soft: #F9CABC;
          --ys-ico-settings: #7F97B5;
          --ys-ico-settings-soft: #CCD5E1;
          --ys-ico-x: #B4BECB;
          --ys-ico-x-soft: #E1E5EA;
          --ys-ico-pin: #F06B88;
          --ys-ico-pin-soft: #F9C4CF;
          --ys-ico-puzzle: #2BB8A8;
          --ys-ico-puzzle-soft: #AAE3DC;
          --ys-ico-globe: #5B9AE8;
          --ys-ico-globe-soft: #BDD7F6;
          --ys-ico-moon: #8A78F5;
          --ys-ico-moon-soft: #D0C9FB;
          --ys-ico-keyboard: #A3ACB8;
          --ys-ico-keyboard-soft: #DADEE3;
          --ys-ico-sliders: #2AB8D0;
          --ys-ico-sliders-soft: #AAE3EC;
          --ys-ico-key-round: #E6B03A;
          --ys-ico-key-round-soft: #F5DFB0;
          --ys-ico-book-open: #45C888;
          --ys-ico-book-open-soft: #B5E9CF;
          --ys-ico-thumbs-up: #F0BE3C;
          --ys-ico-thumbs-up-soft: #F9E5B1;
          --ys-ico-eye: #60A5FA;
          --ys-ico-eye-soft: #BFD9FC;
          --ys-ico-eye-off: #9AA6B8;
          --ys-ico-eye-off-soft: #D7DBE3;
          --ys-ico-mouse-pointer-click: #60A5FA;
          --ys-ico-mouse-pointer-click-soft: #BFD9FC;
          --ys-ico-folders: #E6B03A;
          --ys-ico-folders-soft: #F5DFB0;
          --ys-ico-file: #9AA6B8;
          --ys-ico-file-soft: #D7DBE3;
          --ys-ico-download: #45C888;
          --ys-ico-download-soft: #B5E9CF;
          --ys-ico-wrench: #9AA6B8;
          --ys-ico-wrench-soft: #D7DBE3;
          --ys-ico-circle-check: #45C888;
          --ys-ico-circle-check-soft: #B5E9CF;
          --ys-ico-triangle-alert: #F0BE3C;
          --ys-ico-triangle-alert-soft: #F9E5B1;
          --ys-ico-circle-help: #8B6CFF;
          --ys-ico-circle-help-soft: #D1C4FF;
          --ys-ico-wand: #8B6CFF;
          --ys-ico-wand-soft: #D1C4FF;
          --ys-ico-rocket: #F07A58;
          --ys-ico-rocket-soft: #F9CABC;
          --ys-ico-hourglass: #E6B03A;
          --ys-ico-hourglass-soft: #F5DFB0;
          --ys-ico-zap: #F0BE3C;
          --ys-ico-zap-soft: #F9E5B1;
          --ys-ico-radar: #2AB8D0;
          --ys-ico-radar-soft: #AAE3EC;
          --ys-ico-circle-arrow-left: #CBD5E1;
          --ys-ico-circle-arrow-left-soft: rgba(255, 255, 255, 0.14);
          --ys-ico-paintbrush: var(--ys-accent);
          --ys-ico-paintbrush-soft: var(--ys-accent-text);
          --ys-accent-text: #93C5FD;
          --ys-accent-bg: rgba(96, 165, 250, 0.18);
          --ys-accent-hover: rgba(96, 165, 250, 0.26);
          --ys-accent-glow: rgba(96, 165, 250, 0.35);
          --ys-row-hover: rgba(255, 255, 255, 0.09);
          --ys-row-selected: rgba(255, 255, 255, 0.17);
          --ys-row-selected-stroke: inset 0 0 0 0.5px rgba(255, 255, 255, 0.28);
          --ys-close-bg: rgba(255, 255, 255, 0.14);
          --ys-close-text: #E2E8F0;
          --ys-btn-bg: rgba(255, 255, 255, 0.08);
          --ys-btn-hover: rgba(255, 255, 255, 0.15);
          --ys-btn-border: rgba(255, 255, 255, 0.13);
          --ys-btn-text: #E2E8F0;
          --ys-footer-bg: transparent;
          --ys-settings-bg: rgba(24, 26, 34, 0.58);
          --ys-settings-filter: blur(18px) saturate(170%) brightness(0.90);
          --ys-settings-border: rgba(255, 255, 255, 0.14);
          --ys-settings-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          --ys-settings-item-hover: rgba(255, 255, 255, 0.14);
          --ys-ai-bg: rgba(96, 165, 250, 0.16);
          --ys-ai-hover: rgba(96, 165, 250, 0.24);
          --ys-ai-border: rgba(96, 165, 250, 0.32);
          --ys-ai-text: #93C5FD;
          --ys-ai-hover-deep-bg: rgba(96, 165, 250, 0.30);
          --ys-ai-hover-deep-border: rgba(96, 165, 250, 0.46);
        `;
    style.textContent = `
        :root {
          --ys-overlay-bg: rgba(15, 23, 42, 0.14);
          --ys-card-bg: rgba(255, 255, 255, 0.34);
          --ys-card-border: rgba(255, 255, 255, 0.72);
          --ys-card-shadow: inset 1.5px 1.5px 1px -1px rgba(255, 255, 255, 0.95), inset -1.5px -1.5px 1px -1px rgba(255, 255, 255, 0.55), inset 0 0 0 0.5px rgba(255, 255, 255, 0.38), 0 0 0 0.5px rgba(15, 23, 42, 0.08), 0 24px 60px rgba(15, 23, 42, 0.16);
          --ys-card-inner-light: radial-gradient(105% 75% at 10% 4%, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 56%), inset 1px 1px 12px rgba(255, 255, 255, 0.24);
          --ys-glass-filter: blur(12px) saturate(190%) brightness(1.04);
          --ys-solid-fallback: rgba(250, 251, 253, 0.97);
          --ys-divider: rgba(15, 23, 42, 0.08);
          --ys-text-title: #111827;
          --ys-text-primary: #18202F;
          --ys-text-secondary: #4B5565;
          --ys-text-muted: #667085;
          --ys-search-bg: rgba(255, 255, 255, 0.55);
          --ys-search-border: rgba(15, 23, 42, 0.08);
          --ys-search-icon: #667085;
          --ys-search-shadow: none;
          --ys-search-focus-bg: rgba(255, 255, 255, 0.82);
          --ys-search-focus-border: rgba(37, 99, 235, 0.55);
          --ys-search-focus-shadow: 0 0 0 2px rgba(37, 99, 235, 0.14);
          --ys-accent: #2563EB;
          --ys-ico-search: #31445C;
          --ys-ico-search-soft: #62748C;
          --ys-ico-sparkles: #5A42E8;
          --ys-ico-sparkles-soft: #A894F4;
          --ys-ico-undo-2: #D13E28;
          --ys-ico-undo-2-soft: #E07A64;
          --ys-ico-settings: #31445C;
          --ys-ico-settings-soft: #62748C;
          --ys-ico-x: #8A94A6;
          --ys-ico-x-soft: #D0D4DB;
          --ys-ico-pin: #E15B74;
          --ys-ico-pin-soft: #F3BDC7;
          --ys-ico-puzzle: #129688;
          --ys-ico-puzzle-soft: #A0D5CF;
          --ys-ico-globe: #3A7BD5;
          --ys-ico-globe-soft: #B0CAEE;
          --ys-ico-moon: #6A5AE0;
          --ys-ico-moon-soft: #C3BDF3;
          --ys-ico-keyboard: #6B7280;
          --ys-ico-keyboard-soft: #C4C7CC;
          --ys-ico-sliders: #0E8FA8;
          --ys-ico-sliders-soft: #9FD2DC;
          --ys-ico-key-round: #C4922A;
          --ys-ico-key-round-soft: #E7D3AA;
          --ys-ico-book-open: #2F9D62;
          --ys-ico-book-open-soft: #ACD8C0;
          --ys-ico-thumbs-up: #E0A122;
          --ys-ico-thumbs-up-soft: #F3D9A7;
          --ys-ico-eye: #2563EB;
          --ys-ico-eye-soft: #B6CCF9;
          --ys-ico-eye-off: #6B7280;
          --ys-ico-eye-off-soft: #C4C7CC;
          --ys-ico-mouse-pointer-click: #2563EB;
          --ys-ico-mouse-pointer-click-soft: #B6CCF9;
          --ys-ico-folders: #D49022;
          --ys-ico-folders-soft: #F3D9A7;
          --ys-ico-file: #64748B;
          --ys-ico-file-soft: #CBD5E1;
          --ys-ico-download: #2F9D62;
          --ys-ico-download-soft: #ACD8C0;
          --ys-ico-wrench: #64748B;
          --ys-ico-wrench-soft: #CBD5E1;
          --ys-ico-circle-check: #2F9D62;
          --ys-ico-circle-check-soft: #ACD8C0;
          --ys-ico-triangle-alert: #D97706;
          --ys-ico-triangle-alert-soft: #FDE68A;
          --ys-ico-circle-help: #5A42E8;
          --ys-ico-circle-help-soft: #C7BDFB;
          --ys-ico-wand: #5A42E8;
          --ys-ico-wand-soft: #C7BDFB;
          --ys-ico-rocket: #D13E28;
          --ys-ico-rocket-soft: #F6C5BD;
          --ys-ico-hourglass: #C4922A;
          --ys-ico-hourglass-soft: #E7D3AA;
          --ys-ico-zap: #D97706;
          --ys-ico-zap-soft: #FDE68A;
          --ys-ico-radar: #0E8FA8;
          --ys-ico-radar-soft: #9FD2DC;
          --ys-ico-circle-arrow-left: #243042;
          --ys-ico-circle-arrow-left-soft: rgba(15, 23, 42, 0.08);
          --ys-ico-paintbrush: var(--ys-accent);
          --ys-ico-paintbrush-soft: var(--ys-accent-hover);
          --ys-accent-text: #1D4ED8;
          --ys-accent-bg: rgba(37, 99, 235, 0.11);
          --ys-accent-hover: rgba(37, 99, 235, 0.18);
          --ys-accent-glow: rgba(37, 99, 235, 0.18);
          --ys-row-hover: rgba(255, 255, 255, 0.36);
          --ys-row-selected: rgba(255, 255, 255, 0.62);
          --ys-row-selected-stroke: inset 0 0 0 0.5px rgba(255, 255, 255, 0.85);
          --ys-close-bg: rgba(15, 23, 42, 0.08);
          --ys-close-text: #475569;
          --ys-footer-bg: transparent;
          --ys-btn-bg: rgba(15, 23, 42, 0.05);
          --ys-btn-hover: rgba(15, 23, 42, 0.10);
          --ys-btn-border: rgba(15, 23, 42, 0.09);
          --ys-btn-text: #1E293B;
          --ys-settings-bg: rgba(255, 255, 255, 0.48);
          --ys-settings-filter: blur(18px) saturate(190%) brightness(1.04);
          --ys-settings-border: rgba(15, 23, 42, 0.08);
          --ys-settings-shadow: 0 12px 32px rgba(15, 23, 42, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.7);
          --ys-settings-item-hover: rgba(255, 255, 255, 0.56);
          --ys-ai-bg: rgba(37, 99, 235, 0.10);
          --ys-ai-hover: rgba(37, 99, 235, 0.16);
          --ys-ai-border: rgba(37, 99, 235, 0.24);
          --ys-ai-text: #1D4ED8;
          --ys-ai-hover-deep-bg: rgba(37, 99, 235, 0.22);
          --ys-ai-hover-deep-border: rgba(37, 99, 235, 0.34);
        }

        :root[data-ys-theme="dark"] {
          ${darkVars}
        }

        #ys-top-actions {
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          z-index: 30;
        }

        .ys-top-primary-btn {
          height: 30px;
          padding: 0 12px 0 10px;
          border: none;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.01em;
          line-height: 1;
          white-space: nowrap;
          cursor: pointer;
          outline: none;
          box-sizing: border-box;
          background: var(--ys-primary-btn-bg, linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(235, 244, 255, 0.46) 100%));
          box-shadow: var(--ys-primary-btn-shadow, inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(37, 99, 235, 0.22), 0 1px 2px rgba(15, 23, 42, 0.06));
          color: var(--ys-primary-btn-text, #1B4BC4);
          --ys-ico-sparkles: var(--ys-primary-btn-text, #1B4BC4);
          --ys-ico-sparkles-soft: var(--ys-primary-btn-icon-soft, #4B7BE5);
          transition: background 180ms ease-out, box-shadow 180ms ease-out, transform 120ms ease-out, color 180ms ease-out;
        }

        .ys-top-primary-btn:hover {
          background: var(--ys-primary-btn-hover-bg, linear-gradient(180deg, rgba(242, 248, 255, 0.82) 0%, rgba(219, 234, 254, 0.70) 100%));
          box-shadow: var(--ys-primary-btn-hover-shadow, inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(37, 99, 235, 0.34), 0 2px 6px rgba(37, 99, 235, 0.12));
        }

        .ys-top-primary-btn:active {
          transform: scale(0.97);
        }

        .ys-top-primary-btn:focus-visible {
          box-shadow: 0 0 0 2px var(--ys-accent-glow), inset 0 0 0 1px var(--ys-accent);
        }

        :root[data-ys-theme="dark"] .ys-top-primary-btn {
          background: var(--ys-primary-btn-bg, linear-gradient(180deg, rgba(96, 165, 250, 0.22) 0%, rgba(59, 130, 246, 0.14) 100%));
          box-shadow: var(--ys-primary-btn-shadow, inset 0 0.5px 0 rgba(191, 219, 254, 0.28), inset 0 0 0 0.5px rgba(96, 165, 250, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24));
          color: var(--ys-primary-btn-text, #DBEAFE);
          --ys-ico-sparkles: var(--ys-primary-btn-text, #DBEAFE);
          --ys-ico-sparkles-soft: var(--ys-primary-btn-icon-soft, #93C5FD);
        }

        :root[data-ys-theme="dark"] .ys-top-primary-btn:hover {
          background: var(--ys-primary-btn-hover-bg, linear-gradient(180deg, rgba(96, 165, 250, 0.32) 0%, rgba(59, 130, 246, 0.22) 100%));
          box-shadow: var(--ys-primary-btn-hover-shadow, inset 0 0.5px 0 rgba(219, 234, 254, 0.36), inset 0 0 0 0.5px rgba(147, 197, 253, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28));
        }

        /* 主题色预设（仅影响强调色，保持液态玻璃底板通透中性） */
        :root[data-ys-accent="emerald"] {
          --ys-accent: #059669;
          --ys-accent-text: #047857;
          --ys-accent-bg: rgba(16, 185, 129, 0.12);
          --ys-accent-hover: rgba(16, 185, 129, 0.20);
          --ys-accent-glow: rgba(16, 185, 129, 0.22);
          --ys-search-focus-border: rgba(5, 150, 105, 0.55);
          --ys-search-focus-shadow: 0 0 0 2px rgba(5, 150, 105, 0.14);
          --ys-ai-bg: rgba(16, 185, 129, 0.11);
          --ys-ai-hover: rgba(16, 185, 129, 0.18);
          --ys-ai-border: rgba(16, 185, 129, 0.26);
          --ys-ai-text: #047857;
          --ys-ai-hover-deep-bg: rgba(16, 185, 129, 0.24);
          --ys-ai-hover-deep-border: rgba(16, 185, 129, 0.36);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.58) 0%, rgba(224, 250, 240, 0.48) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(238, 253, 246, 0.84) 0%, rgba(209, 250, 229, 0.72) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(5, 150, 105, 0.24), 0 1px 2px rgba(15, 23, 42, 0.06);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(5, 150, 105, 0.36), 0 2px 6px rgba(5, 150, 105, 0.12);
          --ys-primary-btn-text: #047857;
          --ys-primary-btn-icon-soft: #10B981;
        }
        :root[data-ys-theme="dark"][data-ys-accent="emerald"] {
          --ys-accent: #34D399;
          --ys-accent-text: #6EE7B7;
          --ys-accent-bg: rgba(52, 211, 153, 0.18);
          --ys-accent-hover: rgba(52, 211, 153, 0.26);
          --ys-accent-glow: rgba(52, 211, 153, 0.34);
          --ys-search-focus-border: #34D399;
          --ys-search-focus-shadow: 0 0 0 2px rgba(52, 211, 153, 0.24);
          --ys-ai-bg: rgba(52, 211, 153, 0.16);
          --ys-ai-hover: rgba(52, 211, 153, 0.24);
          --ys-ai-border: rgba(52, 211, 153, 0.32);
          --ys-ai-text: #6EE7B7;
          --ys-ai-hover-deep-bg: rgba(52, 211, 153, 0.30);
          --ys-ai-hover-deep-border: rgba(52, 211, 153, 0.44);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(52, 211, 153, 0.22) 0%, rgba(16, 185, 129, 0.14) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(52, 211, 153, 0.32) 0%, rgba(16, 185, 129, 0.22) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(167, 243, 208, 0.28), inset 0 0 0 0.5px rgba(52, 211, 153, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(209, 250, 229, 0.36), inset 0 0 0 0.5px rgba(110, 231, 183, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28);
          --ys-primary-btn-text: #D1FAE5;
          --ys-primary-btn-icon-soft: #6EE7B7;
        }

        :root[data-ys-accent="amber"] {
          --ys-accent: #D97706;
          --ys-accent-text: #B45309;
          --ys-accent-bg: rgba(245, 158, 11, 0.14);
          --ys-accent-hover: rgba(245, 158, 11, 0.22);
          --ys-accent-glow: rgba(245, 158, 11, 0.24);
          --ys-search-focus-border: rgba(217, 119, 6, 0.58);
          --ys-search-focus-shadow: 0 0 0 2px rgba(217, 119, 6, 0.14);
          --ys-ai-bg: rgba(245, 158, 11, 0.13);
          --ys-ai-hover: rgba(245, 158, 11, 0.20);
          --ys-ai-border: rgba(217, 119, 6, 0.28);
          --ys-ai-text: #B45309;
          --ys-ai-hover-deep-bg: rgba(245, 158, 11, 0.26);
          --ys-ai-hover-deep-border: rgba(217, 119, 6, 0.38);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(254, 243, 199, 0.52) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(255, 251, 235, 0.86) 0%, rgba(253, 230, 138, 0.72) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(217, 119, 6, 0.26), 0 1px 2px rgba(15, 23, 42, 0.06);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(217, 119, 6, 0.38), 0 2px 6px rgba(217, 119, 6, 0.12);
          --ys-primary-btn-text: #B45309;
          --ys-primary-btn-icon-soft: #F59E0B;
        }
        :root[data-ys-theme="dark"][data-ys-accent="amber"] {
          --ys-accent: #FBBF24;
          --ys-accent-text: #FCD34D;
          --ys-accent-bg: rgba(251, 191, 36, 0.18);
          --ys-accent-hover: rgba(251, 191, 36, 0.26);
          --ys-accent-glow: rgba(251, 191, 36, 0.34);
          --ys-search-focus-border: #FBBF24;
          --ys-search-focus-shadow: 0 0 0 2px rgba(251, 191, 36, 0.24);
          --ys-ai-bg: rgba(251, 191, 36, 0.16);
          --ys-ai-hover: rgba(251, 191, 36, 0.24);
          --ys-ai-border: rgba(251, 191, 36, 0.32);
          --ys-ai-text: #FCD34D;
          --ys-ai-hover-deep-bg: rgba(251, 191, 36, 0.30);
          --ys-ai-hover-deep-border: rgba(251, 191, 36, 0.44);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(251, 191, 36, 0.22) 0%, rgba(217, 119, 6, 0.14) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(251, 191, 36, 0.32) 0%, rgba(217, 119, 6, 0.22) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(253, 230, 138, 0.28), inset 0 0 0 0.5px rgba(251, 191, 36, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(254, 243, 199, 0.36), inset 0 0 0 0.5px rgba(252, 211, 77, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28);
          --ys-primary-btn-text: #FEF3C7;
          --ys-primary-btn-icon-soft: #FCD34D;
        }

        :root[data-ys-accent="rose"] {
          --ys-accent: #E11D48;
          --ys-accent-text: #BE123C;
          --ys-accent-bg: rgba(244, 63, 94, 0.12);
          --ys-accent-hover: rgba(244, 63, 94, 0.20);
          --ys-accent-glow: rgba(244, 63, 94, 0.22);
          --ys-search-focus-border: rgba(225, 29, 72, 0.55);
          --ys-search-focus-shadow: 0 0 0 2px rgba(225, 29, 72, 0.14);
          --ys-ai-bg: rgba(244, 63, 94, 0.11);
          --ys-ai-hover: rgba(244, 63, 94, 0.18);
          --ys-ai-border: rgba(225, 29, 72, 0.25);
          --ys-ai-text: #BE123C;
          --ys-ai-hover-deep-bg: rgba(244, 63, 94, 0.24);
          --ys-ai-hover-deep-border: rgba(225, 29, 72, 0.36);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.60) 0%, rgba(255, 228, 235, 0.50) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(255, 241, 245, 0.86) 0%, rgba(254, 205, 217, 0.72) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(225, 29, 72, 0.24), 0 1px 2px rgba(15, 23, 42, 0.06);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(225, 29, 72, 0.36), 0 2px 6px rgba(225, 29, 72, 0.12);
          --ys-primary-btn-text: #BE123C;
          --ys-primary-btn-icon-soft: #F43F5E;
        }
        :root[data-ys-theme="dark"][data-ys-accent="rose"] {
          --ys-accent: #FB7185;
          --ys-accent-text: #FDA4AF;
          --ys-accent-bg: rgba(251, 113, 133, 0.18);
          --ys-accent-hover: rgba(251, 113, 133, 0.26);
          --ys-accent-glow: rgba(251, 113, 133, 0.34);
          --ys-search-focus-border: #FB7185;
          --ys-search-focus-shadow: 0 0 0 2px rgba(251, 113, 133, 0.24);
          --ys-ai-bg: rgba(251, 113, 133, 0.16);
          --ys-ai-hover: rgba(251, 113, 133, 0.24);
          --ys-ai-border: rgba(251, 113, 133, 0.32);
          --ys-ai-text: #FDA4AF;
          --ys-ai-hover-deep-bg: rgba(251, 113, 133, 0.30);
          --ys-ai-hover-deep-border: rgba(251, 113, 133, 0.44);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(251, 113, 133, 0.22) 0%, rgba(225, 29, 72, 0.14) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(251, 113, 133, 0.32) 0%, rgba(225, 29, 72, 0.22) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(254, 205, 211, 0.28), inset 0 0 0 0.5px rgba(251, 113, 133, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 228, 230, 0.36), inset 0 0 0 0.5px rgba(253, 164, 175, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28);
          --ys-primary-btn-text: #FFE4E6;
          --ys-primary-btn-icon-soft: #FDA4AF;
        }

        :root[data-ys-accent="violet"] {
          --ys-accent: #7C3AED;
          --ys-accent-text: #6D28D9;
          --ys-accent-bg: rgba(139, 92, 246, 0.12);
          --ys-accent-hover: rgba(139, 92, 246, 0.20);
          --ys-accent-glow: rgba(139, 92, 246, 0.22);
          --ys-search-focus-border: rgba(124, 58, 237, 0.55);
          --ys-search-focus-shadow: 0 0 0 2px rgba(124, 58, 237, 0.14);
          --ys-ai-bg: rgba(139, 92, 246, 0.11);
          --ys-ai-hover: rgba(139, 92, 246, 0.18);
          --ys-ai-border: rgba(124, 58, 237, 0.25);
          --ys-ai-text: #6D28D9;
          --ys-ai-hover-deep-bg: rgba(139, 92, 246, 0.24);
          --ys-ai-hover-deep-border: rgba(124, 58, 237, 0.36);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.60) 0%, rgba(237, 233, 254, 0.50) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(245, 243, 255, 0.86) 0%, rgba(221, 214, 254, 0.72) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(124, 58, 237, 0.24), 0 1px 2px rgba(15, 23, 42, 0.06);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(124, 58, 237, 0.36), 0 2px 6px rgba(124, 58, 237, 0.12);
          --ys-primary-btn-text: #6D28D9;
          --ys-primary-btn-icon-soft: #8B5CF6;
        }
        :root[data-ys-theme="dark"][data-ys-accent="violet"] {
          --ys-accent: #A78BFA;
          --ys-accent-text: #C4B5FD;
          --ys-accent-bg: rgba(167, 139, 250, 0.18);
          --ys-accent-hover: rgba(167, 139, 250, 0.26);
          --ys-accent-glow: rgba(167, 139, 250, 0.34);
          --ys-search-focus-border: #A78BFA;
          --ys-search-focus-shadow: 0 0 0 2px rgba(167, 139, 250, 0.24);
          --ys-ai-bg: rgba(167, 139, 250, 0.16);
          --ys-ai-hover: rgba(167, 139, 250, 0.24);
          --ys-ai-border: rgba(167, 139, 250, 0.32);
          --ys-ai-text: #C4B5FD;
          --ys-ai-hover-deep-bg: rgba(167, 139, 250, 0.30);
          --ys-ai-hover-deep-border: rgba(167, 139, 250, 0.44);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(167, 139, 250, 0.22) 0%, rgba(124, 58, 237, 0.14) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(167, 139, 250, 0.32) 0%, rgba(124, 58, 237, 0.22) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(221, 214, 254, 0.28), inset 0 0 0 0.5px rgba(167, 139, 250, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(237, 233, 254, 0.36), inset 0 0 0 0.5px rgba(196, 181, 253, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28);
          --ys-primary-btn-text: #EDE9FE;
          --ys-primary-btn-icon-soft: #C4B5FD;
        }

        :root[data-ys-accent="graphite"] {
          --ys-accent: #334155;
          --ys-accent-text: #1E293B;
          --ys-accent-bg: rgba(51, 65, 85, 0.11);
          --ys-accent-hover: rgba(51, 65, 85, 0.18);
          --ys-accent-glow: rgba(51, 65, 85, 0.20);
          --ys-search-focus-border: rgba(51, 65, 85, 0.55);
          --ys-search-focus-shadow: 0 0 0 2px rgba(51, 65, 85, 0.14);
          --ys-ai-bg: rgba(51, 65, 85, 0.10);
          --ys-ai-hover: rgba(51, 65, 85, 0.17);
          --ys-ai-border: rgba(51, 65, 85, 0.24);
          --ys-ai-text: #1E293B;
          --ys-ai-hover-deep-bg: rgba(51, 65, 85, 0.22);
          --ys-ai-hover-deep-border: rgba(51, 65, 85, 0.34);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.62) 0%, rgba(226, 232, 240, 0.52) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(248, 250, 252, 0.88) 0%, rgba(226, 232, 240, 0.76) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.90), inset 0 0 0 0.5px rgba(51, 65, 85, 0.22), 0 1px 2px rgba(15, 23, 42, 0.06);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.95), inset 0 0 0 0.5px rgba(51, 65, 85, 0.34), 0 2px 6px rgba(15, 23, 42, 0.10);
          --ys-primary-btn-text: #1E293B;
          --ys-primary-btn-icon-soft: #475569;
        }
        :root[data-ys-theme="dark"][data-ys-accent="graphite"] {
          --ys-accent: #94A3B8;
          --ys-accent-text: #E2E8F0;
          --ys-accent-bg: rgba(148, 163, 184, 0.18);
          --ys-accent-hover: rgba(148, 163, 184, 0.26);
          --ys-accent-glow: rgba(148, 163, 184, 0.32);
          --ys-search-focus-border: #94A3B8;
          --ys-search-focus-shadow: 0 0 0 2px rgba(148, 163, 184, 0.22);
          --ys-ai-bg: rgba(148, 163, 184, 0.16);
          --ys-ai-hover: rgba(148, 163, 184, 0.24);
          --ys-ai-border: rgba(148, 163, 184, 0.30);
          --ys-ai-text: #E2E8F0;
          --ys-ai-hover-deep-bg: rgba(148, 163, 184, 0.30);
          --ys-ai-hover-deep-border: rgba(148, 163, 184, 0.42);
          --ys-primary-btn-bg: linear-gradient(180deg, rgba(148, 163, 184, 0.24) 0%, rgba(100, 116, 139, 0.16) 100%);
          --ys-primary-btn-hover-bg: linear-gradient(180deg, rgba(148, 163, 184, 0.34) 0%, rgba(100, 116, 139, 0.24) 100%);
          --ys-primary-btn-shadow: inset 0 0.5px 0 rgba(226, 232, 240, 0.28), inset 0 0 0 0.5px rgba(148, 163, 184, 0.32), 0 1px 3px rgba(0, 0, 0, 0.24);
          --ys-primary-btn-hover-shadow: inset 0 0.5px 0 rgba(241, 245, 249, 0.36), inset 0 0 0 0.5px rgba(203, 213, 225, 0.44), 0 2px 8px rgba(0, 0, 0, 0.28);
          --ys-primary-btn-text: #F1F5F9;
          --ys-primary-btn-icon-soft: #CBD5E1;
        }

        /* 设置菜单内主题色圆点选择器（macOS 原生选中白点风格） */
        .ys-accent-picker-row {
          position: relative;
          z-index: 1;
          padding: 7px 10px 9px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ys-accent-picker-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 9px;
        }

        .ys-accent-picker-title {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          font-size: 12.5px;
          font-weight: 500;
          color: var(--ys-text-primary);
        }

        .ys-accent-picker-value {
          font-size: 11px;
          font-weight: 500;
          color: var(--ys-text-muted);
        }

        .ys-accent-swatches {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2px 2px 0;
        }

        .ys-accent-dot {
          position: relative;
          width: 18px;
          height: 18px;
          padding: 0;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          outline: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.42), inset 0 -1px 1px rgba(0, 0, 0, 0.14), 0 1px 2px rgba(15, 23, 42, 0.12);
          transition: transform 160ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 160ms ease;
        }

        .ys-accent-dot::after {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.24);
          opacity: 0;
          transform: scale(0.4);
          transition: opacity 160ms ease, transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .ys-accent-dot:hover {
          transform: scale(1.12);
        }

        .ys-accent-dot[aria-checked="true"] {
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.45), 0 0 0 1.5px rgba(255, 255, 255, 0.85), 0 2px 6px rgba(15, 23, 42, 0.16);
        }

        :root[data-ys-theme="dark"] .ys-accent-dot[aria-checked="true"] {
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.35), 0 0 0 1.5px rgba(255, 255, 255, 0.32), 0 2px 6px rgba(0, 0, 0, 0.35);
        }

        .ys-accent-dot[aria-checked="true"]::after {
          opacity: 1;
          transform: scale(1);
        }

        /* 设置菜单内外观四档分段器：系统 / 自动 / 浅色 / 深色 */
        .ys-theme-picker-row {
          position: relative;
          z-index: 1;
          padding: 7px 10px 8px;
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .ys-theme-segment {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2px;
          padding: 2px;
          border-radius: 9px;
          background: var(--ys-btn-bg);
          box-shadow: inset 0 0 0 0.5px var(--ys-btn-border);
        }

        .ys-theme-seg-btn {
          height: 24px;
          padding: 0 4px;
          border: none;
          border-radius: 7px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 500;
          line-height: 1;
          white-space: nowrap;
          color: var(--ys-text-secondary);
          background: transparent;
          cursor: pointer;
          outline: none;
          transition: background 150ms ease, color 150ms ease, box-shadow 150ms ease;
        }

        .ys-theme-seg-btn:hover:not([aria-checked="true"]) {
          color: var(--ys-text-primary);
        }

        .ys-theme-seg-btn[aria-checked="true"] {
          background: rgba(255, 255, 255, 0.82);
          color: var(--ys-text-title);
          font-weight: 600;
          box-shadow: 0 1px 3px rgba(15, 23, 42, 0.10);
        }

        :root[data-ys-theme="dark"] .ys-theme-seg-btn[aria-checked="true"] {
          background: rgba(255, 255, 255, 0.16);
          color: #F8FAFC;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.28);
        }

        /* 柔和阴影底儿按键与模式徽章 */
        .ys-kbd {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 18px;
          height: 19px;
          padding: 0 5px;
          border-radius: 5px;
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif;
          font-size: 10.5px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: 0.01em;
          box-sizing: border-box;
          vertical-align: middle;
          border: none;
          box-shadow: none;
          background: rgba(15, 23, 42, 0.065);
          color: var(--ys-text-primary);
        }

        :root[data-ys-theme="dark"] .ys-kbd {
          background: rgba(255, 255, 255, 0.11);
          color: #E2E8F0;
        }

        .ys-kbd-plus {
          font-size: 10px;
          font-weight: 600;
          color: var(--ys-text-muted);
          margin: 0 1px;
        }

        .ys-mode-badge {
          display: inline-flex;
          align-items: center;
          height: 19px;
          padding: 0 6px;
          border-radius: 6px;
          border: none;
          box-shadow: none;
          background: var(--ys-accent-bg);
          color: var(--ys-accent-text);
          font-size: 11px;
          font-weight: 600;
          line-height: 1;
          box-sizing: border-box;
        }

        /* 标签行与置顶槽分类标签：平时中性柔底，悬停/选中/活跃行时亮主题色 */
        .ys-page-label {
          background: var(--ys-btn-bg);
          color: var(--ys-text-secondary);
          border: none;
          border-radius: 6px;
          padding: 2px 7px;
          font-weight: 500;
          transition: background 160ms ease, color 160ms ease;
        }

        [id^="ys-tab-item-"]:hover .ys-page-label,
        [id^="ys-tab-item-"][data-selected="true"] .ys-page-label,
        [id^="ys-tab-item-"][data-active-in-source-window="true"] .ys-page-label,
        .ys-pinned-slot:hover .ys-page-label {
          background: var(--ys-accent-bg);
          color: var(--ys-accent-text);
          font-weight: 600;
        }

        .ys-top-utility-group {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          height: 30px;
          padding: 2px;
          border-radius: 999px;
          box-sizing: border-box;
          background: rgba(255, 255, 255, 0.44);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.88), inset 0 0 0 0.5px rgba(255, 255, 255, 0.50), 0 1px 2px rgba(15, 23, 42, 0.06);
        }

        :root[data-ys-theme="dark"] .ys-top-utility-group {
          background: rgba(255, 255, 255, 0.09);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.22), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 1px 3px rgba(0, 0, 0, 0.24);
        }

        .ys-top-utility-sep {
          width: 1px;
          height: 12px;
          margin: 0 1px;
          flex-shrink: 0;
          pointer-events: none;
          background: rgba(15, 23, 42, 0.10);
        }

        :root[data-ys-theme="dark"] .ys-top-utility-sep {
          background: rgba(255, 255, 255, 0.14);
        }

        .ys-top-icon-btn {
          position: relative;
          width: 30px;
          height: 26px;
          padding: 0;
          border: none;
          border-radius: 999px;
          background: transparent;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          outline: none;
          box-sizing: border-box;
          --ys-ico-undo-2: #243042;
          --ys-ico-undo-2-soft: #243042;
          --ys-ico-settings: #243042;
          --ys-ico-settings-soft: #52627A;
          --ys-undo-hover: #C83232;
          transition: background 180ms ease-out, box-shadow 180ms ease-out, transform 120ms ease-out, color 180ms ease-out;
        }

        :root[data-ys-theme="dark"] .ys-top-icon-btn {
          --ys-ico-undo-2: #EEF2F7;
          --ys-ico-undo-2-soft: #EEF2F7;
          --ys-ico-settings: #EEF2F7;
          --ys-ico-settings-soft: #B4C1D4;
          --ys-undo-hover: #FCA5A5;
        }

        .ys-top-icon-btn:hover,
        .ys-top-icon-btn[data-open="true"] {
          background: rgba(255, 255, 255, 0.66);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.92), 0 1px 2px rgba(15, 23, 42, 0.06);
        }

        :root[data-ys-theme="dark"] .ys-top-icon-btn:hover,
        :root[data-ys-theme="dark"] .ys-top-icon-btn[data-open="true"] {
          background: rgba(255, 255, 255, 0.16);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.22);
        }

        #ys-regret-btn:hover,
        #ys-regret-btn[data-flash="error"] {
          --ys-ico-undo-2: var(--ys-undo-hover);
          --ys-ico-undo-2-soft: var(--ys-undo-hover);
        }

        .ys-top-icon-btn:active {
          transform: scale(0.95);
        }

        .ys-top-icon-btn:focus-visible {
          box-shadow: 0 0 0 2px var(--ys-accent-glow), inset 0 0 0 1px var(--ys-accent);
        }

        .ys-top-tooltip {
          position: absolute;
          top: calc(100% + 6px);
          left: 50%;
          transform: translateX(-50%) translateY(-2px);
          padding: 3px 8px;
          border-radius: 7px;
          font-size: 11px;
          font-weight: 500;
          line-height: 1.2;
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          z-index: 40;
          background: rgba(255, 255, 255, 0.94);
          color: #18202F;
          box-shadow: inset 0 0 0 0.5px rgba(15, 23, 42, 0.08), 0 4px 12px rgba(15, 23, 42, 0.12);
          transition: opacity 140ms ease-out, transform 140ms ease-out;
        }

        #ys-main-settings-btn .ys-top-tooltip {
          left: auto;
          right: 0;
          transform: translateY(-2px);
        }

        :root[data-ys-theme="dark"] .ys-top-tooltip {
          background: rgba(28, 32, 42, 0.92);
          color: #F1F5F9;
          box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.14), 0 6px 16px rgba(0, 0, 0, 0.36);
        }

        .ys-top-icon-btn:hover:not([data-open="true"]) .ys-top-tooltip,
        .ys-top-icon-btn:focus-visible:not([data-open="true"]) .ys-top-tooltip {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        #ys-main-settings-btn:hover:not([data-open="true"]) .ys-top-tooltip,
        #ys-main-settings-btn:focus-visible:not([data-open="true"]) .ys-top-tooltip {
          transform: translateY(0);
        }

        /* 面板内子视图（替代弹窗套弹窗） */
        .ys-card-subview {
          position: absolute;
          inset: 0;
          z-index: 60;
          display: flex;
          flex-direction: column;
          border-radius: inherit;
          overflow: hidden;
          opacity: 0;
          transform: translateX(14px);
          transition: opacity 180ms ease-out, transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ys-card-subview.ys-subview-in {
          opacity: 1;
          transform: translateX(0);
        }

        .ys-subview-header {
          position: relative;
          z-index: 2;
          padding: 15px 20px 13px;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 12px;
          border-bottom: 0.5px solid var(--ys-divider);
          flex-shrink: 0;
        }

        .ys-subview-back-btn {
          justify-self: start;
          height: 28px;
          padding: 0 11px 0 8px;
          border: none;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-family: inherit;
          font-size: 12px;
          font-weight: 500;
          line-height: 1;
          cursor: pointer;
          outline: none;
          color: var(--ys-text-primary);
          background: rgba(255, 255, 255, 0.48);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.88), inset 0 0 0 0.5px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.05);
          transition: background 160ms ease-out, box-shadow 160ms ease-out, transform 120ms ease-out;
        }

        .ys-subview-back-btn:hover {
          background: rgba(255, 255, 255, 0.74);
        }

        .ys-subview-back-btn:active {
          transform: scale(0.97);
        }

        :root[data-ys-theme="dark"] .ys-subview-back-btn {
          background: rgba(255, 255, 255, 0.10);
          box-shadow: inset 0 0.5px 0 rgba(255, 255, 255, 0.20), inset 0 0 0 0.5px rgba(255, 255, 255, 0.12);
        }

        :root[data-ys-theme="dark"] .ys-subview-back-btn:hover {
          background: rgba(255, 255, 255, 0.18);
        }

        .ys-subview-title {
          justify-self: center;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 14px;
          font-weight: 600;
          color: var(--ys-text-title);
          white-space: nowrap;
        }

        .ys-subview-close-btn {
          justify-self: end;
          width: 28px;
          height: 28px;
          padding: 0;
          border: none;
          border-radius: 999px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          outline: none;
          background: transparent;
          color: var(--ys-text-secondary);
          transition: background 160ms ease-out, transform 120ms ease-out;
        }

        .ys-subview-close-btn:hover {
          background: var(--ys-btn-hover);
        }

        .ys-subview-body {
          position: relative;
          z-index: 1;
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          overscroll-behavior: contain;
          padding: 20px 24px 24px;
          box-sizing: border-box;
          scrollbar-width: thin;
          scrollbar-color: var(--ys-divider) transparent;
        }

        .ys-card-alert-sheet {
          position: absolute;
          inset: 0;
          z-index: 80;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          border-radius: inherit;
          background: rgba(15, 23, 42, 0.22);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          opacity: 0;
          transition: opacity 160ms ease-out;
        }

        .ys-card-alert-box {
          width: 340px;
          max-width: 100%;
          padding: 18px 20px;
          border-radius: 16px;
          background: var(--ys-card-bg);
          backdrop-filter: var(--ys-glass-filter);
          -webkit-backdrop-filter: var(--ys-glass-filter);
          box-shadow: var(--ys-card-shadow);
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-sizing: border-box;
          transform: scale(0.96);
          transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* 10 连击 Logo 小彩蛋 */
        #ys-title-logo {
          cursor: pointer;
          user-select: none;
          transition: transform 140ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        #ys-easter-egg-stage {
          position: absolute;
          inset: 0;
          z-index: 70;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 14px;
          border-radius: inherit;
          overflow: hidden;
          cursor: pointer;
          user-select: none;
          opacity: 0;
          transition: opacity 220ms ease-out;
        }

        .ys-egg-scene {
          position: relative;
          width: 220px;
          height: 220px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ys-egg-glow {
          position: absolute;
          width: 190px;
          height: 190px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(251, 191, 36, 0.55) 0%, rgba(245, 158, 11, 0.18) 48%, rgba(245, 158, 11, 0) 72%);
          opacity: 0;
          transform: scale(0.4);
          pointer-events: none;
          transition: opacity 380ms ease-out, transform 480ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        #ys-easter-egg-stage.ys-egg-warming .ys-egg-glow {
          opacity: 0.45;
          transform: scale(0.85);
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-glow {
          opacity: 0.9;
          transform: scale(1.15);
        }

        .ys-egg-shadow {
          position: absolute;
          bottom: 10px;
          width: 112px;
          height: 20px;
          border-radius: 50%;
          background: rgba(15, 23, 42, 0.22);
          filter: blur(6px);
          pointer-events: none;
          transition: opacity 280ms ease, transform 280ms ease;
        }

        :root[data-ys-theme="dark"] .ys-egg-shadow {
          background: rgba(0, 0, 0, 0.48);
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-shadow {
          opacity: 0.55;
          transform: scale(1.12);
        }

        .ys-egg-svg {
          position: relative;
          z-index: 2;
          width: 160px;
          height: 196px;
          overflow: visible;
          filter: drop-shadow(0 12px 24px rgba(15, 23, 42, 0.18));
        }

        .ys-egg-svg.ys-egg-drop {
          animation: ys-egg-drop 420ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }

        .ys-egg-svg.ys-egg-wobble {
          transform-origin: 50% 86%;
          animation: ys-egg-wobble 720ms ease-in-out;
        }

        .ys-egg-crack {
          opacity: 0;
          transition: opacity 160ms ease-out;
        }

        #ys-easter-egg-stage.ys-egg-cracking .ys-egg-crack {
          opacity: 1;
        }

        .ys-egg-top,
        .ys-egg-bottom {
          transform-box: fill-box;
          transform-origin: center;
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-top {
          animation: ys-egg-top-pop 540ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-bottom {
          animation: ys-egg-bottom-drop 540ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .ys-egg-shard {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 12px;
          height: 12px;
          border-radius: 3px;
          background: linear-gradient(135deg, #fffdf7 0%, #f3e4c8 100%);
          box-shadow: 0 2px 6px rgba(15, 23, 42, 0.16);
          opacity: 0;
          pointer-events: none;
          z-index: 3;
        }

        .ys-egg-shard.ys-egg-sparkle {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: radial-gradient(circle, #fef08a 0%, #f59e0b 100%);
          box-shadow: 0 0 10px rgba(245, 158, 11, 0.75);
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-shard {
          animation: ys-egg-shard 680ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .ys-egg-hatched-logo {
          position: absolute;
          z-index: 4;
          width: 144px;
          height: 144px;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transform: scale(0.28) translateY(20px);
          pointer-events: none;
          filter: drop-shadow(0 16px 32px rgba(15, 23, 42, 0.22));
        }

        .ys-egg-hatched-logo img {
          width: 144px;
          height: 144px;
          display: block;
          object-fit: contain;
        }

        #ys-easter-egg-stage.ys-cracked .ys-egg-hatched-logo {
          animation:
            ys-egg-logo-hatch 560ms 60ms cubic-bezier(0.34, 1.56, 0.64, 1) forwards,
            ys-egg-logo-float 2400ms 640ms ease-in-out infinite;
        }

        .ys-egg-caption {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 280ms ease-out, transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        #ys-easter-egg-stage.ys-egg-caption-in .ys-egg-caption {
          opacity: 1;
          transform: translateY(0);
        }

        .ys-egg-caption-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--ys-text-title);
          letter-spacing: 0.02em;
        }

        .ys-egg-caption-hint {
          font-size: 12px;
          color: var(--ys-text-muted);
        }

        @keyframes ys-egg-drop {
          0% { opacity: 0; transform: translateY(-44px) scale(0.55); }
          65% { opacity: 1; transform: translateY(4px) scale(1.06, 0.93); }
          100% { opacity: 1; transform: translateY(0) scale(1, 1); }
        }

        @keyframes ys-egg-wobble {
          0%, 100% { transform: rotate(0deg); }
          16% { transform: rotate(-8deg); }
          34% { transform: rotate(8deg); }
          54% { transform: rotate(-11deg); }
          74% { transform: rotate(11deg); }
          90% { transform: rotate(-4deg); }
        }

        @keyframes ys-egg-top-pop {
          0% { opacity: 1; transform: translate(0, 0) rotate(0deg); }
          100% { opacity: 0; transform: translate(-22px, -84px) rotate(-34deg); }
        }

        @keyframes ys-egg-bottom-drop {
          0% { opacity: 1; transform: translate(0, 0) rotate(0deg); }
          100% { opacity: 0; transform: translate(12px, 52px) rotate(16deg); }
        }

        @keyframes ys-egg-shard {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(0.5) rotate(0deg); }
          75% { opacity: 0.95; }
          100% { opacity: 0; transform: translate(calc(-50% + var(--sx, 0px)), calc(-50% + var(--sy, 0px))) scale(1) rotate(var(--sr, 120deg)); }
        }

        @keyframes ys-egg-logo-hatch {
          0% { opacity: 0; transform: scale(0.28) translateY(20px); }
          65% { opacity: 1; transform: scale(1.12) translateY(-8px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }

        @keyframes ys-egg-logo-float {
          0%, 100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1) translateY(-6px); }
        }

        /* 左右拖拽置顶微缩引导胶囊 */
        #ys-pin-drag-guide {
          position: fixed;
          left: 50%;
          bottom: max(16px, calc(50vh - min(310px, 40vh) - 62px));
          transform: translateX(-50%) translateY(8px);
          z-index: 25;
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 8px 10px 8px 12px;
          border-radius: 14px;
          background: var(--ys-card-bg);
          backdrop-filter: var(--ys-glass-filter);
          -webkit-backdrop-filter: var(--ys-glass-filter);
          box-shadow: var(--ys-card-shadow);
          opacity: 0;
          pointer-events: auto;
          transition: opacity 240ms ease-out, transform 280ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        #ys-pin-drag-guide.ys-guide-in {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }

        .ys-pin-demo {
          position: relative;
          width: 78px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          flex-shrink: 0;
        }

        .ys-pin-demo-slot {
          width: 14px;
          height: 26px;
          border-radius: 5px;
          border: 1px dashed var(--ys-btn-border);
          background: var(--ys-btn-bg);
          box-sizing: border-box;
          transition: border-color 180ms ease, background 180ms ease;
        }

        .ys-pin-demo-slot-left {
          animation: ys-pin-slot-left-glow 4.2s ease-in-out infinite;
        }

        .ys-pin-demo-slot-right {
          animation: ys-pin-slot-right-glow 4.2s ease-in-out infinite;
        }

        .ys-pin-demo-card {
          width: 36px;
          height: 26px;
          border-radius: 6px;
          border: 0.5px solid var(--ys-btn-border);
          background: rgba(255, 255, 255, 0.42);
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 3px;
          padding: 0 5px;
          box-sizing: border-box;
        }

        :root[data-ys-theme="dark"] .ys-pin-demo-card {
          background: rgba(255, 255, 255, 0.08);
        }

        .ys-pin-demo-line {
          height: 2px;
          border-radius: 999px;
          background: var(--ys-text-muted);
          opacity: 0.28;
        }

        .ys-pin-demo-chip {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 24px;
          height: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 3px;
          box-sizing: border-box;
          border-radius: 999px;
          background: var(--ys-accent);
          box-shadow: 0 2px 6px var(--ys-accent-glow);
          pointer-events: none;
          animation: ys-pin-demo-drag 4.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }

        .ys-pin-guide-text {
          font-size: 12px;
          font-weight: 500;
          color: var(--ys-text-primary);
          white-space: nowrap;
        }

        .ys-pin-guide-dismiss {
          height: 24px;
          padding: 0 10px;
          border: none;
          border-radius: 999px;
          font-family: inherit;
          font-size: 11px;
          font-weight: 600;
          line-height: 1;
          cursor: pointer;
          outline: none;
          background: var(--ys-accent-bg);
          color: var(--ys-accent-text);
          transition: background 160ms ease, transform 120ms ease;
        }

        .ys-pin-guide-dismiss:hover {
          background: var(--ys-accent-hover);
        }

        .ys-pin-guide-dismiss:active {
          transform: scale(0.96);
        }

        @keyframes ys-pin-demo-drag {
          0%, 12% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          24%, 38% { transform: translate(calc(-50% - 28px), -50%) scale(0.86); opacity: 0.95; }
          48%, 56% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
          68%, 82% { transform: translate(calc(-50% + 28px), -50%) scale(0.86); opacity: 0.95; }
          92%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        }

        @keyframes ys-pin-slot-left-glow {
          0%, 16%, 44%, 100% { border-color: var(--ys-btn-border); background: var(--ys-btn-bg); }
          24%, 38% { border-color: var(--ys-accent); background: var(--ys-accent-bg); }
        }

        @keyframes ys-pin-slot-right-glow {
          0%, 60%, 88%, 100% { border-color: var(--ys-btn-border); background: var(--ys-btn-bg); }
          68%, 82% { border-color: var(--ys-accent); background: var(--ys-accent-bg); }
        }

        @media (prefers-reduced-transparency: reduce) {
          #ys-switcher-card {
            background: var(--ys-solid-fallback) !important;
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
          }
        }

        /* 置顶槽：彻底关掉浏览器/宿主页默认的 outline/focus ring/tap highlight，避免拖拽时出现黑边 */
        .ys-pinned-slot,
        .ys-pinned-slot:focus,
        .ys-pinned-slot:focus-visible,
        .ys-pinned-slot:focus-within,
        .ys-pinned-slot:active,
        .ys-pinned-slot * {
          outline: none !important;
          -webkit-tap-highlight-color: transparent !important;
        }
        `;
    document.head.appendChild(style);
}

function ysParseCssColorRgba(colorStr) {
    if (!colorStr || typeof colorStr !== 'string') return null;
    const s = colorStr.trim();
    if (!s || s === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
    const rgbMatch = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,/\s]+([\d.]+%?))?\s*\)$/i);
    if (rgbMatch) {
        let a = 1;
        if (rgbMatch[4] !== undefined) {
            a = rgbMatch[4].endsWith('%') ? parseFloat(rgbMatch[4]) / 100 : parseFloat(rgbMatch[4]);
        }
        return { r: parseFloat(rgbMatch[1]), g: parseFloat(rgbMatch[2]), b: parseFloat(rgbMatch[3]), a };
    }
    const srgbMatch = s.match(/^color\(\s*srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/i);
    if (srgbMatch) {
        let a = 1;
        if (srgbMatch[4] !== undefined) {
            a = srgbMatch[4].endsWith('%') ? parseFloat(srgbMatch[4]) / 100 : parseFloat(srgbMatch[4]);
        }
        return {
            r: parseFloat(srgbMatch[1]) * 255,
            g: parseFloat(srgbMatch[2]) * 255,
            b: parseFloat(srgbMatch[3]) * 255,
            a,
        };
    }
    return null;
}

let _ysPageDarkCache = { href: '', ts: 0, isDark: false };

function ysDetectPageIsDark() {
    try {
        if (typeof document === 'undefined' || typeof window === 'undefined') return false;
        const href = typeof location !== 'undefined' ? String(location.href || '') : '';
        const now = Date.now();
        if (_ysPageDarkCache.href === href && (now - _ysPageDarkCache.ts) < 1500) {
            return _ysPageDarkCache.isDark;
        }
        const vw = window.innerWidth || document.documentElement?.clientWidth || 0;
        const vh = window.innerHeight || document.documentElement?.clientHeight || 0;
        if (!vw || !vh || typeof document.elementsFromPoint !== 'function') return false;

        const ownIds = new Set([
            'ys-switcher-overlay', 'ys-onboarding', 'ys-feedback-flyout',
            'ys-message-toast', 'my-geek-toast', 'ys-processing-toast', 'ys-floating-widget',
        ]);
        const isOwnNode = (el) => {
            let cur = el;
            while (cur && cur.nodeType === 1) {
                if (cur.id && ownIds.has(cur.id)) return true;
                cur = cur.parentElement;
            }
            return false;
        };

        const samplePts = [
            [0.50, 0.50],
            [0.35, 0.45],
            [0.65, 0.55],
        ];

        const luminances = samplePts.map(([px, py]) => {
            const els = document.elementsFromPoint(Math.floor(vw * px), Math.floor(vh * py));
            const layers = [];
            let checked = 0;
            for (const el of els) {
                if (checked >= 8) break;
                if (isOwnNode(el)) continue;
                checked += 1;
                const c = ysParseCssColorRgba(getComputedStyle(el).backgroundColor);
                if (!c || c.a <= 0.01) continue;
                layers.push(c);
                if (c.a >= 0.92) break;
            }

            let baseR = 255;
            let baseG = 255;
            let baseB = 255;
            const rootCandidates = [document.body, document.documentElement].filter(Boolean);
            let foundRootBg = false;
            for (const node of rootCandidates) {
                const rc = ysParseCssColorRgba(getComputedStyle(node).backgroundColor);
                if (rc && rc.a >= 0.92) {
                    baseR = rc.r;
                    baseG = rc.g;
                    baseB = rc.b;
                    foundRootBg = true;
                    break;
                }
            }
            if (!foundRootBg && document.documentElement) {
                const cs = getComputedStyle(document.documentElement).colorScheme;
                if (cs && cs.trim() === 'dark') {
                    baseR = 18;
                    baseG = 18;
                    baseB = 18;
                }
            }

            let r = baseR;
            let g = baseG;
            let b = baseB;
            for (let i = layers.length - 1; i >= 0; i--) {
                const l = layers[i];
                const a = Math.min(1, Math.max(0, l.a));
                r = l.r * a + r * (1 - a);
                g = l.g * a + g * (1 - a);
                b = l.b * a + b * (1 - a);
            }
            return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        });

        luminances.sort((a, b) => a - b);
        const isDark = luminances[Math.floor(luminances.length / 2)] < 0.42;
        _ysPageDarkCache = { href, ts: now, isDark };
        return isDark;
    } catch (_) {
        return false;
    }
}

function ysNormalizeThemeMode(mode) {
    return ['system', 'auto', 'light', 'dark'].includes(mode) ? mode : 'auto';
}

function ysResolveThemeMode(mode) {
    const normalized = ysNormalizeThemeMode(mode);
    if (normalized === 'dark') return 'dark';
    if (normalized === 'light') return 'light';
    if (normalized === 'system') {
        const isSysDark = typeof window !== 'undefined'
            && typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-color-scheme: dark)').matches;
        return isSysDark ? 'dark' : 'light';
    }
    return ysDetectPageIsDark() ? 'dark' : 'light';
}

function ysApplyDataThemeAttr(storedThemeMode) {
    document.documentElement.setAttribute('data-ys-theme', ysResolveThemeMode(storedThemeMode));
}

if (typeof window !== 'undefined' && typeof window.matchMedia === 'function' && !window.__ysSystemThemeListenerAdded) {
    window.__ysSystemThemeListenerAdded = true;
    try {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onSysChange = () => {
            chrome.storage?.local?.get({ themeMode: 'auto' }, (res) => {
                if (ysNormalizeThemeMode(res?.themeMode) === 'system') {
                    ysApplyDataThemeAttr('system');
                }
            });
        };
        if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onSysChange);
        else if (typeof mq.addListener === 'function') mq.addListener(onSysChange);
    } catch (_) {}
}

const YS_ACCENT_PRESETS = [
    { key: 'blue', swatch: '#2563EB', labelKey: 'accentBlue' },
    { key: 'emerald', swatch: '#10B981', labelKey: 'accentEmerald' },
    { key: 'amber', swatch: '#F59E0B', labelKey: 'accentAmber' },
    { key: 'rose', swatch: '#F43F5E', labelKey: 'accentRose' },
    { key: 'violet', swatch: '#8B5CF6', labelKey: 'accentViolet' },
    { key: 'graphite', swatch: '#475569', labelKey: 'accentGraphite' },
];

function ysNormalizeAccentColor(val) {
    return YS_ACCENT_PRESETS.some((p) => p.key === val) ? val : 'blue';
}

function ysApplyDataAccentAttr(storedAccent) {
    document.documentElement.setAttribute('data-ys-accent', ysNormalizeAccentColor(storedAccent));
}

let modifierKey = defaultModifierKeyForPlatform();

function isModHeld(e) {
    return e[modifierKey + 'Key'];
}

function isOnlyModHeld(e) {
    const activeProp = modifierKey + 'Key';
    if (!e[activeProp]) return false;
    return ['metaKey', 'ctrlKey', 'altKey', 'shiftKey'].every((prop) => prop === activeProp || !e[prop]);
}

// 启动时从 storage 读取用户配置的修饰键、主题色与主题模式
chrome.storage.local.get({ modifierKey: null, accentColor: 'blue', themeMode: 'auto' }, (res) => {
    const next = normalizeStoredModifierKey(res.modifierKey);
    modifierKey = next;
    if (res.modifierKey !== next) {
        chrome.storage.local.set({ modifierKey: next });
    }
    ysApplyDataAccentAttr(res.accentColor);
    ysApplyDataThemeAttr(res.themeMode);
});

// 在任意页面修改修饰键、主题色或主题模式后，所有已打开标签页实时同步
chrome.storage.onChanged.addListener((changes, area) => {
    if (area && area !== 'local') return;
    if (changes.accentColor) {
        ysApplyDataAccentAttr(changes.accentColor.newValue);
    }
    if (changes.themeMode) {
        ysApplyDataThemeAttr(changes.themeMode.newValue);
    }
    if (changes.modifierKey) {
        modifierKey = normalizeStoredModifierKey(changes.modifierKey.newValue);
        lastModPressTime = 0;
    }
});


// ─── Toast ────────────────────────────────────────────────────────────────────

function ysBuildToastContent(text, iconName) {
    const svg = iconName && typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg(iconName, 15) : '';
    if (!svg) return null;
    const wrap = document.createElement('span');
    Object.assign(wrap.style, {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '7px',
    });
    const iconSpan = document.createElement('span');
    iconSpan.innerHTML = svg;
    Object.assign(iconSpan.style, {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: '0',
    });
    const textSpan = document.createElement('span');
    textSpan.textContent = text;
    wrap.appendChild(iconSpan);
    wrap.appendChild(textSpan);
    return wrap;
}

function showToast(count) {
    const existing = document.getElementById('my-geek-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'my-geek-toast';
    const msg = typeof ysT === 'function' ? ysT('toastUsageRecorded', [String(count)]) : `YesSir，已记录本次使用，累计 ${count} 次`;
    const rich = ysBuildToastContent(msg, 'sparkles');
    if (rich) toast.appendChild(rich);
    else toast.innerText = msg;

    Object.assign(toast.style, {
        position:           'fixed',
        bottom:             '24px',
        left:               '50%',
        transform:          'translateX(-50%)',
        padding:            '9px 18px',
        background:         'var(--ys-card-bg, rgba(250, 252, 255, 0.9))',
        backdropFilter:     'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border:             '1px solid var(--ys-card-border, rgba(255, 255, 255, 0.52))',
        borderRadius:       '10px',
        color:              'var(--ys-text-primary, rgba(40, 50, 70, 0.95))',
        fontSize:           '13px',
        fontWeight:         '600',
        letterSpacing:      '0.01em',
        boxShadow:          'var(--ys-card-shadow, 0 8px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8))',
        zIndex:             '2147483647',
        pointerEvents:      'none',
        opacity:            '0',
        transition:         'opacity 0.22s ease-in-out',
        fontFamily:         '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        whiteSpace:         'nowrap',
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.style.opacity = '1');

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 220);
    }, 2000);
}

/** 自定义文案 Toast（与 showToast 视觉一致），供看板等复用 */
function showYsMessageToast(message, durationMs = 3200, iconName = '') {
    const existing = document.getElementById('ys-message-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'ys-message-toast';
    const rich = iconName ? ysBuildToastContent(message, iconName) : null;
    if (rich) toast.appendChild(rich);
    else toast.innerText = message;

    Object.assign(toast.style, {
        position:           'fixed',
        bottom:             '24px',
        left:               '50%',
        transform:          'translateX(-50%)',
        padding:            '9px 18px',
        maxWidth:           'min(92vw, 420px)',
        background:         'var(--ys-card-bg, rgba(250, 252, 255, 0.9))',
        backdropFilter:     'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border:             '1px solid var(--ys-card-border, rgba(255, 255, 255, 0.52))',
        borderRadius:       '10px',
        color:              'var(--ys-text-primary, rgba(40, 50, 70, 0.95))',
        fontSize:           '13px',
        fontWeight:         '600',
        letterSpacing:      '0.01em',
        boxShadow:          'var(--ys-card-shadow, 0 8px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8))',
        zIndex:             '2147483647',
        pointerEvents:      'none',
        opacity:            '0',
        transition:         'opacity 0.22s ease-in-out',
        fontFamily:         '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        whiteSpace:         'normal',
        lineHeight:         '1.45',
        textAlign:          'center',
        boxSizing:          'border-box',
    });

    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.style.opacity = '1'; });

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 220);
    }, durationMs);
}

// ─── Extension runtime（MV3）──────────────────────────────────────────────────
// background 为 service worker，闲置/睡眠后会被终止；唤醒后首条 sendMessage 偶发失败，
// 且原逻辑未读 lastError 时会「完全无反应」。以下：重试 + 可见时 ping 预热 SW。

/**
 * @param {object} payload
 * @param {{ maxRetries?: number }|function} [opts]
 * @param {function(any, string|null): void} [cb]  (result, errorMessage)
 */
function ysRuntimeSendMessageRetry(payload, opts, cb) {
    if (typeof opts === 'function') {
        cb = opts;
        opts = {};
    }
    const max = opts && opts.maxRetries != null ? opts.maxRetries : 4;
    let attempt = 0;
    function run() {
        try {
            chrome.runtime.sendMessage(payload, (res) => {
                const err = chrome.runtime.lastError;
                if (err && attempt < max - 1) {
                    attempt++;
                    const delay = [50, 120, 280, 400][attempt - 1] || 500;
                    setTimeout(run, delay);
                    return;
                }
                if (err) {
                    if (cb) cb(null, err.message || 'Extension not responding');
                    return;
                }
                if (cb) cb(res, null);
            });
        } catch (_) {
            // 扩展更新/禁用后旧 content script 仍存活，chrome.runtime 失效会
            // 同步抛 'Extension context invalidated'；重试无意义，直接回调失败
            if (cb) cb(null, 'invalidated');
        }
    }
    run();
}
window.__ysRuntimeSendMessageRetry = ysRuntimeSendMessageRetry;

(function setupExtensionWakePing() {
    let lastPing = 0;
    const ping = () => {
        const now = Date.now();
        if (now - lastPing < 1800) return;
        lastPing = now;
        try {
            chrome.runtime.sendMessage({ action: 'ping' }, () => {
                void chrome.runtime.lastError;
            });
        } catch (_) {
            // 扩展上下文已失效：卸掉监听不再 ping，避免每次切回页面都抛错
            document.removeEventListener('visibilitychange', onVisible);
        }
    };
    const onVisible = () => {
        if (document.visibilityState === 'visible') ping();
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('pageshow', (e) => {
        if (e.persisted) ping();
    });
})();


// ─── Settings Modals ──────────────────────────────────────────────────────────

// 统一的二级界面工厂函数：当切换面板打开时直接在卡片内切为子视图，避免弹窗套弹窗
function openYsModal(title, renderContent, options = {}) {
    const switcherCard = document.getElementById('ys-switcher-card');
    if (switcherCard && switcherCard.isConnected && !options.forceModal) {
        if (options.role === 'alertdialog') {
            const prevSubViewClose = window.__ysActiveSubViewClose;
            const sheet = document.createElement('div');
            sheet.className = 'ys-card-alert-sheet';
            const box = document.createElement('div');
            box.className = 'ys-card-alert-box';
            box.setAttribute('role', 'alertdialog');
            box.setAttribute('aria-modal', 'true');
            box.setAttribute('aria-label', title);

            const titleRow = document.createElement('div');
            Object.assign(titleRow.style, {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
            });
            const titleEl = document.createElement('span');
            titleEl.textContent = title;
            Object.assign(titleEl.style, { fontSize: '14px', fontWeight: '600', color: 'var(--ys-text-title)' });
            const xBtn = document.createElement('button');
            xBtn.type = 'button';
            xBtn.className = 'ys-subview-close-btn';
            xBtn.innerHTML = typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg('x', 14) : '×';
            titleRow.append(titleEl, xBtn);

            const body = document.createElement('div');
            let closed = false;
            const closeAlert = () => {
                if (closed) return;
                closed = true;
                window.__ysActiveSubViewClose = prevSubViewClose;
                sheet.style.opacity = '0';
                box.style.transform = 'scale(0.96)';
                setTimeout(() => sheet.remove(), 160);
            };
            window.__ysActiveSubViewClose = closeAlert;
            xBtn.addEventListener('click', closeAlert);
            sheet.addEventListener('mousedown', (e) => { if (e.target === sheet) closeAlert(); });
            renderContent(body, closeAlert);
            box.append(titleRow, body);
            sheet.appendChild(box);
            switcherCard.appendChild(sheet);
            requestAnimationFrame(() => {
                sheet.style.opacity = '1';
                box.style.transform = 'scale(1)';
            });
            return;
        }

        if (switcherCard._ysHeightRestoreTimer) {
            clearTimeout(switcherCard._ysHeightRestoreTimer);
            switcherCard._ysHeightRestoreTimer = null;
        }
        if (switcherCard._ysSubViewResizeObserver) {
            switcherCard._ysSubViewResizeObserver.disconnect();
            switcherCard._ysSubViewResizeObserver = null;
        }
        if (!switcherCard.dataset.ysBaseHeight) {
            const baseHeight = Math.round(switcherCard.getBoundingClientRect().height);
            switcherCard.dataset.ysBaseHeight = String(baseHeight);
            switcherCard.dataset.ysPrevTransition = switcherCard.style.transition || '';
            switcherCard.dataset.ysPrevMinHeight = switcherCard.style.minHeight || '';
            switcherCard.style.transition = 'none';
            switcherCard.style.minHeight = '0px';
            switcherCard.style.height = `${baseHeight}px`;
            switcherCard.style.marginBottom = '0px';
            void switcherCard.offsetHeight;
        }
        switcherCard.style.transition = 'height 280ms cubic-bezier(0.16, 1, 0.3, 1), margin-bottom 280ms cubic-bezier(0.16, 1, 0.3, 1), transform 240ms cubic-bezier(0.16, 1, 0.3, 1), width 240ms cubic-bezier(0.16, 1, 0.3, 1), background 0.2s ease, box-shadow 0.2s ease';

        const existingSubview = switcherCard.querySelector('#ys-card-subview');
        if (existingSubview) existingSubview.remove();

        const mainLayers = Array.from(switcherCard.children).filter(
            (el) => !el.classList.contains('ys-glass-inner-light') && el.id !== 'ys-card-subview'
        );
        mainLayers.forEach((el) => {
            el.style.transition = 'opacity 160ms ease-out, transform 200ms cubic-bezier(0.16, 1, 0.3, 1)';
            el.style.opacity = '0';
            el.style.transform = 'translateX(-12px)';
            el.style.pointerEvents = 'none';
        });

        const subview = document.createElement('div');
        subview.id = 'ys-card-subview';
        subview.className = 'ys-card-subview';
        subview.setAttribute('role', options.role || 'dialog');
        subview.setAttribute('aria-modal', 'true');
        subview.setAttribute('aria-label', title);

        const header = document.createElement('div');
        header.className = 'ys-subview-header';

        const backLabel = typeof ysT === 'function' ? ysT('btnBack') : '返回';
        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'ys-subview-back-btn';
        const backIcon = typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg('circle-arrow-left', 14) : '';
        backBtn.innerHTML = `${backIcon}<span>${backLabel}</span>`;

        const titleEl = document.createElement('div');
        titleEl.className = 'ys-subview-title';
        const titleIcon = options.icon && typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg(options.icon, 16) : '';
        titleEl.innerHTML = `${titleIcon}<span></span>`;
        titleEl.querySelector('span').textContent = title;

        header.append(backBtn, titleEl);

        const bodyWrap = document.createElement('div');
        bodyWrap.className = 'ys-subview-body';
        const contentBody = document.createElement('div');
        if (!options.scrollable && (!options.width || parseInt(options.width, 10) <= 460)) {
            Object.assign(contentBody.style, {
                maxWidth: '460px',
                margin: '0 auto',
                width: '100%',
            });
        }

        let closed = false;
        function syncCardHeight() {
            if (closed || !switcherCard.isConnected) return;
            const baseH = Number(switcherCard.dataset.ysBaseHeight) || Math.round(switcherCard.getBoundingClientRect().height);
            const headerH = header.getBoundingClientRect().height || 57;
            const bodyStyle = getComputedStyle(bodyWrap);
            const padY = (parseFloat(bodyStyle.paddingTop) || 20) + (parseFloat(bodyStyle.paddingBottom) || 24);
            const desired = Math.ceil(headerH + padY + contentBody.scrollHeight);
            const targetH = Math.max(180, Math.min(baseH, desired));
            switcherCard.style.minHeight = '0px';
            switcherCard.style.height = `${targetH}px`;
            switcherCard.style.marginBottom = `${Math.max(0, baseH - targetH)}px`;
        }

        function closeSubView() {
            if (closed) return;
            closed = true;
            if (window.__ysActiveSubViewClose === closeSubView) {
                window.__ysActiveSubViewClose = null;
            }
            if (switcherCard._ysSubViewResizeObserver) {
                switcherCard._ysSubViewResizeObserver.disconnect();
                switcherCard._ysSubViewResizeObserver = null;
            }
            const baseH = Number(switcherCard.dataset.ysBaseHeight);
            if (baseH) {
                switcherCard.style.height = `${baseH}px`;
                switcherCard.style.marginBottom = '0px';
            }
            subview.classList.remove('ys-subview-in');
            setTimeout(() => {
                if (subview.isConnected) subview.remove();
                if (!switcherCard.querySelector('#ys-card-subview')) {
                    mainLayers.forEach((el) => {
                        el.style.opacity = '';
                        el.style.transform = '';
                        el.style.pointerEvents = '';
                    });
                    const searchInput = document.getElementById('ys-search-input');
                    if (searchInput && searchInput.isConnected) searchInput.focus();
                }
            }, 180);
            switcherCard._ysHeightRestoreTimer = setTimeout(() => {
                switcherCard._ysHeightRestoreTimer = null;
                if (!switcherCard.isConnected || switcherCard.querySelector('#ys-card-subview')) return;
                switcherCard.style.height = 'min(620px, 80vh)';
                switcherCard.style.minHeight = switcherCard.dataset.ysPrevMinHeight || '';
                switcherCard.style.marginBottom = '';
                switcherCard.style.transition = switcherCard.dataset.ysPrevTransition || '';
                delete switcherCard.dataset.ysBaseHeight;
                delete switcherCard.dataset.ysPrevTransition;
                delete switcherCard.dataset.ysPrevMinHeight;
            }, 290);
        }

        window.__ysActiveSubViewClose = closeSubView;
        backBtn.addEventListener('click', closeSubView);

        renderContent(contentBody, closeSubView);
        bodyWrap.appendChild(contentBody);
        subview.append(header, bodyWrap);
        switcherCard.appendChild(subview);
        if (typeof ResizeObserver === 'function') {
            switcherCard._ysSubViewResizeObserver = new ResizeObserver(syncCardHeight);
            switcherCard._ysSubViewResizeObserver.observe(contentBody);
        }
        requestAnimationFrame(() => {
            subview.classList.add('ys-subview-in');
            syncCardHeight();
        });
        return;
    }

    const overlay = document.createElement('div');
    Object.assign(overlay.style, {
        position: 'fixed', inset: '0', zIndex: '2147483648',
        display: 'block',
        background: 'var(--ys-overlay-bg, rgba(0, 0, 0, 0.15))',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        opacity: '1',
    });

    const modal = document.createElement('div');
    Object.assign(modal.style, {
        background: 'var(--ys-card-bg, rgba(252, 252, 254, 0.85))',
        backdropFilter: 'var(--ys-glass-filter, saturate(180%) blur(12px))',
        WebkitBackdropFilter: 'var(--ys-glass-filter, saturate(180%) blur(12px))',
        border: 'none', borderRadius: '18px',
        boxShadow: 'var(--ys-card-shadow, 0 24px 48px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.8))',
        position: 'absolute',
        width: options.width || '320px',
        maxWidth: options.maxWidth || 'calc(100vw - 32px)',
        height: options.height || 'auto',
        maxHeight: options.maxHeight || 'calc(100vh - 32px)',
        boxSizing: 'border-box',
        padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px',
        overflow: 'hidden',
        transform: 'scale(0.95) translateY(10px)', transition: 'all 0.25s cubic-bezier(0.34,1.3,0.64,1)'
    });
    modal.setAttribute('role', options.role || 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', title);

    const header = document.createElement('div');
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'center';
    header.style.flexShrink = '0';
    const titleIconHtml = options.icon && typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg(options.icon, 16) : '';
    const closeIconHtml = typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg('x', 14) : '×';
    header.innerHTML = `
        <span style="display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:600;color:var(--ys-text-title, rgba(40,50,70,0.95));">${titleIconHtml}<span></span></span>
        <div class="ys-modal-close" style="cursor:pointer;width:24px;height:24px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:var(--ys-btn-bg, rgba(0,0,0,0.04));color:var(--ys-text-secondary, rgba(100,110,130,0.8));font-size:16px;line-height:1;transition:background 0.15s;">${closeIconHtml}</div>`;
    header.querySelector('span > span').textContent = title;

    modal.appendChild(header);

    const contentBody = document.createElement('div');
    if (options.scrollable) {
        contentBody.style.flex = '1';
        contentBody.style.minHeight = '0';
        contentBody.style.maxHeight = options.contentMaxHeight || 'calc(100vh - 104px)';
        contentBody.style.overflowY = 'auto';
        contentBody.style.overscrollBehavior = 'contain';
        contentBody.style.scrollbarWidth = 'thin';
        contentBody.style.scrollbarColor = 'var(--ys-divider) transparent';
        contentBody.style.WebkitOverflowScrolling = 'touch';
        contentBody.style.paddingRight = '6px';
    }
    renderContent(contentBody, close);
    modal.appendChild(contentBody);

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    const positionModal = () => {
        const margin = 16;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        // offset 尺寸不受入场 scale 影响，避免长弹窗动画结束后超出视口。
        const modalWidth = modal.offsetWidth;
        const modalHeight = modal.offsetHeight;
        const switcherCardEl = document.getElementById('ys-switcher-card');
        let centerX = vw / 2;
        let centerY = vh / 2;

        if (!options.centerInViewport && switcherCardEl && switcherCardEl.isConnected) {
            const cardRect = switcherCardEl.getBoundingClientRect();
            centerX = cardRect.left + (cardRect.width / 2);
            centerY = cardRect.top + (cardRect.height / 2);
        }

        const left = Math.max(margin, Math.min(vw - margin - modalWidth, centerX - (modalWidth / 2)));
        const top = Math.max(margin, Math.min(vh - margin - modalHeight, centerY - (modalHeight / 2)));
        modal.style.left = `${left}px`;
        modal.style.top = `${top}px`;
    };
    positionModal();
    window.addEventListener('resize', positionModal);
    const modalResizeObserver = typeof ResizeObserver === 'function'
        ? new ResizeObserver(positionModal)
        : null;
    modalResizeObserver?.observe(modal);

    const closeBtn = header.querySelector('.ys-modal-close');
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.background = 'var(--ys-btn-hover, rgba(0,0,0,0.08))');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.background = 'var(--ys-btn-bg, rgba(0,0,0,0.04))');
    closeBtn.addEventListener('click', close);
    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
    const stopOverlayScrollThrough = (event) => {
        if (options.scrollable && contentBody.contains(event.target)) return;
        event.preventDefault();
        event.stopPropagation();
    };
    overlay.addEventListener('wheel', stopOverlayScrollThrough, { passive: false });
    overlay.addEventListener('touchmove', stopOverlayScrollThrough, { passive: false });

    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        modal.style.transform = 'scale(1) translateY(0)';
        positionModal();
    });
    modal.addEventListener('transitionend', positionModal, { once: true });

    function close() {
        window.removeEventListener('resize', positionModal);
        modalResizeObserver?.disconnect();
        modal.style.transform = 'scale(0.95) translateY(10px)';
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 200);
    }
}

// 1. 修饰键设置弹窗
function showModifierSettingsModal() {
    openYsModal(ysT('modifierModalTitle'), (container) => {
        const render = () => {
            const keys = modifierKeysForPlatform();
            let html = `
                <div style="font-size:12px;color:var(--ys-text-secondary, rgba(100,110,130,0.85));margin-bottom:12px;line-height:1.5;">
                    ${ysT('modifierModalDesc')}
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;">
            `;
            keys.forEach((k) => {
                const isSel = k === modifierKey;
                html += `
                    <div data-key="${k}" class="ys-key-opt-modal" style="
                        display:flex;align-items:center;gap:10px; padding:10px 14px; border-radius:10px; cursor:pointer;
                        background:${isSel ? 'var(--ys-accent-bg)' : 'var(--ys-btn-bg)'};
                        border:1px solid ${isSel ? 'var(--ys-accent-hover)' : 'transparent'};
                        transition:all 0.15s;
                    ">
                        <div style="width:16px;height:16px;border-radius:50%;border:1.5px solid ${isSel ? 'var(--ys-accent)' : 'var(--ys-text-muted)'}; background:${isSel ? 'var(--ys-accent)' : 'transparent'}; display:flex;align-items:center;justify-content:center;">
                            ${isSel ? '<div style="width:6px;height:6px;border-radius:50%;background:#fff;"></div>' : ''}
                        </div>
                        <span style="font-size:13px; color:${isSel ? 'var(--ys-accent-text)' : 'var(--ys-text-primary)'}; font-weight:${isSel ? '600' : '500'}">${MOD_LABELS[k]}</span>
                    </div>
                `;
            });
            html += `</div>`;
            container.innerHTML = html;

            container.querySelectorAll('.ys-key-opt-modal').forEach((el) => {
                el.addEventListener('mouseenter', () => {
                    if (el.dataset.key !== modifierKey) el.style.background = 'var(--ys-btn-hover)';
                });
                el.addEventListener('mouseleave', () => {
                    if (el.dataset.key !== modifierKey) el.style.background = 'var(--ys-btn-bg)';
                });
                el.addEventListener('click', () => {
                    modifierKey = el.dataset.key;
                    chrome.storage.local.set({ modifierKey });
                    render();
                });
            });
        };
        render();
    }, { icon: 'keyboard' });
}

// 2. API Key 设置弹窗
function showApiKeyModal() {
    openYsModal(ysT('apiKeyModalTitle'), (container, close) => {
        container.innerHTML = `
            <div style="font-size:12px;color:var(--ys-text-secondary, rgba(100,110,130,0.85));line-height:1.5;margin-bottom:12px;">
                ${ysT('apiKeyModalBody')}
            </div>
            <div style="position:relative;margin-bottom:16px;">
                <input type="password" id="ys-apikey-input" placeholder="sk-..." autocomplete="off" style="
                    width:100%; padding:10px 44px 10px 14px; border-radius:8px;
                    border:1px solid var(--ys-search-border, rgba(0,0,0,0.15)); background:var(--ys-search-bg, rgba(255,255,255,0.6));
                    color:var(--ys-text-primary, rgba(40,50,70,0.9)); font-size:13px; outline:none; box-sizing:border-box;
                    box-shadow:inset 0 1px 2px rgba(0,0,0,0.02); transition:border-color 0.2s;
                ">
                <button id="ys-apikey-visibility-toggle" type="button" title="${ysT('apiKeyShowTitle')}" style="
                    position:absolute; right:8px; top:50%; transform:translateY(-50%);
                    width:28px; height:28px; border:none; border-radius:7px;
                    background:var(--ys-btn-bg, rgba(0,0,0,0.04)); cursor:pointer;
                    display:flex; align-items:center; justify-content:center;
                    line-height:1; transition:background 0.15s;
                ">${typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg('eye-off', 15) : ''}</button>
            </div>
            <div style="display:flex; justify-content:flex-end; gap:8px;">
                <button id="ys-apikey-cancel" style="padding:7px 16px; border-radius:8px; border:1px solid var(--ys-btn-border, rgba(0,0,0,0.1)); background:var(--ys-btn-bg, rgba(255,255,255,0.5)); cursor:pointer; font-size:13px; color:var(--ys-text-primary, rgba(60,70,80,0.9)); font-weight:500; transition:background 0.15s;">${ysT('btnCancel')}</button>
                <button id="ys-apikey-save" style="padding:7px 16px; border-radius:8px; border:1px solid var(--ys-accent-hover); background:var(--ys-accent); color:#ffffff; cursor:pointer; font-size:13px; font-weight:600; transition:background 0.15s, box-shadow 0.15s; box-shadow:0 2px 6px var(--ys-accent-bg);">${ysT('btnSave')}</button>
            </div>
        `;

        const input = container.querySelector('#ys-apikey-input');
        const visibilityBtn = container.querySelector('#ys-apikey-visibility-toggle');

        input.addEventListener('focus', () => {
            input.style.borderColor = 'var(--ys-search-focus-border, rgba(80,110,220,0.5))';
            input.style.boxShadow = 'var(--ys-search-focus-shadow, inset 0 1px 2px rgba(0,0,0,0.02))';
        });
        input.addEventListener('blur', () => {
            input.style.borderColor = 'var(--ys-search-border, rgba(0,0,0,0.15))';
            input.style.boxShadow = 'inset 0 1px 2px rgba(0,0,0,0.02)';
        });

        visibilityBtn.addEventListener('mouseenter', () => visibilityBtn.style.background = 'var(--ys-btn-hover, rgba(0,0,0,0.08))');
        visibilityBtn.addEventListener('mouseleave', () => visibilityBtn.style.background = 'var(--ys-btn-bg, rgba(0,0,0,0.04))');
        visibilityBtn.addEventListener('click', () => {
            const showing = input.type === 'text';
            input.type = showing ? 'password' : 'text';
            if (typeof ysKubaiIconSvg === 'function') {
                visibilityBtn.innerHTML = ysKubaiIconSvg(showing ? 'eye-off' : 'eye', 15);
            }
            visibilityBtn.title = showing ? ysT('apiKeyShowTitle') : ysT('apiKeyHideTitle');
        });

        chrome.storage.local.get(['deepseekApiKey'], (res) => {
            if (res.deepseekApiKey) input.value = res.deepseekApiKey;
        });

        const cancelBtn = container.querySelector('#ys-apikey-cancel');
        cancelBtn.addEventListener('mouseenter', () => cancelBtn.style.background = 'var(--ys-btn-hover, rgba(0,0,0,0.05))');
        cancelBtn.addEventListener('mouseleave', () => cancelBtn.style.background = 'var(--ys-btn-bg, rgba(255,255,255,0.5))');
        cancelBtn.addEventListener('click', close);

        const saveBtn = container.querySelector('#ys-apikey-save');
        saveBtn.addEventListener('mouseenter', () => {
            saveBtn.style.background = 'var(--ys-accent)';
            saveBtn.style.color = '#ffffff';
            saveBtn.style.boxShadow = '0 4px 12px var(--ys-accent-bg)';
        });
        saveBtn.addEventListener('mouseleave', () => {
            saveBtn.style.background = 'var(--ys-accent)';
            saveBtn.style.color = '#ffffff';
            saveBtn.style.boxShadow = '0 2px 6px var(--ys-accent-bg)';
        });
        saveBtn.addEventListener('click', () => {
            const val = input.value.trim();
            chrome.storage.local.set({ deepseekApiKey: val }, () => {
                close();
            });
        });
    }, { icon: 'key-round' });
}

// ─── Floating Widget ──────────────────────────────────────────────────────────

let _ysFloatWidgetStorageHooked = false;

function initFloatingWidget() {
    ensureYsThemeStylesInjected();
    chrome.storage.local.get({ themeMode: 'light' }, (res) => {
        const normalizedThemeMode = ysNormalizeThemeMode(res.themeMode);
        ysApplyDataThemeAttr(normalizedThemeMode);
        if (res.themeMode !== normalizedThemeMode) {
            chrome.storage.local.set({ themeMode: normalizedThemeMode });
        }
    });
    if (!_ysFloatWidgetStorageHooked) {
        _ysFloatWidgetStorageHooked = true;
        chrome.storage.onChanged.addListener((changes) => {
            if (changes.showFloatingWidget) {
                const show = changes.showFloatingWidget.newValue !== false;
                const btn = document.getElementById('geek-float-btn');
                const panel = document.getElementById('geek-float-panel');
                if (btn) btn.style.display = show ? 'flex' : 'none';
                if (!show && panel) panel.style.display = 'none';
            }
            if (changes.themeMode) {
                ysApplyDataThemeAttr(changes.themeMode.newValue);
            }
        });
    }

    if (document.getElementById('geek-float-btn')) return;

    let snapEdge  = 'right';
    let posY      = Math.min(window.innerHeight * 0.45, window.innerHeight - 60);
    let panelOpen = false;
    let panelView = 'chart'; 

    const glass = (extra = {}) => Object.assign({
        background:     'var(--ys-card-bg, rgba(245, 245, 248, 0.18))',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border:         '1px solid var(--ys-card-border, rgba(255, 255, 255, 0.38))',
        boxShadow:      'var(--ys-card-shadow, 0 6px 24px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.5))',
    }, extra);

    const btn = document.createElement('div');
    btn.id = 'geek-float-btn';
    const floatChromeBorder = '1px solid var(--ys-accent-hover, rgba(110, 150, 235, 0.48))';
    Object.assign(btn.style, glass({
        position:       'fixed',
        width:          '38px',
        height:         '38px',
        borderRadius:   '11px',
        zIndex:         '2147483645',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        cursor:         'grab',
        userSelect:     'none',
        transition:     'box-shadow 0.2s, opacity 0.2s',
        opacity:        '0.72',
        border:         floatChromeBorder,
    }));

    btn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polyline points="1,14 5,8 9,11 13,4 17,7"
          stroke="var(--ys-accent, rgba(80,110,200,0.85))" stroke-width="1.8"
          stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <circle cx="5" cy="8" r="1.5" fill="var(--ys-accent, rgba(80,110,200,0.7))"/>
        <circle cx="9" cy="11" r="1.5" fill="var(--ys-accent, rgba(80,110,200,0.7))"/>
        <circle cx="13" cy="4" r="1.5" fill="var(--ys-accent, rgba(80,110,200,0.7))"/>
      </svg>`;

    btn.addEventListener('mouseenter', () => {
        if (!isDragging) { btn.style.opacity = '1'; btn.style.boxShadow = '0 8px 28px var(--ys-accent-bg, rgba(80,110,200,0.22)), inset 0 1px 0 rgba(255,255,255,0.5)'; }
    });
    btn.addEventListener('mouseleave', () => {
        if (!isDragging) { btn.style.opacity = '0.72'; btn.style.boxShadow = glass().boxShadow; }
    });

    const panel = document.createElement('div');
    panel.id = 'geek-float-panel';
    Object.assign(panel.style, glass({
        position:       'fixed',
        width:          '210px',
        borderRadius:   '14px',
        zIndex:         '2147483644',
        padding:        '14px 14px 10px',
        display:        'none',
        flexDirection:  'column',
        gap:            '6px',
        opacity:        '0',
        transform:      'scale(0.94)',
        transition:     'opacity 0.18s ease, transform 0.18s cubic-bezier(0.34,1.4,0.64,1)',
        fontFamily:     '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        pointerEvents:  'auto',
        /* 比毛玻璃 card 更不透明，避免浅色主题叠在深色网页上时正文与背景糊成一团 */
        background:     'var(--ys-settings-bg, var(--ys-card-bg))',
        boxShadow:      'var(--ys-settings-shadow, var(--ys-card-shadow))',
        border:         '1px solid var(--ys-accent-hover, rgba(110, 150, 235, 0.4))',
    }));

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    function applyPosition(animate) {
        btn.style.transition = animate
            ? 'right 0.25s cubic-bezier(0.34,1.4,0.64,1), left 0.25s cubic-bezier(0.34,1.4,0.64,1), top 0.25s cubic-bezier(0.34,1.4,0.64,1), box-shadow 0.2s, opacity 0.2s'
            : 'box-shadow 0.2s, opacity 0.2s';
        if (snapEdge === 'right') { btn.style.right = '12px'; btn.style.left = 'auto'; }
        else                      { btn.style.left  = '12px'; btn.style.right = 'auto'; }
        btn.style.top = posY + 'px';
        repositionPanel();
    }

    function repositionPanel() {
        if (!panelOpen) return;
        const panelH = panel.offsetHeight || 200;
        const clampedY = Math.max(8, Math.min(window.innerHeight - panelH - 8, posY));
        panel.style.top = clampedY + 'px';
        if (snapEdge === 'right') { panel.style.right = '58px'; panel.style.left = 'auto'; }
        else                      { panel.style.left  = '58px'; panel.style.right = 'auto'; }
    }

    applyPosition(false);

    chrome.storage.local.get(
        { showFloatingWidget: false, widgetPosY: null, widgetSnapEdge: null },
        (res) => {
            const isShow = res.showFloatingWidget !== false;
            btn.style.display = isShow ? 'flex' : 'none';
            if (!isShow) panel.style.display = 'none';

            if (res.widgetPosY != null) {
                posY = Math.max(8, Math.min(window.innerHeight - 46, res.widgetPosY));
            }
            if (res.widgetSnapEdge != null) {
                snapEdge = res.widgetSnapEdge;
            }
            applyPosition(false);
        }
    );

    let isDragging = false, moved = false, dragStartClientY = 0, dragStartPosY = 0;

    // mousemove / mouseup 之前全程挂在 document 上，鼠标随便动就跑回调。
    // 现在改成「按下时挂载，松开时摘除」，没拖动时浏览器零开销。
    const onDocMouseMove = (e) => {
        if (!isDragging) return;
        const dy = e.clientY - dragStartClientY;
        if (Math.abs(dy) > 3) moved = true;
        posY = Math.max(8, Math.min(window.innerHeight - 46, dragStartPosY + dy));
        if (e.clientX < window.innerWidth / 2) { snapEdge = 'left'; btn.style.left = Math.max(8, e.clientX - 19) + 'px'; btn.style.right = 'auto'; }
        else                                    { snapEdge = 'right'; btn.style.right = Math.max(8, window.innerWidth - e.clientX - 19) + 'px'; btn.style.left = 'auto'; }
        btn.style.top = posY + 'px';
        repositionPanel();
    };
    const onDocMouseUp = (e) => {
        if (!isDragging) return;
        isDragging = false; btn.style.cursor = 'grab';
        snapEdge = (e.clientX < window.innerWidth / 2) ? 'left' : 'right';
        applyPosition(true);
        chrome.storage.local.set({
            widgetPosY: posY,
            widgetSnapEdge: snapEdge,
        });
        document.removeEventListener('mousemove', onDocMouseMove);
        document.removeEventListener('mouseup', onDocMouseUp);
    };

    btn.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        isDragging = true; moved = false;
        dragStartClientY = e.clientY; dragStartPosY = posY;
        btn.style.cursor = 'grabbing'; btn.style.transition = 'none'; btn.style.opacity = '1';
        document.addEventListener('mousemove', onDocMouseMove);
        document.addEventListener('mouseup', onDocMouseUp);
        e.preventDefault();
    });

    btn.addEventListener('click', () => {
        if (moved) { moved = false; return; }
        panelOpen ? closePanel() : openPanel();
    });

    // 关闭浮窗的 outside-click：之前在捕获阶段常驻全局监听，每次 mousedown 都进。
    // 现在只在 panel 实际打开后才绑定，关闭时立刻摘掉。
    // 监听器本体定义在下面 openPanel / closePanel 中使用。

    const onOutsidePanelMouseDown = (e) => {
        if (panelOpen && !panel.contains(e.target) && e.target !== btn) closePanel();
    };

    function openPanel() {
        panelOpen = true;
        panelView = 'chart';
        renderChartView();
        panel.style.display = 'flex';
        repositionPanel();
        requestAnimationFrame(() => {
            panel.style.opacity = '1';
            panel.style.transform = 'scale(1)';
        });
        document.addEventListener('mousedown', onOutsidePanelMouseDown, true);
    }

    function closePanel() {
        panelOpen = false;
        panel.style.opacity = '0';
        panel.style.transform = 'scale(0.94)';
        setTimeout(() => { if (!panelOpen) panel.style.display = 'none'; }, 180);
        document.removeEventListener('mousedown', onOutsidePanelMouseDown, true);
    }

    function renderChartView() {
        panel.innerHTML = `<div style="font-size:11px;color:var(--ys-text-muted);text-align:center;padding:12px 0;">${ysT('statsLoading')}</div>`;
        ysRuntimeSendMessageRetry({ action: 'get_daily_stats' }, {}, (response, err) => {
            const dailyStats = (!err && response && response.dailyStats) ? response.dailyStats : {};
            buildChartContent(dailyStats);
            repositionPanel();
        });
    }

    function buildChartContent(dailyStats) {
        const days = [];
        for (let i = 4; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const key   = d.toISOString().slice(0, 10);
            const label = `${d.getMonth() + 1}/${d.getDate()}`;
            days.push({ key, label, count: dailyStats[key] || 0, isToday: i === 0 });
        }
        const total5     = days.reduce((s, d) => s + d.count, 0);
        const todayCount = days[4].count;

        const modRaw = MOD_LABELS[modifierKey] || '';
        const modParts = String(modRaw).split(/\s+/);
        const modShort = modParts.length > 1 ? modParts[modParts.length - 1] : modRaw;

        panel.innerHTML = `
          <div style="display:flex;justify-content:center;align-items:center;margin-bottom:4px;">
            <span style="font-size:12px;font-weight:600;color:var(--ys-text-title);letter-spacing:0.01em;">${ysT('statsTitle5d')}</span>
          </div>
          <div style="text-align:center;font-size:10px;color:var(--ys-text-secondary);line-height:1.45;margin-bottom:8px;padding:0 4px;word-break:keep-all;">
            ${ysT('statsDoubleTapPanel', [modShort])}
          </div>
          <div style="display:flex;justify-content:center;align-items:center;width:100%;">
            ${buildSVGChart(days)}
          </div>
          <div style="display:flex;justify-content:center;align-items:center;gap:14px;margin-top:4px;">
            <span style="font-size:10px;color:var(--ys-text-secondary);">${ysT('statsToday')} <b style="font-size:13px;font-weight:700;color:var(--ys-accent)">${todayCount}</b> ${ysT('statsTimes')}</span>
            <div style="display:flex;align-items:center;gap:4px;">
              <span style="font-size:10px;color:var(--ys-text-secondary);">${ysT('statsFiveDaySum')}</span>
              <span style="font-size:13px;font-weight:700;color:var(--ys-accent);">${total5}</span>
              <span style="font-size:10px;color:var(--ys-text-secondary);">${ysT('statsTimes')}</span>
            </div>
          </div>`;
    }

    function renderSettingsView() {
        panelView = 'settings';
        const keys = modifierKeysForPlatform();

        panel.innerHTML = `
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
            <button id="ys-back-btn" style="
              background:none;border:none;cursor:pointer;padding:2px 4px 2px 0;
              display:flex;align-items:center;opacity:0.55;transition:opacity 0.15s;
            ">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 3L5 7L9 11" stroke="rgba(60,80,160,0.9)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <span style="font-size:12px;font-weight:600;color:rgba(60,70,110,0.85);">${ysT('floatSettingsTitle')}</span>
          </div>
          <div style="font-size:10px;color:rgba(120,130,160,0.6);margin-bottom:8px;line-height:1.5;">
            ${ysT('floatSettingsDesc')}
          </div>
          <div id="ys-key-options" style="display:flex;flex-direction:column;gap:5px;">
            ${keys.map(k => `
              <div data-key="${k}" class="ys-key-opt" style="
                display:flex;align-items:center;gap:8px;
                padding:7px 10px;border-radius:8px;cursor:pointer;
                transition:background 0.12s;
                background:${k === modifierKey ? 'rgba(80,110,200,0.15)' : 'rgba(0,0,0,0.0)'};
                border:1px solid ${k === modifierKey ? 'rgba(80,110,200,0.35)' : 'rgba(0,0,0,0)'};
              ">
                <div style="
                  width:14px;height:14px;border-radius:50%;
                  border:1.5px solid rgba(80,110,200,0.6);
                  background:${k === modifierKey ? 'rgba(80,110,200,0.8)' : 'transparent'};
                  flex-shrink:0;display:flex;align-items:center;justify-content:center;
                ">
                  ${k === modifierKey ? '<div style="width:5px;height:5px;border-radius:50%;background:white"></div>' : ''}
                </div>
                <span style="font-size:12px;color:rgba(60,75,120,0.85);font-weight:${k === modifierKey ? '600' : '400'};">
                  ${MOD_LABELS[k]}
                </span>
              </div>`).join('')}
          </div>`;

        repositionPanel();

        panel.querySelector('#ys-back-btn').addEventListener('mouseenter', e => e.currentTarget.style.opacity = '1');
        panel.querySelector('#ys-back-btn').addEventListener('mouseleave', e => e.currentTarget.style.opacity = '0.55');
        panel.querySelector('#ys-back-btn').addEventListener('click', (e) => { e.stopPropagation(); renderChartView(); });

        panel.querySelectorAll('.ys-key-opt').forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (el.dataset.key !== modifierKey) el.style.background = 'rgba(80,110,200,0.06)';
            });
            el.addEventListener('mouseleave', () => {
                if (el.dataset.key !== modifierKey) el.style.background = 'transparent';
            });
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                modifierKey = el.dataset.key;
                chrome.storage.local.set({ modifierKey });
                renderSettingsView(); 
            });
        });
    }

    function buildSVGChart(days) {
        if (!Array.isArray(days) || days.length === 0) return '';
        const W = 182, H = 92, padL = 14, padR = 14, padT = 10, padB = 22;
        const cW = W - padL - padR, cH = H - padT - padB;
        const counts = days.map(d => d.count);
        const maxVal = Math.max(...counts, 1);
        const divisor = days.length > 1 ? (days.length - 1) : 1;
        const pts = days.map((d, i) => ({
            x: padL + (i / divisor) * cW,
            y: padT + (1 - d.count / maxVal) * cH, ...d
        }));

        function smooth(points) {
            let path = `M${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
            for (let i = 1; i < points.length; i++) {
                const p = points[i - 1], c = points[i], cpx = (p.x + c.x) / 2;
                path += ` C${cpx.toFixed(1)},${p.y.toFixed(1)} ${cpx.toFixed(1)},${c.y.toFixed(1)} ${c.x.toFixed(1)},${c.y.toFixed(1)}`;
            }
            return path;
        }

        const linePath = smooth(pts);
        const fp = pts[0], lp = pts[pts.length - 1];
        const areaPath = linePath + ` L${lp.x.toFixed(1)},${(padT + cH).toFixed(1)} L${fp.x.toFixed(1)},${(padT + cH).toFixed(1)} Z`;
        const maxCount = Math.max(...counts);

        const dots = pts.map((p, i) => {
            const today = i === pts.length - 1;
            return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${today ? 3.5 : 2.5}"
              fill="var(--ys-accent)" opacity="${today ? '0.95' : '0.65'}"
              stroke="var(--ys-settings-bg, var(--ys-card-bg))" stroke-width="1.5"/>`;
        }).join('');

        const labels = pts.map((p, i) => {
            const today = i === pts.length - 1;
            const isMax = p.count === maxCount && maxCount > 0;
            if (!today && !isMax) return '';
            return `<text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle"
              font-size="8.5" font-weight="600" fill="var(--ys-text-primary)">${p.count}</text>`;
        }).join('');

        const xLabels = pts.map((p, i) => {
            const today = i === pts.length - 1;
            return `<text x="${p.x.toFixed(1)}" y="${H - 4}" text-anchor="middle"
              font-size="9" fill="${today ? 'var(--ys-accent)' : 'var(--ys-text-secondary)'}"
              font-weight="${today ? '600' : '400'}">${p.label}</text>`;
        }).join('');

        const yTicks = [0, 0.5, 1].map(t => {
            const y = padT + (1 - t) * cH;
            return `<line x1="${padL - 3}" y1="${y.toFixed(1)}" x2="${padL}" y2="${y.toFixed(1)}" stroke="var(--ys-divider)" stroke-width="1"/>
                    <text x="${padL - 5}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="8" fill="var(--ys-text-muted)">${Math.round(t * maxVal)}</text>`;
        }).join('');

        return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;display:block;margin:0 auto;max-width:100%;">
          <defs>
            <linearGradient id="gkAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--ys-accent)" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="var(--ys-accent)" stop-opacity="0"/>
            </linearGradient>
            <filter id="gkGlow"><feGaussianBlur stdDeviation="1.5" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + cH}" stroke="var(--ys-divider)" stroke-width="1"/>
          <line x1="${padL}" y1="${padT + cH}" x2="${W - padR}" y2="${padT + cH}" stroke="var(--ys-divider)" stroke-width="1"/>
          <line x1="${padL}" y1="${(padT + cH * 0.5).toFixed(1)}" x2="${W - padR}" y2="${(padT + cH * 0.5).toFixed(1)}"
            stroke="var(--ys-divider)" stroke-width="1" stroke-dasharray="3,3" opacity="0.5"/>
          ${yTicks}
          <path d="${areaPath}" fill="url(#gkAreaGrad)"/>
          <path d="${linePath}" fill="none" stroke="var(--ys-accent)" stroke-opacity="0.9" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round" filter="url(#gkGlow)"/>
          ${labels}${dots}${xLabels}
        </svg>`;
    }

    chrome.storage.onChanged.addListener((changes) => {
        if (!changes.modifierKey) return;
        if (!panelOpen || panelView !== 'chart') return;
        renderChartView();
    });
}


// ─── 全局事件监听 ─────────────────────────────────────────────────────────────

// 双击关闭标签
document.addEventListener('dblclick', function(event) {
    if (isModHeld(event)) {
        event.preventDefault();
        // 扩展更新/禁用后旧 content script 仍存活，runtime 失效会同步抛错
        try {
            chrome.runtime.sendMessage({ action: "close_and_toast" });
        } catch (_) { /* Extension context invalidated，忽略 */ }
        // 埋点：用户首次成功触发「修饰键 + 双击关闭」手势 → 只上报一次，用于算激活率
        ysRuntimeSendMessageRetry(
            { action: 'track_event', feature: 'first_close', kind: 'first_use' },
            { maxRetries: 1 },
            () => {},
        );
    }
});

// 双击修饰键呼出切换面板
let lastModPressTime = 0;
const DOUBLE_PRESS_DELAY = 300;

// 节流逻辑在 background 全局做（按 windowId 跨标签共享 45s 冷却 + in-flight 复用）。
// content 侧只管发；后台决定是否真的去打 AI。
function trySilentAiPrewarm() {
    ysRuntimeSendMessageRetry({ action: 'prewarm_ai_current_window' }, { maxRetries: 2 }, () => {});
}

/** ✨ 呼出面板累计 30 次后弹出一次好评/反馈引导（关闭后永久不再打扰） */
function checkAndShowFeedbackFlyout() {
    if (window.top !== window.self) return;
    const FLYOUT_ID = 'ys-feedback-flyout';
    if (document.getElementById(FLYOUT_ID)) return;

    const STORAGE_KEY_COUNT = 'ysCallCountForFeedback';
    const STORAGE_KEY_DISMISSED = 'ysFeedbackDismissed';
    const TRIGGER_COUNT = 30;

    chrome.storage.local.get([STORAGE_KEY_COUNT, STORAGE_KEY_DISMISSED], (res) => {
        if (res && res[STORAGE_KEY_DISMISSED]) return;
        const nextCount = (Number(res && res[STORAGE_KEY_COUNT]) || 0) + 1;
        chrome.storage.local.set({ [STORAGE_KEY_COUNT]: nextCount }, () => {
            if (nextCount === TRIGGER_COUNT) {
                renderFeedbackFlyout(FLYOUT_ID, STORAGE_KEY_DISMISSED);
            }
        });
    });
}

function renderFeedbackFlyout(id, dismissedKey) {
    if (window.top !== window.self) return;
    const flyout = document.createElement('div');
    flyout.id = id;
    Object.assign(flyout.style, {
        position: 'fixed',
        right: '24px',
        bottom: '24px',
        zIndex: '2147483647',
        width: '292px',
        padding: '14px 14px 12px',
        borderRadius: '16px',
        background: 'var(--ys-card-bg, rgba(252, 252, 254, 0.82))',
        backdropFilter: 'var(--ys-glass-filter, saturate(180%) blur(12px))',
        WebkitBackdropFilter: 'var(--ys-glass-filter, saturate(180%) blur(12px))',
        border: 'none',
        boxShadow: 'var(--ys-card-shadow, 0 12px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.52))',
        color: 'var(--ys-text-primary, rgba(45, 55, 78, 0.92))',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        opacity: '0',
        transform: 'translateY(14px)',
        transition: 'opacity 0.28s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
        boxSizing: 'border-box',
    });

    flyout.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
        <div style="display:inline-flex;align-items:center;gap:7px;font-size:14px;font-weight:700;letter-spacing:0.01em;color:var(--ys-text-title, rgba(35,45,70,0.95));">${typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg('thumbs-up', 16) : ''}<span>${ysT('feedbackFlyoutTitle')}</span></div>
        <button id="ys-feedback-close" type="button" style="
          border:none;background:var(--ys-btn-bg, transparent);cursor:pointer;
          width:20px;height:20px;border-radius:6px;line-height:1;
          color:var(--ys-text-muted, rgba(95,105,125,0.55));font-size:16px;padding:0;flex-shrink:0;
          transition:background 0.15s ease;
        ">×</button>
      </div>
      <div style="margin-top:8px;font-size:12px;line-height:1.62;color:var(--ys-text-secondary, rgba(58,68,90,0.86));">
        ${ysT('feedbackFlyoutBody1')}
        <div style="margin-top:8px;">${ysT('feedbackFlyoutBody2')}</div>
        <a href="mailto:xujianjun1995@gmail.com" style="margin-top:3px;display:inline-block;color:var(--ys-accent, rgba(80,110,220,0.95));text-decoration:none;font-weight:600;">xujianjun1995@gmail.com</a>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button id="ys-feedback-review" type="button" style="
          flex:1;border:none;border-radius:9px;padding:7px 8px;cursor:pointer;
          background:var(--ys-accent, rgba(80,110,220,0.9));color:#ffffff;font-size:12px;font-weight:600;
          box-shadow:0 3px 10px var(--ys-accent-bg, rgba(80,110,220,0.22));
          transition:background 0.15s ease;
        ">${ysT('feedbackReviewBtn')}</button>
      </div>
    `;

    document.body.appendChild(flyout);
    requestAnimationFrame(() => {
        flyout.style.opacity = '1';
        flyout.style.transform = 'translateY(0)';
    });

    const closeFlyout = () => {
        chrome.storage.local.set({ [dismissedKey]: true });
        flyout.style.opacity = '0';
        flyout.style.transform = 'translateY(14px)';
        setTimeout(() => {
            if (flyout.isConnected) flyout.remove();
        }, 360);
    };

    const closeBtn = flyout.querySelector('#ys-feedback-close');
    if (closeBtn) {
        closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = 'var(--ys-btn-hover, rgba(0,0,0,0.08))'; });
        closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = 'var(--ys-btn-bg, transparent)'; });
        closeBtn.addEventListener('click', closeFlyout);
    }

    const reviewBtn = flyout.querySelector('#ys-feedback-review');
    if (reviewBtn) {
        reviewBtn.addEventListener('mouseenter', () => {
            reviewBtn.style.background = 'var(--ys-accent)';
            reviewBtn.style.color = '#ffffff';
        });
        reviewBtn.addEventListener('mouseleave', () => {
            reviewBtn.style.background = 'var(--ys-accent, rgba(80,110,220,0.9))';
            reviewBtn.style.color = '#ffffff';
        });
        reviewBtn.addEventListener('click', () => {
            const storeUrl =
                'https://chromewebstore.google.com/detail/%E6%A0%87%E7%AD%BE%E9%A1%B5ai%E8%87%AA%E5%8A%A8%E5%88%86%E7%BB%84%E8%B7%A8%E7%AA%97%E5%8F%A3%E7%AE%A1%E7%90%86%E5%BF%AB%E9%80%9F%E5%88%87%E6%8D%A2%E5%8F%8C%E5%87%BB%E5%85%B3%E9%97%AD%E6%99%BA%E8%83%BD%E8%AF%AD/ggdplmigmgopdecjadbgakofifnonacb';
            window.open(storeUrl, '_blank');
            closeFlyout();
        });
    }
}

document.addEventListener('keydown', function(event) {
    if (event.repeat) return;
    const SWITCH_TOAST_MS = 2800;

    // 修饰键 + E：捕获阶段优先拦截（仅单一修饰键按下时触发，避免 Cmd+Shift+E 等组合键误触）
    if (isOnlyModHeld(event) && event.code === 'KeyE') {
        // E 是非修饰键，无论是否拦截都先打断「双击修饰键」序列
        lastModPressTime = 0;
        event.preventDefault();
        event.stopPropagation();
        if (typeof hideSwitcher === 'function' && typeof switcherVisible !== 'undefined' && switcherVisible) {
            hideSwitcher();
        }
        ysRuntimeSendMessageRetry({ action: 'switch_to_last_tab' }, { maxRetries: 3 }, (res, err) => {
            if (err) {
                showYsMessageToast(ysT('toastSwitchFailed', [err]), SWITCH_TOAST_MS);
                return;
            }
            if (res && res.success) {
                // 成功提示已改为在目标标签页弹出（background -> show_message_toast）
            } else if (res && res.reason === 'no_last') {
                showYsMessageToast(ysT('toastNoPrevTab'), SWITCH_TOAST_MS);
            } else if (res && res.reason === 'gone') {
                showYsMessageToast(ysT('toastPrevTabClosed'), SWITCH_TOAST_MS);
            } else {
                showYsMessageToast(ysT('toastPrevTabUnknown'), SWITCH_TOAST_MS);
            }
        });
        return;
    }

    const activeElement = document.activeElement;
    const isDomainNameEditing = !!activeElement
        && activeElement.classList
        && activeElement.classList.contains('ys-domain-name-input');
    if (
        event.key === 'Escape'
        && typeof switcherVisible !== 'undefined'
        && switcherVisible
        && !isDomainNameEditing
    ) {
        if (typeof window.__ysActiveSubViewClose === 'function') {
            window.__ysActiveSubViewClose();
            return;
        }
        if (typeof hideSwitcher === 'function') hideSwitcher();
        return;
    }

    if (event.key === MOD_EVENT_KEY[modifierKey]) {
        const now = Date.now();
        if (now - lastModPressTime < DOUBLE_PRESS_DELAY) {
            // 触发双击
            event.preventDefault();

            if (typeof switcherVisible === 'undefined' || !switcherVisible) {
                // 双击确认后再预热：避免单按 Cmd+S/C/V 等组合键时被误触发，
                // 进而把免费 AI 配额（10 次/天）偷偷烧掉。
                trySilentAiPrewarm();
                ysRuntimeSendMessageRetry({ action: 'get_tabs' }, {}, (res, err) => {
                    if (err) {
                        showYsMessageToast(
                            ysT('toastExtensionBusy'),
                            4200,
                        );
                        return;
                    }
                    if (!res || !res.tabs || res.tabs.length === 0) return;
                    showSwitcher(res.tabs, false, res.currentWindowId);
                    if (typeof initSwitcherHighlight === 'function') initSwitcherHighlight();
                    checkAndShowFeedbackFlyout();
                    // 埋点：用户首次成功双击修饰键唤出面板 → 只上报一次，用于算激活率
                    ysRuntimeSendMessageRetry(
                        { action: 'track_event', feature: 'first_switcher_open', kind: 'first_use' },
                        { maxRetries: 1 },
                        () => {},
                    );
                });
            } else {
                if (typeof hideSwitcher === 'function') hideSwitcher();
            }
            lastModPressTime = 0;
        } else {
            lastModPressTime = now;
        }
    } else if (event.key && !['Meta', 'Control', 'Alt', 'Shift', 'AltGraph', 'CapsLock'].includes(event.key)) {
        // 按下非修饰键（如 Cmd+S 里的 S）→ 打断「双击修饰键」序列，
        // 避免连续做两次组合键操作时，两个修饰键 keydown 被误判为双击
        lastModPressTime = 0;
    }
}, true);

// 来自 background 的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'show_toast') {
        showToast(request.count);
    } else if (request.action === 'show_message_toast') {
        showYsMessageToast(request.message || 'YesSir', Number(request.durationMs) || 2800);
    } else if (request.action === 'refresh_category_bar') {
        if (typeof window.__ysRefreshCategoryBar === 'function') {
            window.__ysRefreshCategoryBar();
        }
    } else if (request.action === 'pinned_tab_removed') {
        if (typeof window.__ysRemovePinnedTab === 'function') {
            window.__ysRemovePinnedTab(request.tabId);
        }
    } else if (request.action === 'force_hide_switcher') {
        if (typeof hideSwitcher === 'function' && typeof switcherVisible !== 'undefined' && switcherVisible) {
            hideSwitcher();
        }
    } else if (request.action === 'toggle_switcher') {
        if (typeof switcherVisible !== 'undefined' && switcherVisible) {
            if (typeof hideSwitcher === 'function') hideSwitcher();
        } else if (request.tabs && request.tabs.length > 0) {
            showSwitcher(request.tabs, false, request.currentWindowId);
            if (typeof initSwitcherHighlight === 'function') initSwitcherHighlight();
        }
    } else if (request.action === 'get_page_meta') {
        // 仅在 AI 分组遇到「模糊标题」时被调用，返回 meta 描述辅助 LLM 判断
        const pick = (sel) => {
            const el = document.querySelector(sel);
            return el && el.content ? String(el.content).trim() : '';
        };
        const description = pick('meta[name="description"]')
            || pick('meta[property="og:description"]')
            || pick('meta[name="twitter:description"]')
            || '';
        const ogTitle = pick('meta[property="og:title"]') || '';
        sendResponse({
            description: description.slice(0, 280),
            ogTitle: ogTitle.slice(0, 120),
        });
        return false;
    }
});


// ─── 新手引导 ──────────────────────────────────────────────────────────────────

/**
 * 安装后首次访问 http 页面时触发引导；background 在 install 事件里写入 ysOnboardingPending。
 * 永久消除：用户点击 × 或成功触发任意手势（storage onChanged 监听 ysFirstUseReported）。
 */
function checkAndShowOnboarding() {
    if (window.top !== window.self) return;
    if (!/^https?:$/.test(location.protocol)) return;
    const PENDING_KEY = 'ysOnboardingPending';
    const DISMISSED_KEY = 'ysOnboardingDismissed';
    chrome.storage.local.get([PENDING_KEY, DISMISSED_KEY, 'modifierKey'], (res) => {
        if (!res[PENDING_KEY] || res[DISMISSED_KEY]) return;
        // 消费待展示标记（只展示一次）
        chrome.storage.local.set({ [PENDING_KEY]: false });
        const modKey = normalizeStoredModifierKey(res.modifierKey);
        const modLabel = MOD_LABELS[modKey] || modKey;
        // 埋点：新装用户的新手引导展示了一次（激活漏斗 install → 看到引导 → 用功能）
        ysRuntimeSendMessageRetry(
            { action: 'track_event', feature: 'onboarding_shown' },
            { maxRetries: 1 },
            () => {},
        );
        showYsOnboarding(modLabel, DISMISSED_KEY);
    });
}

function showYsOnboarding(modLabel, dismissedKey) {
    if (document.getElementById('ys-onboarding')) return;
    ensureYsThemeStylesInjected();

    const widget = document.createElement('div');
    widget.id = 'ys-onboarding';
    Object.assign(widget.style, {
        position:             'fixed',
        right:                '24px',
        bottom:               '24px',
        zIndex:               '2147483647',
        width:                '292px',
        padding:              '14px 14px 12px',
        borderRadius:         '16px',
        background:           'var(--ys-card-bg, rgba(252, 252, 254, 0.82))',
        backdropFilter:       'var(--ys-glass-filter, saturate(180%) blur(12px))',
        WebkitBackdropFilter: 'var(--ys-glass-filter, saturate(180%) blur(12px))',
        border:               'none',
        boxShadow:            'var(--ys-card-shadow, 0 12px 32px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.52))',
        color:                'var(--ys-text-primary, rgba(45, 55, 78, 0.92))',
        fontFamily:           '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        opacity:              '1',
        transform:            'translateY(10px)',
        transition:           'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
        boxSizing:            'border-box',
    });

    const obIcon = (name, size = 16) => (typeof ysKubaiIconSvg === 'function' ? ysKubaiIconSvg(name, size) : '');
    const modKeyHtml = `<kbd class="ys-kbd">${ysEscapeHtml(modLabel)}</kbd>`;
    const aiGroupHtml = `<span class="ys-top-primary-btn" style="height:19px;padding:0 6px;gap:3px;font-size:10.5px;vertical-align:middle;pointer-events:none;">${obIcon('sparkles', 11)}${ysEscapeHtml(ysT('btnAiGroup'))}</span>`;
    widget.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:10px;">
            <div style="display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;letter-spacing:0.01em;color:var(--ys-text-title,rgba(35,45,70,0.95));">${obIcon('book-open')}<span>${ysT('onboardingTitle')}</span></div>
            <button id="ys-ob-x" type="button" style="border:none;background:var(--ys-btn-bg,rgba(0,0,0,0.04));cursor:pointer;width:20px;height:20px;border-radius:6px;line-height:1;color:var(--ys-text-muted,rgba(95,105,125,0.55));font-size:16px;padding:0;flex-shrink:0;transition:background 0.15s;">×</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:7px;">
            <div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--ys-btn-bg,rgba(0,0,0,0.04));">
                <span style="width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${obIcon('keyboard')}</span>
                <div style="font-size:12px;color:var(--ys-text-primary);line-height:1.5;">${ysT('onboardingOpen', [modKeyHtml])}</div>
            </div>
            <div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--ys-btn-bg,rgba(0,0,0,0.04));">
                <span style="width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${obIcon('mouse-pointer-click')}</span>
                <div style="font-size:12px;color:var(--ys-text-primary);line-height:1.5;">${ysT('onboardingClose', [modKeyHtml])}</div>
            </div>
            <div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--ys-btn-bg,rgba(0,0,0,0.04));">
                <span style="width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${obIcon('folders')}</span>
                <div style="font-size:12px;color:var(--ys-text-primary);line-height:1.5;">${ysT('onboardingAiGroup', [aiGroupHtml])}</div>
            </div>
            <div style="display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:9px;background:var(--ys-btn-bg,rgba(0,0,0,0.04));">
                <span style="width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">${obIcon('pin')}</span>
                <div style="font-size:12px;color:var(--ys-text-primary);line-height:1.5;">${ysT('onboardingPin')}</div>
            </div>
        </div>
    `;

    document.body.appendChild(widget);
    if (typeof window.__ysShowPinDragGuide === 'function') {
        window.__ysShowPinDragGuide(false);
    }
    requestAnimationFrame(() => {
        widget.style.opacity = '1';
        widget.style.transform = 'translateY(0)';
    });

    const dismiss = () => {
        // 埋点：用户主动点 × 关闭引导（漏斗：看到引导后多少人直接关掉）
        ysRuntimeSendMessageRetry(
            { action: 'track_event', feature: 'onboarding_dismissed' },
            { maxRetries: 1 },
            () => {},
        );
        if (dismissedKey) chrome.storage.local.set({ [dismissedKey]: true });
        widget.style.opacity = '0';
        widget.style.transform = 'translateY(14px)';
        setTimeout(() => { if (widget.isConnected) widget.remove(); }, 360);
    };

    const closeBtn = widget.querySelector('#ys-ob-x');
    if (closeBtn) {
        closeBtn.addEventListener('mouseenter', () => { closeBtn.style.background = 'var(--ys-btn-hover,rgba(0,0,0,0.08))'; });
        closeBtn.addEventListener('mouseleave', () => { closeBtn.style.background = 'var(--ys-btn-bg,rgba(0,0,0,0.04))'; });
        closeBtn.addEventListener('click', dismiss);
    }

    // 任意手势首次成功触发后自动消除
}

/**
 * 新版本上线后：首次打开标签页弹引导，3 天后再弹一次。
 * storage key: ysPostUpdateOnboarding
 *   'pending'            → 刚更新，还没弹过
 *   { firstShownAt: ts } → 第一次已弹，等 3 天
 *   (不存在)             → 已完成，不再触发
 */
function checkAndShowPostUpdateOnboarding() {
    if (window.top !== window.self) return;
    if (!/^https?:$/.test(location.protocol)) return;
    const KEY = 'ysPostUpdateOnboarding';
    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    chrome.storage.local.get([KEY, 'modifierKey'], (res) => {
        const state = res[KEY];
        if (!state) return;
        const modKey   = normalizeStoredModifierKey(res.modifierKey);
        const modLabel = MOD_LABELS[modKey] || modKey;
        if (state === 'pending') {
            // 第一次：立即弹，记录时间戳
            chrome.storage.local.set({ [KEY]: { firstShownAt: Date.now() } });
            showYsOnboarding(modLabel, null);
        } else if (state && typeof state === 'object' && state.firstShownAt) {
            if (Date.now() - state.firstShownAt >= THREE_DAYS) {
                // 3 天后：再弹一次，然后清掉
                chrome.storage.local.remove(KEY);
                showYsOnboarding(modLabel, null);
            }
        }
    });
}

// ─── Bootstrap ────────────────────────────────────────────────────────────────

function bootstrap() {
    // 统计浮窗暂时停用，保留完整实现以便后续恢复。
    // initFloatingWidget();
    // 不在页面加载时预热 AI：每开一个新标签都触发会把免费配额（10 次/天）瞬间打光。
    // 预热移到用户双击修饰键、确认要呼出面板的那一刻（见 keydown 监听）。
    checkAndShowOnboarding();
    checkAndShowPostUpdateOnboarding();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
} else {
    // 其余 content script（含 00-i18n）在同一次注入序列中稍后执行，推迟到下一 macrotask
    setTimeout(bootstrap, 0);
}
