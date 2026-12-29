window.__ModuleLoader__.load({
  id: 'dsh-acid-theme',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const PKG = 'dsh-acid-theme';
    const NS = 'acid.industrial';
    const CSS = __ACID_CSS__;

    const C = {
      bg: '#090C12',
      surface: '#0F141D',
      surface2: '#121923',
      surface3: '#161F2C',
      border: '#1A212E',
      acid: '#BFFF00',
      acidHover: '#D3FF52',
      cyan: '#00E5FF',
      red: '#FF2A4B',
      yellow: '#FFD200',
      text: '#E6ECF2',
      secondary: '#9BA8BA',
      muted: '#7A879C',
    };

    /* Flat token values; the registry needs both modes, so each value is
       repeated for light and dark. Dark-only behavior is enforced separately. */
    const RAW_TOKENS = {
      '--dsw-alias-bg-base': C.bg,
      '--dsw-alias-bg-document-preview': C.surface,
      '--dsw-alias-bg-document-selection': 'rgba(0,229,255,0.24)',
      '--dsw-alias-bg-layer-1': C.surface,
      '--dsw-alias-bg-layer-2': C.surface2,
      '--dsw-alias-bg-layer-3': C.surface3,
      '--dsw-alias-bg-mask-1': 'rgba(2,4,8,0.74)',
      '--dsw-alias-bg-mask-2': 'rgba(2,4,8,0.44)',
      '--dsw-alias-bg-mask-3': 'rgba(2,4,8,0.86)',
      '--dsw-alias-bg-mask-drop': 'rgba(9,12,18,0.88)',
      '--dsw-alias-bg-mask-photo': 'rgba(2,4,8,0.94)',
      '--dsw-alias-bg-module-platform': C.surface,
      '--dsw-alias-bg-multi-select': C.surface2,
      '--dsw-alias-bg-overlay': C.surface,
      '--dsw-alias-bg-skeleton': 'rgba(191,255,0,0.05)',
      '--dsw-alias-border-inverted': 'rgba(255,255,255,0.06)',
      '--dsw-alias-border-inverted2': 'rgba(255,255,255,0.08)',
      '--dsw-alias-border-l1': C.border,
      '--dsw-alias-border-l2': C.border,
      '--dsw-alias-border-l2-darkmode-thin': C.border,
      '--dsw-alias-border-l3': C.border,
      '--dsw-alias-border-l4': C.border,
      '--dsw-alias-border-selected': C.acid,
      '--dsw-alias-brand-primary': C.acid,
      '--dsw-alias-brand-primary-invert': C.bg,
      '--dsw-alias-brand-primary-new-colorprimary-new-color': C.acid,
      '--dsw-alias-brand-text': C.acid,
      '--dsw-alias-button-contrast-fill': C.text,
      '--dsw-alias-button-elevated-fill': C.surface,
      '--dsw-alias-button-floating-fill': C.surface,
      '--dsw-alias-button-floating-hover': C.surface2,
      '--dsw-alias-button-ghost-active-border': C.acid,
      '--dsw-alias-button-ghost-active-fill': C.surface2,
      '--dsw-alias-button-ghost-active-hover': C.surface3,
      '--dsw-alias-button-info-fill': C.cyan,
      '--dsw-alias-button-info-hover': '#66F0FF',
      '--dsw-alias-button-primary-dimmed': '#4D5A1A',
      '--dsw-alias-button-primary-fill': C.acid,
      '--dsw-alias-button-primary-hover': C.acidHover,
      '--dsw-alias-button-tool-bar-fill': 'rgba(255,255,255,0.08)',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(9,12,18,0.36)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(255,255,255,0.12)',
      '--dsw-alias-card-fill': C.surface,
      '--dsw-alias-card-fill-hover': C.surface2,
      '--dsw-alias-card-tile-fill': 'rgba(255,255,255,0.03)',
      '--dsw-alias-chart-messages': C.cyan,
      '--dsw-alias-chart-system': C.muted,
      '--dsw-alias-chart-tools': C.acid,
      '--dsw-alias-code-diff-added': 'rgba(0,229,255,0.14)',
      '--dsw-alias-code-diff-deleted': 'rgba(255,42,75,0.14)',
      '--dsw-alias-file-diff-added-bg': 'rgba(0,229,255,0.08)',
      '--dsw-alias-file-diff-added-gutter': 'rgba(0,229,255,0.04)',
      '--dsw-alias-file-diff-added-marker': C.cyan,
      '--dsw-alias-file-diff-deleted-bg': 'rgba(255,42,75,0.10)',
      '--dsw-alias-file-diff-deleted-gutter': 'rgba(255,42,75,0.05)',
      '--dsw-alias-file-diff-deleted-marker': C.red,
      '--dsw-alias-hovercard-bg': C.surface,
      '--dsw-alias-hovercard-label-primary': C.text,
      '--dsw-alias-hovercard-label-secondary': C.secondary,
      '--dsw-alias-hovercard-label-tertiary': C.muted,
      '--dsw-alias-hovercard-state-done': C.acid,
      '--dsw-alias-hovercard-state-error': C.red,
      '--dsw-alias-illustration-background': C.surface,
      '--dsw-alias-illustration-backing': C.surface2,
      '--dsw-alias-illustration-detail': '#2B3A50',
      '--dsw-alias-illustration-inset': C.surface2,
      '--dsw-alias-illustration-shadow': C.surface,
      '--dsw-alias-illustration-surface': C.surface2,
      '--dsw-alias-interactive-bg-active': 'rgba(191,255,0,0.12)',
      '--dsw-alias-interactive-bg-hover': 'rgba(255,255,255,0.06)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(0,229,255,0.14)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(255,42,75,0.14)',
      '--dsw-alias-interactive-bg-hover-solid': C.surface2,
      '--dsw-alias-json-tree-hover': 'rgba(255,255,255,0.04)',
      '--dsw-alias-json-tree-icon': C.muted,
      '--dsw-alias-json-tree-keyword': C.cyan,
      '--dsw-alias-json-tree-number': C.yellow,
      '--dsw-alias-json-tree-property': C.acid,
      '--dsw-alias-json-tree-punctuation': C.text,
      '--dsw-alias-json-tree-string': C.text,
      '--dsw-alias-label-caption': C.muted,
      '--dsw-alias-label-deep-diving': C.cyan,
      '--dsw-alias-label-deep-diving-shimmer': 'rgba(0,229,255,0.55)',
      '--dsw-alias-label-dimmed': '#4A5668',
      '--dsw-alias-label-document-preview': C.secondary,
      '--dsw-alias-label-on-color': C.bg,
      '--dsw-alias-label-primary': C.text,
      '--dsw-alias-label-primary-bluish': C.text,
      '--dsw-alias-label-primary-dimmed': C.secondary,
      '--dsw-alias-label-primary-foreground': C.bg,
      '--dsw-alias-label-primary-inverted': C.bg,
      '--dsw-alias-label-secondary': C.secondary,
      '--dsw-alias-label-shimmer': 'rgba(230,236,242,0.4)',
      '--dsw-alias-label-tertiary': C.muted,
      '--dsw-alias-link': C.acid,
      '--dsw-alias-markdown-citation': C.surface2,
      '--dsw-alias-markdown-code-block': '#0B1017',
      '--dsw-alias-markdown-code-block-banner': '#0D131C',
      '--dsw-alias-markdown-code-segment-selected': '#1A212E',
      '--dsw-alias-markdown-code-segment-unselected': C.surface,
      '--dsw-alias-markdown-inline-code': C.surface2,
      '--dsw-alias-markdown-placeholder': '#0B1017',
      '--dsw-alias-markdown-tag': C.border,
      '--dsw-alias-menu-group-header-fill': C.surface,
      '--dsw-alias-menu-icon': C.secondary,
      '--dsw-alias-scrollbar-bg-l1': C.border,
      '--dsw-alias-scrollbar-bg-l2': C.border,
      '--dsw-alias-scrollbar-hover-l1': '#2B394F',
      '--dsw-alias-scrollbar-hover-l2': '#2B394F',
      '--dsw-alias-state-business-primary': C.acid,
      '--dsw-alias-state-business-tertiary': '#1C2607',
      '--dsw-alias-state-done-primary': C.acid,
      '--dsw-alias-state-error-primary': C.red,
      '--dsw-alias-state-error-secondary': '#FF5C74',
      '--dsw-alias-state-idle-primary': C.muted,
      '--dsw-alias-state-success-primary': C.acid,
      '--dsw-alias-state-success-secondary': '#D3FF52',
      '--dsw-alias-state-success-tertiary': '#1C2607',
      '--dsw-alias-state-warn-label': C.yellow,
      '--dsw-alias-state-warn-primary': C.yellow,
      '--dsw-alias-state-warn-secondary': '#FFE04D',
      '--dsw-alias-state-warn-tertiary': '#2A2300',
      '--dsw-alias-switch-thumb': C.text,
      '--dsw-alias-toast-action': C.acid,
      '--dsw-alias-toast-bg': C.surface,
      '--dsw-alias-toast-label': C.text,
      '--dsw-alias-tooltip-bg': C.surface2,
      '--dsw-alias-tooltip-key-bg': C.border,
      '--dsw-alias-tooltip-label': C.text,
      '--dsw-alias-trajectory-accent': C.cyan,
      '--dsw-alias-turn-trigger-bg': C.surface,
      '--dsw-alias-turn-trigger-bg-hover': C.surface2,
      '--dsw-alias-settings-card-fill': C.surface,
      '--dsw-alias-settings-card-stroke': C.border,
      '--dsw-specific-bubble': C.surface2,
      '--dsw-specific-bubble-highlight': C.surface3,
      '--dsw-specific-file-upload-track': 'rgba(255,255,255,0.08)',
      '--dsw-specific-guide-hero': C.surface3,
      '--dsw-specific-input-major': C.surface,
      '--dsw-specific-login-input': C.surface,
      '--dsw-specific-menu': C.surface,
      '--dsw-specific-selector': C.surface2,
      '--dsw-specific-sidebar-fill': C.surface,
      '--dsw-specific-sidebar-glass-collapsed-fill': C.surface,
      '--dsw-specific-sidebar-glass-collapsed-hover': C.surface2,
      '--dsw-specific-sidebar-glass-fill': C.surface2,
      '--dsw-specific-sidebar-glass-hover': C.surface3,
      '--dsw-specific-sidebar-nav-item-active': C.surface2,
      '--dsw-specific-sidebar-nav-item-active-accent': C.acid,
      '--dsw-specific-sidebar-right-flash': C.acid,
      '--dsw-specific-sidebar-tint': C.surface,
      '--dsw-specific-sidebar-wash-bottom': 'transparent',
      '--dsw-specific-sidebar-wash-bottom-clear': 'transparent',
      '--dsw-specific-sidebar-wash-top': 'transparent',
      '--dsw-specific-sidebar-wash-top-clear': 'transparent',
      '--dsw-specific-tip': C.border,
      '--dsw-menu-surface-fill': C.surface,
      '--shiki-foreground': C.text,
      '--shiki-background': '#0B1017',
      '--shiki-token-constant': C.yellow,
      '--shiki-token-string': C.acid,
      '--shiki-token-comment': C.muted,
      '--shiki-token-keyword': C.cyan,
      '--shiki-token-parameter': C.yellow,
      '--shiki-token-function': C.acid,
      '--shiki-token-string-expression': C.acid,
      '--shiki-token-punctuation': C.secondary,
      '--shiki-token-link': C.cyan,
    };

    const TOKENS = {};
    for (const [name, value] of Object.entries(RAW_TOKENS)) {
      TOKENS[name] = { light: value, dark: value };
    }

    /* The chrome is intentionally English industrial labels in every locale;
       the host's existing localized copy stays localized. */
    const EN = {
      'topbar.label': 'System status bar',
      'title.route': '// DSH',
      'status.label': 'STATUS:',
      'status.running': 'RUNNING',
      'status.idle': 'STANDBY',
      'panel.label': 'PANEL:',
      'live.trace': 'LIVE TRACE',
      'live.idle': 'TRACE IDLE',
      'metrics.sessions': 'SESSIONS',
      'metrics.live': 'LIVE',
      'bottombar.label': 'Bottom bar',
      'hotkeys.label': 'Shortcut hints',
      'hotkey.new': 'NEW SESSION',
      'hotkey.search': 'SEARCH',
      'hotkey.sidebar': 'SIDEBAR',
      'hotkey.settings': 'SETTINGS',
      'hotkey.stop': 'STOP RESPONSE',
      'serial': 'SN-DSH-071-R1',
    };
    const LOCALES = {
      en: EN,
      zh: EN,
      ja: EN,
      es: EN,
      fr: EN,
      de: EN,
      ru: EN,
      pt: EN,
    };

    const pad2 = (value) => String(value).padStart(2, '0');
    const clockText = (date) => `${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;

    /* Defensive fallback if a slot owner ever stops forwarding the injected
       shortcut catalogs: render the footer without hints rather than crash. */
    const useEmptyCatalog = (selector) => selector([]);
    const useEmptySessionList = (selector) => selector(undefined);
    const useEmptySessionStatus = (selector) => selector(new Map());

    /** The main-view Session row, walking subagent/side origins to their parent. */
    function currentSessionIdOf(list) {
      if (list === undefined || list === null || list.byId === undefined) return undefined;
      let session = Object.values(list.byId).find((row) => (row.retainedBy?.mainView ?? 0) > 0);
      const seen = new Set();
      while (session !== undefined && (session.origin === 'subagent' || session.origin === 'side')) {
        if (session.parentId === undefined || seen.has(session.id)) break;
        seen.add(session.id);
        const parent = list.byId[session.parentId];
        if (parent === undefined) break;
        session = parent;
      }
      return session?.id;
    }

    const EMPTY_BALANCE = { phase: 'idle', wallets: [], bonusWallets: [], error: '' };
    const subscribeNothing = () => () => {};
    const readEmptyBalance = () => EMPTY_BALANCE;

    /** Truncate a positive amount to cents, matching Settings → Account. */
    function formatWalletAmount(amount, currency) {
      const value = Number(amount);
      if (!Number.isFinite(value)) return '';
      const symbol = currency === 'CNY' ? '¥' : currency === 'USD' ? '$' : `${currency} `;
      if (value === 0) return `${symbol}0.00`;
      const negative = value < 0;
      const cents = Math.floor(Number((Math.abs(value) * 100).toFixed(6)));
      if (!negative && cents === 0) return `<${symbol}0.01`;
      const fixed = cents === 0 ? '0.01' : (cents / 100).toFixed(2);
      const [integer, fraction] = fixed.split('.');
      return `${negative ? '-' : ''}${symbol}${Number(integer).toLocaleString('en-US')}.${fraction}`;
    }

    /** Sum the topped-up and granted wallets per currency, like the Account page. */
    function summarizeWallets(wallets, bonusWallets) {
      const rows = new Map();
      const rowFor = (currency) => {
        let row = rows.get(currency);
        if (row === undefined) {
          row = { currency, toppedUp: 0, bonus: 0 };
          rows.set(currency, row);
        }
        return row;
      };
      for (const wallet of wallets ?? []) {
        const currency = wallet?.currency;
        const balance = Number(wallet?.balance);
        if (typeof currency !== 'string' || !Number.isFinite(balance)) continue;
        rowFor(currency).toppedUp += balance;
      }
      for (const wallet of bonusWallets ?? []) {
        const currency = wallet?.currency;
        const balance = Number(wallet?.balance);
        if (typeof currency !== 'string' || !Number.isFinite(balance)) continue;
        rowFor(currency).bonus += balance;
      }
      return [...rows.values()].map((row) => ({ ...row, total: row.toppedUp + row.bonus }));
    }

    function walletTitle(rows) {
      return 'DeepSeek balance: ' + rows.map((row) => (
        `${formatWalletAmount(row.total, row.currency)} (topped-up ${formatWalletAmount(row.toppedUp, row.currency)}, granted ${formatWalletAmount(row.bonus, row.currency)})`
      )).join(' / ');
    }

    /* The official account plugin owns the signed-in account stream, its
       client metadata, and the Settings balance read. Reuse that same Remote
       instead of reading credentials or calling Platform URLs ourselves. */
    function createBalanceStore(ctx) {
      const listeners = new Set();
      let snapshot = EMPTY_BALANCE;
      let inFlight = null;
      let wanted = 0;
      let timer = null;
      let disposed = false;

      const publish = (next) => {
        if (disposed) return;
        snapshot = next;
        for (const listener of [...listeners]) {
          try { listener(); } catch { /* one listener must not block the rest */ }
        }
      };
      const refresh = () => {
        if (disposed || wanted === 0) return Promise.resolve();
        if (inFlight !== null) return inFlight;
        const account = ctx.accountUi.getSnapshot();
        if (account.view !== undefined && (account.failed === true || account.view.status !== 'credential-stored')) {
          publish(EMPTY_BALANCE);
          return Promise.resolve();
        }
        inFlight = (async () => {
          try {
            const result = await ctx.remote.account.getBalance(
              ctx.accountUi.clientMetadata(ctx.locale.getSnapshot().active),
            );
            if (disposed) return;
            if (result === null || result === undefined) {
              publish(EMPTY_BALANCE);
              return;
            }
            if (result.ok !== true) throw new Error('balance request failed');
            const value = result.value;
            if (value === null) publish(EMPTY_BALANCE);
            else if (value.status !== 'ready') {
              publish({ phase: 'error', wallets: [], bonusWallets: [], error: 'balance is unavailable' });
            } else {
              publish({
                phase: 'ready',
                wallets: value.value ?? [],
                bonusWallets: value.bonusWallets ?? [],
                error: '',
              });
            }
          } catch (error) {
            publish({ phase: 'error', wallets: [], bonusWallets: [], error: String(error?.message ?? error) });
          } finally {
            inFlight = null;
          }
        })();
        return inFlight;
      };
      const tick = () => {
        if (wanted > 0 && document.visibilityState !== 'hidden') void refresh();
      };
      const activate = () => {
        wanted += 1;
        if (wanted === 1) {
          if (timer === null) timer = setInterval(tick, 30000);
          void refresh();
        }
        let active = true;
        return () => {
          if (!active) return;
          active = false;
          wanted = Math.max(0, wanted - 1);
          if (wanted === 0 && timer !== null) {
            clearInterval(timer);
            timer = null;
          }
        };
      };

      return {
        subscribe: (listener) => {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot: () => snapshot,
        activate,
        refresh,
        dispose: () => {
          disposed = true;
          wanted = 0;
          if (timer !== null) clearInterval(timer);
          timer = null;
          listeners.clear();
        },
      };
    }

    /* -----------------------------------------------------------------------
       Composer keys
       ----------------------------------------------------------------------- */

    /** One Tab in the composer inserts this much indentation. */
    const INDENT_UNIT = '  ';
    const TEXT_NODE = 3;

    /** The composer editor carrying this keyboard event, when there is one. */
    function composerEditorOf(event) {
      const target = event.target;
      const editor = target instanceof Element ? target.closest('[data-composer-input]') : null;
      if (editor === null || editor.isContentEditable !== true) return null;
      if (editor.hasAttribute('data-composer-composing')) return null;
      return editor;
    }

    /** Whether the shell owns the key right now: a trigger menu or a completion list. */
    function shellOwnsKey(editor) {
      if (document.querySelector('[data-trigger-menu]') !== null) return true;
      const card = editor.closest('[data-composer-card]');
      return (
        card !== null &&
        card.querySelector('[aria-haspopup="listbox"][aria-expanded="true"]') !== null
      );
    }

    /** The composer's live selection, or null when the caret lives elsewhere. */
    function composerSelectionOf(editor) {
      if (typeof window !== 'object' || window === null) return null;
      if (typeof window.getSelection !== 'function') return null;
      const selection = window.getSelection();
      if (selection === null || selection.rangeCount !== 1) return null;
      const range = selection.getRangeAt(0);
      const container = range.commonAncestorContainer;
      if (container !== editor && editor.contains(container) !== true) return null;
      return { selection, range };
    }

    /**
     * Replace the composer's selection with plain text. `execCommand` keeps the
     * editor's own undo stack and selection bookkeeping; the manual path is only
     * a fallback for hosts that refuse it.
     */
    function replaceComposerSelection(editor, text) {
      if (typeof document.execCommand === 'function') {
        if (document.execCommand('insertText', false, text) === true) return;
      }
      const found = composerSelectionOf(editor);
      if (found === null || typeof document.createTextNode !== 'function') return;
      const { selection, range } = found;
      range.deleteContents();
      const node = document.createTextNode(text);
      range.insertNode(node);
      range.setStart(node, String(text).length);
      range.collapse(true);
      selection.removeAllRanges();
      selection.addRange(range);
    }

    /** Indent (or outdent) every line of a text block by one unit. */
    function indentText(text, outdent) {
      const lines = String(text).split('\n');
      if (outdent !== true) {
        return lines.map((line) => (line === '' ? line : INDENT_UNIT + line)).join('\n');
      }
      return lines
        .map((line) => {
          if (line.startsWith(INDENT_UNIT)) return line.slice(INDENT_UNIT.length);
          if (line.startsWith('\t')) return line.slice(1);
          const spaces = (line.match(/^ +/) ?? [''])[0].length;
          return spaces === 0 ? line : line.slice(Math.min(spaces, INDENT_UNIT.length));
        })
        .join('\n');
    }

    /** Shift+Tab with a collapsed caret eats one unit of indentation before it. */
    function outdentAtCaret(editor) {
      const found = composerSelectionOf(editor);
      if (found === null) return;
      const { selection, range } = found;
      const node = range.startContainer;
      if (node === null || node === undefined || node.nodeType !== TEXT_NODE) return;
      const offset = range.startOffset;
      const before = String(node.data ?? '').slice(0, offset);
      const tabs = before.endsWith('\t') ? 1 : 0;
      const spaces = tabs === 0 ? (before.match(/ +$/) ?? [''])[0].length : 0;
      const count = tabs === 1 ? 1 : Math.min(spaces, INDENT_UNIT.length);
      if (count === 0) return;
      range.setStart(node, offset - count);
      range.setEnd(node, offset);
      selection.removeAllRanges();
      selection.addRange(range);
      if (typeof document.execCommand === 'function') document.execCommand('delete');
    }

    /** Apply one Tab (or Shift+Tab) to the composer's selection. */
    function applyComposerIndent(editor, outdent) {
      const found = composerSelectionOf(editor);
      if (found === null) return;
      const selected = found.selection.toString();
      if (selected.length > 0) {
        const next = indentText(selected, outdent);
        if (next !== selected) replaceComposerSelection(editor, next);
        return;
      }
      if (outdent === true) {
        outdentAtCaret(editor);
        return;
      }
      replaceComposerSelection(editor, INDENT_UNIT);
    }

    /**
     * Insert a line break through the composer's own Shift+Enter path, so undo,
     * selection and history stay owned by the editor.
     * @param editor - the composer's contenteditable host.
     */
    function insertLineBreak(editor) {
      const synthetic = new KeyboardEvent('keydown', {
        key: 'Enter',
        code: 'Enter',
        shiftKey: true,
        bubbles: true,
        cancelable: true,
        composed: true,
      });
      Object.defineProperty(synthetic, '__acidSynthetic', { value: true });
      editor.dispatchEvent(synthetic);
    }

    /** Whether the draft is a command line, which the shell submits itself. */
    function isCommandDraft(editor) {
      const text = (editor.textContent ?? '').trimStart();
      return text.startsWith('/');
    }

    /**
     * The shell only treats an ASCII `@` at a word boundary as a file trigger, so
     * a full-width `＠` typed through a Chinese IME would never open the picker.
     * Swap it for the ASCII mark the moment it lands in the composer.
     * @returns listener cleanup.
     */
    function installAtNormalize() {
      let busy = false;
      const fix = (event) => {
        if (busy) return;
        const target = event.target;
        const editor = target instanceof Element ? target.closest('[data-composer-input]') : null;
        if (editor === null) return;
        busy = true;
        try {
          const selection = window.getSelection();
          if (selection === null || selection.rangeCount !== 1) return;
          const range = selection.getRangeAt(0);
          const node = range.startContainer;
          if (node === null || node === undefined || node.nodeType !== TEXT_NODE) return;
          const end = range.startOffset;
          if (end === 0) return;
          const data = String(node.data ?? '');
          if (data.charAt(end - 1) !== '\uff20') return;
          range.setStart(node, end - 1);
          range.setEnd(node, end);
          selection.removeAllRanges();
          selection.addRange(range);
          document.execCommand('insertText', false, '@');
        } finally {
          busy = false;
        }
      };
      document.addEventListener('input', fix, true);
      document.addEventListener('compositionend', fix, true);
      return () => {
        document.removeEventListener('input', fix, true);
        document.removeEventListener('compositionend', fix, true);
      };
    }

    /**
     * Composer keys. Plain Enter inserts a line break; Tab indents and Shift+Tab
     * outdents the selected lines. Every other variant (Ctrl/Cmd, Alt, an open
     * trigger or command menu, a command draft, an empty draft for Tab) is left
     * to the shell unchanged.
     * @returns listener cleanup.
     */
    function installComposerKeys() {
      const onKeyDown = (event) => {
        if (event.__acidSynthetic === true) return;
        if (event.defaultPrevented) return;
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'Enter') {
          if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
          const editor = composerEditorOf(event);
          if (editor === null) return;
          if (shellOwnsKey(editor)) return;
          if (isCommandDraft(editor)) return;
          event.preventDefault();
          event.stopPropagation();
          insertLineBreak(editor);
          return;
        }
        if (event.key === 'Tab') {
          if (event.ctrlKey || event.metaKey || event.altKey) return;
          const editor = composerEditorOf(event);
          if (editor === null) return;
          if (shellOwnsKey(editor)) return;
          if (isCommandDraft(editor)) return;
          const found = composerSelectionOf(editor);
          if (found === null) return;
          // An empty draft keeps Tab as focus navigation, so the composer can
          // still be left with the keyboard.
          if (
            found.selection.toString() === '' &&
            (editor.textContent ?? '').trim() === ''
          )
            return;
          event.preventDefault();
          event.stopPropagation();
          applyComposerIndent(editor, event.shiftKey === true);
        }
      };
      document.addEventListener('keydown', onKeyDown, true);
      return () => document.removeEventListener('keydown', onKeyDown, true);
    }

    /* -----------------------------------------------------------------------
       Trajectory / Context / Fleet view dock
       ----------------------------------------------------------------------- */

    /**
     * Open the Trajectory and dsh-context views as a split dock inside the main
     * chat column. The host renders only the active view; the dock keeps Chat
     * active and renders the requested view through the same conversation.view
     * slot, in a portal that can sit at the bottom, top, or fill the column.
     */
    function createViewDock(ctx) {
      const VIEW_SLOT = 'conversation.view';
      const HOST_SLOT = 'conversation.input.dock';
      const ENTRY_ID = 'acid-industrial.view-dock';
      const PRIVATE_CHILD = 'acid-industrial.view-dock.private';
      const CHAT_ID = 'chat';
      const TARGET_IDS = new Set(['trajectory', 'context', 'fleet']);
      const MODES = ['bottom', 'top', 'full'];
      const MODE_SET = new Set(MODES);
      const MIN_SIZE = 0.2;
      const MAX_SIZE = 0.85;
      const DEFAULT_SIZE = 0.5;
      const SIZE_KEY = 'acid-industrial.viewDockSize';
      const MODE_KEY = 'acid-industrial.viewDockMode';

      const clampSize = (value) => {
        const number = Number(value);
        if (!Number.isFinite(number)) return DEFAULT_SIZE;
        return Math.min(MAX_SIZE, Math.max(MIN_SIZE, number));
      };
      const storedSize = () => {
        try {
          const raw = window.localStorage.getItem(SIZE_KEY);
          if (raw === null || raw === '') return DEFAULT_SIZE;
          return clampSize(Number(raw));
        } catch { return DEFAULT_SIZE; }
      };
      const storedMode = () => {
        try {
          const raw = window.localStorage.getItem(MODE_KEY);
          return MODE_SET.has(raw) ? raw : 'bottom';
        } catch { return 'bottom'; }
      };

      let state = { mode: storedMode(), selectedId: null, size: storedSize() };
      let dockEntry;
      let placementWriter = null;
      let switchingToChat = false;
      let scheduled = false;
      const listeners = new Set();

      const publish = (next) => {
        if (next.mode === state.mode && next.selectedId === state.selectedId && next.size === state.size) return;
        state = next;
        for (const listener of [...listeners]) {
          try { listener(); } catch { /* one listener must not block the rest */ }
        }
      };

      const store = {
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() { return state; },
        setMode(value) {
          const mode = MODE_SET.has(value) ? value : 'bottom';
          if (mode !== state.mode) publish({ ...state, mode });
        },
        setSize(value) {
          const size = clampSize(value);
          if (Math.abs(size - state.size) > 0.0001) publish({ ...state, size });
        },
        open(id) {
          if (TARGET_IDS.has(id) && id !== state.selectedId) publish({ ...state, selectedId: id });
        },
        close() {
          if (state.selectedId !== null) publish({ ...state, selectedId: null });
        },
      };

      const rememberSize = (size) => {
        try { window.localStorage.setItem(SIZE_KEY, String(size)); } catch { /* storage may be unavailable */ }
      };
      const requestMode = (value) => {
        if (!MODE_SET.has(value)) return;
        store.setMode(value);
        try { window.localStorage.setItem(MODE_KEY, value); } catch { /* storage may be unavailable */ }
        if (placementWriter !== null) {
          try {
            Promise.resolve(placementWriter(value)).catch(() => { /* the dock still moves locally */ });
          } catch { /* the dock still moves locally */ }
        }
      };

      const viewEntries = () => {
        try { return ctx.slots.entriesOfSlot(VIEW_SLOT); } catch { return []; }
      };
      const labelOf = (entry) => {
        const label = entry?.options?.label;
        if (typeof label === 'function') return String(label() ?? entry.options.id ?? '');
        return String(label ?? entry?.options?.id ?? '');
      };
      const entryOf = (id) => viewEntries().find((entry) => entry.options.id === id);
      const tabButtons = () => Array.from(document.querySelectorAll('[data-conversation-tabs] [role="tab"]'));
      const idOfButton = (button) => {
        const text = (button?.textContent ?? '').trim().toLowerCase();
        if (text === '') return null;
        for (const entry of viewEntries()) {
          const id = entry.options.id;
          if (typeof id === 'string' && labelOf(entry).trim().toLowerCase() === text) return id;
        }
        return null;
      };
      const clickTab = (id) => {
        const button = tabButtons().find((candidate) => idOfButton(candidate) === id);
        if (button === undefined) return false;
        button.click();
        return true;
      };
      const markTabs = (selectedId) => {
        for (const button of tabButtons()) {
          if (selectedId !== null && idOfButton(button) === selectedId) {
            button.setAttribute('data-acid-view-dock-open', 'true');
          } else {
            button.removeAttribute('data-acid-view-dock-open');
          }
        }
      };
      /** Turn a direct host view selection into an open dock over Chat. */
      const syncHostView = () => {
        const active = document.querySelector('[data-conversation-tabs] [role="tab"][aria-selected="true"]');
        if (active === null) return;
        const id = idOfButton(active);
        if (id === null || id === CHAT_ID || !TARGET_IDS.has(id)) return;
        switchingToChat = true;
        let switched = false;
        try { switched = clickTab(CHAT_ID); } finally { switchingToChat = false; }
        if (switched) store.open(id);
      };

      const onClickCapture = (event) => {
        const target = event.target instanceof Element ? event.target.closest('[data-conversation-tabs] [role="tab"]') : null;
        if (target === null) return;
        const id = idOfButton(target);
        if (id === CHAT_ID) {
          if (!switchingToChat) store.close();
          return;
        }
        if (id === null || !TARGET_IDS.has(id)) return;
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        store.open(id);
      };

      const dockOwnerProps = {
        inspectCall: undefined,
        inspectRequest: undefined,
        viewRequest: null,
        openView: (id) => {
          if (id === CHAT_ID) store.close();
          else store.open(id);
        },
        completeViewRequest: () => {},
      };

      /**
       * The renderer only binds renderSlot for a declared children table. Add
       * the existing conversation.view slot for the duration of this call, then
       * restore our own children so disposal never collapses the host's slot.
       */
      const renderDocked = (renderSlot, id) => {
        if (dockEntry === undefined || typeof renderSlot !== 'function') return null;
        const ownChildren = dockEntry.children;
        dockEntry.children = { ...(ownChildren ?? {}), [VIEW_SLOT]: { kind: 'list', scope: 'session' } };
        try {
          return renderSlot(VIEW_SLOT, dockOwnerProps, { only: id });
        } finally {
          dockEntry.children = ownChildren;
        }
      };

      function ViewDock(props) {
        const anchorRef = React.useRef(null);
        const dragCleanupRef = React.useRef(null);
        const [host, setHost] = React.useState(null);
        const snapshot = React.useSyncExternalStore(store.subscribe, store.getSnapshot);
        const target = snapshot.selectedId === null ? undefined : entryOf(snapshot.selectedId);
        const active = target !== undefined;

        React.useEffect(() => {
          const anchor = anchorRef.current;
          const body = anchor === null ? null : anchor.closest('[data-conversation-content]');
          if (body === null || body.getAttribute('data-conversation-variant') !== 'main') return undefined;
          const container = document.createElement('div');
          container.className = 'acid-view-dock-host';
          container.setAttribute('data-acid-view-dock-host', '');
          body.appendChild(container);
          setHost({ body, container });
          return () => {
            setHost(null);
            body.removeAttribute('data-acid-view-dock');
            body.style.removeProperty('--acid-view-dock-size');
            body.classList.remove('acid-view-dock-resizing');
            container.remove();
          };
        }, [props.sessionId]);

        React.useEffect(() => {
          if (host === null) return undefined;
          if (!active) {
            host.body.removeAttribute('data-acid-view-dock');
            host.body.style.removeProperty('--acid-view-dock-size');
            return undefined;
          }
          host.body.setAttribute('data-acid-view-dock', snapshot.mode);
          host.body.style.setProperty('--acid-view-dock-size', `${(snapshot.size * 100).toFixed(2)}%`);
          return () => {
            host.body.removeAttribute('data-acid-view-dock');
            host.body.style.removeProperty('--acid-view-dock-size');
          };
        }, [host, active, snapshot.mode, snapshot.size]);

        React.useEffect(() => {
          syncHostView();
          markTabs(snapshot.selectedId);
        }, [snapshot.mode, snapshot.selectedId]);

        React.useEffect(() => () => {
          if (typeof dragCleanupRef.current === 'function') dragCleanupRef.current();
          dragCleanupRef.current = null;
        }, []);

        const persistSize = (value) => {
          const size = clampSize(value);
          rememberSize(size);
          store.setSize(size);
        };

        const beginResize = (event, pointer) => {
          if (dragCleanupRef.current !== null) return;
          if (event.button !== undefined && event.button !== 0) return;
          if (host === null) return;
          const body = host.body;
          const rect = body.getBoundingClientRect();
          if (rect.height <= 0) return;
          event.preventDefault();
          if (typeof dragCleanupRef.current === 'function') dragCleanupRef.current();
          const handle = event.currentTarget;
          const startY = event.clientY;
          const startSize = snapshot.size;
          const mode = snapshot.mode;
          let nextSize = startSize;
          if (pointer) {
            try { handle.setPointerCapture?.(event.pointerId); } catch { /* optional */ }
          }
          body.classList.add('acid-view-dock-resizing');
          const moveName = pointer ? 'pointermove' : 'mousemove';
          const upName = pointer ? 'pointerup' : 'mouseup';
          const onMove = (moveEvent) => {
            const delta = moveEvent.clientY - startY;
            const deltaRatio = delta / rect.height;
            const proposed = mode === 'bottom' ? startSize - deltaRatio : startSize + deltaRatio;
            nextSize = clampSize(proposed);
            body.style.setProperty('--acid-view-dock-size', `${(nextSize * 100).toFixed(2)}%`);
            moveEvent.preventDefault();
          };
          const cleanup = () => {
            window.removeEventListener(moveName, onMove, true);
            window.removeEventListener(upName, onUp, true);
            if (pointer) window.removeEventListener('pointercancel', onUp, true);
            body.classList.remove('acid-view-dock-resizing');
            if (pointer) {
              try { handle.releasePointerCapture?.(event.pointerId); } catch { /* optional */ }
            }
          };
          const onUp = () => {
            cleanup();
            dragCleanupRef.current = null;
            persistSize(nextSize);
          };
          window.addEventListener(moveName, onMove, true);
          window.addEventListener(upName, onUp, true);
          if (pointer) window.addEventListener('pointercancel', onUp, true);
          dragCleanupRef.current = cleanup;
        };
        const onResizePointerDown = (event) => beginResize(event, true);
        const onResizeMouseDown = (event) => beginResize(event, false);

        const onResizeKeyDown = (event) => {
          if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
          event.preventDefault();
          const step = event.shiftKey ? 0.1 : 0.02;
          const direction = event.key === 'ArrowUp' ? 1 : -1;
          persistSize(snapshot.size + direction * step);
        };

        const marker = React.createElement('span', {
          ref: anchorRef,
          style: { display: 'none' },
          'data-acid-view-dock-anchor': '',
        });
        if (!active || host === null) return marker;
        const content = renderDocked(props.renderSlot, snapshot.selectedId);
        if (content === null || content === undefined) return marker;
        const title = labelOf(target);
        const modes = MODES.map((mode) => React.createElement('button', {
          key: mode,
          type: 'button',
          className: 'acid-view-dock-mode',
          'data-active': snapshot.mode === mode ? 'true' : 'false',
          'aria-pressed': snapshot.mode === mode,
          onClick: () => requestMode(mode),
        }, mode.toUpperCase()));
        const resizer = snapshot.mode === 'full' ? null : React.createElement('div', {
          className: 'acid-view-dock-resizer',
          role: 'separator',
          'aria-orientation': 'horizontal',
          'aria-label': 'Resize view dock',
          'aria-valuemin': Math.round(MIN_SIZE * 100),
          'aria-valuemax': Math.round(MAX_SIZE * 100),
          'aria-valuenow': Math.round(snapshot.size * 100),
          tabIndex: 0,
          onPointerDown: onResizePointerDown,
          onMouseDown: onResizeMouseDown,
          onKeyDown: onResizeKeyDown,
          onDoubleClick: () => persistSize(DEFAULT_SIZE),
        });
        return React.createElement(
          React.Fragment,
          null,
          marker,
          ReactDOM.createPortal(
            React.createElement('div', {
              className: 'acid-view-dock',
              'data-acid-view-dock': snapshot.mode,
              'data-acid-view-id': snapshot.selectedId,
              role: 'region',
              'aria-label': title,
            },
            resizer,
            React.createElement('div', { className: 'acid-view-dock-bar' },
              React.createElement('span', { className: 'acid-view-dock-title' }, title),
              React.createElement('div', { className: 'acid-view-dock-modes', role: 'group', 'aria-label': 'Panel placement' }, modes),
            ),
            React.createElement('div', { className: 'acid-view-dock-body' }, content),
            ),
            host.container,
          ),
        );
      }

      /** Register the hidden session-scoped controller in the composer dock. */
      function register() {
        const dispose = ctx.slots.register({
          name: HOST_SLOT,
          id: ENTRY_ID,
          order: 1000,
          children: { [PRIVATE_CHILD]: { kind: 'list', scope: 'root' } },
        }, ViewDock);
        dockEntry = ctx.slots.entries(HOST_SLOT).find((entry) => entry.component === ViewDock && entry.options.id === ENTRY_ID);
        return () => {
          dockEntry = undefined;
          dispose();
        };
      }

      /** Install the click capture and host-view observer. */
      function install() {
        let disposed = false;
        document.addEventListener('click', onClickCapture, true);

        const schedule = () => {
          if (scheduled || disposed) return;
          scheduled = true;
          queueMicrotask(() => {
            scheduled = false;
            if (disposed) return;
            syncHostView();
            markTabs(state.selectedId);
          });
        };
        const observer = new MutationObserver((mutations) => {
          for (const mutation of mutations) {
            const target = mutation.target;
            if (target instanceof Element && target.closest('[data-conversation-tabs]') !== null) { schedule(); return; }
            if (mutation.type === 'childList') {
              for (const node of mutation.addedNodes) {
                if (node instanceof Element && (node.matches('[data-conversation-tabs]') || node.querySelector('[data-conversation-tabs]') !== null)) {
                  schedule();
                  return;
                }
              }
            }
          }
        });
        if (document.body !== null) {
          observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-selected'] });
        }
        schedule();

        return () => {
          disposed = true;
          observer.disconnect();
          document.removeEventListener('click', onClickCapture, true);
          markTabs(null);
        };
      }

      return {
        store,
        register,
        install,
        requestMode,
        setPlacementWriter(writer) {
          placementWriter = typeof writer === 'function' ? writer : null;
        },
      };
    }

    /* A root-scoped overlay that carries the system bar and scanline field. It
       reads only standard host props. */
    function Chrome(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key;
      const live = props.useSessionStatus((statuses) => {
        let count = 0;
        for (const status of statuses.values()) {
          if (status.running === true) count += 1;
        }
        return count;
      });
      const total = props.useSessions((state) => state.ids.length);
      const activePanelId = props.usePanelInfo((info) => info.activePanelId);
      const panelId = activePanelId === null || activePanelId === undefined ? 'conversation' : String(activePanelId);
      const panelLabel = panelId.replace(/[-_]+/g, ' ').toUpperCase();
      const [now, setNow] = React.useState(() => new Date());

      React.useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
      }, []);

      /* The banner is also a collapse trigger. On macOS it was a window-drag
         surface, so the CSS marks it no-drag; clicking the banner forwards to
         the host's sidebar toggle instead of replacing its handler. */
      React.useEffect(() => {
        const onClick = (event) => {
          if (event.defaultPrevented || event.button !== 0) return;
          if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
          const target = event.target;
          if (!(target instanceof Element)) return;
          const logo = target.closest('[class$="_logoRow"]');
          if (logo === null) return;
          if (target.closest('button, a, input, select, textarea, [role="button"], [data-sidebar-toggle]')) return;
          const sidebar = logo.closest('[class$="_sidebarCol"]');
          const toggle = sidebar === null ? null : sidebar.querySelector('[data-sidebar-toggle]');
          if (toggle === null) return;
          event.preventDefault();
          event.stopPropagation();
          toggle.click();
        };
        document.addEventListener('click', onClick, true);
        return () => document.removeEventListener('click', onClick, true);
      }, []);

      /* The question composer renders option/question strings as plain text,
         so markdown-style backticks are not real <code> nodes. Wrap each
         backticked run in a small inline tag, skipping real code/editable
         nodes, and rescan so a remount or re-render is covered. */
      React.useEffect(() => {
        let scheduled = false;
        const wrap = () => {
          for (const card of document.querySelectorAll('[data-question-scroll]')) {
            const walker = document.createTreeWalker(card, NodeFilter.SHOW_TEXT, {
              acceptNode(node) {
                const parent = node.parentElement;
                if (parent === null) return NodeFilter.FILTER_REJECT;
                if (parent.closest('code, kbd, pre, textarea, input, [contenteditable], .acid-question-code') !== null) return NodeFilter.FILTER_REJECT;
                return (node.nodeValue ?? '').includes('`') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
              },
            });
            const nodes = [];
            let node;
            while ((node = walker.nextNode()) !== null) nodes.push(node);
            for (const textNode of nodes) {
              const text = textNode.nodeValue ?? '';
              const re = /`([^`\n]+)`/g;
              let match;
              let last = 0;
              let found = false;
              const fragment = document.createDocumentFragment();
              while ((match = re.exec(text)) !== null) {
                found = true;
                if (match.index > last) fragment.appendChild(document.createTextNode(text.slice(last, match.index)));
                const code = document.createElement('span');
                code.className = 'acid-question-code';
                code.textContent = match[1];
                fragment.appendChild(code);
                last = match.index + match[0].length;
              }
              if (found === false) continue;
              if (last < text.length) fragment.appendChild(document.createTextNode(text.slice(last)));
              textNode.parentNode?.replaceChild(fragment, textNode);
            }
          }
        };
        const schedule = () => {
          if (scheduled) return;
          scheduled = true;
          requestAnimationFrame(() => { scheduled = false; wrap(); });
        };
        wrap();
        const observer = new MutationObserver(schedule);
        observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
        return () => {
          observer.disconnect();
          for (const code of document.querySelectorAll('.acid-question-code')) {
            code.parentNode?.replaceChild(document.createTextNode('`' + (code.textContent ?? '') + '`'), code);
          }
        };
      }, []);

      const liveState = live > 0 ? 'true' : 'false';

      return h(React.Fragment, null,
        h('header', {
          className: 'acid-topbar',
          'data-window-drag': '',
          'aria-label': t('topbar.label'),
        },
          h('div', { className: 'acid-brand' },
            h('div', { className: 'acid-title' },
              h('span', { className: 'acid-title-route' }, t('title.route')),
            ),
          ),
          h('div', { className: 'acid-status' },
            h('span', { className: 'acid-hazard', 'aria-hidden': 'true' }),
            h('span', { className: 'acid-status-text' },
              h('span', null, t('status.label')),
              h('span', { className: 'acid-status-value', 'data-live': liveState },
                t(live > 0 ? 'status.running' : 'status.idle')),
            ),
            h('span', { className: 'acid-status-text', 'data-priority': 'low' },
              h('span', null, t('panel.label')),
              h('span', { className: 'acid-status-value' }, panelLabel),
            ),
          ),
          h('div', { className: 'acid-topbar-right' },
            h('span', { className: 'acid-chip acid-live', 'data-live': liveState },
              h('span', { className: 'acid-live-dot', 'aria-hidden': 'true' }),
              t(live > 0 ? 'live.trace' : 'live.idle'),
            ),
            h('span', { className: 'acid-chip acid-metrics' },
              `${t('metrics.sessions')} ${total} // ${t('metrics.live')} ${live}`),
            h('time', {
              className: 'acid-clock',
              dateTime: now.toISOString(),
              'aria-label': clockText(now),
            }, clockText(now)),
            h('span', { className: 'acid-barcode', 'aria-hidden': 'true' }),
          ),
        ),
        h('div', { className: 'acid-scanlines', 'aria-hidden': 'true' }),
      );
    }

    /* Root-scoped footer: only the live shortcut hints, in the acid-green
       treatment. The conversation composer above remains the input. */
    function ShortcutBar(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key;
      /* Effective keycaps, not a hard-coded desktop layout: DSH remaps these,
         and Web has different defaults from Desktop. */
      const useShortcutCatalog = typeof props.useShortcuts === 'function' ? props.useShortcuts : useEmptyCatalog;
      const useFixedShortcutCatalog = typeof props.useFixedCatalog === 'function' ? props.useFixedCatalog : useEmptyCatalog;
      const catalog = useShortcutCatalog((rows) => rows);
      const fixedCatalog = useFixedShortcutCatalog((rows) => rows);
      const activePanelId = props.usePanelInfo((info) => info.activePanelId);
      const rawPanel = activePanelId === null || activePanelId === undefined ? 'conversation' : String(activePanelId);
      const useSessions = typeof props.useSessions === 'function' ? props.useSessions : useEmptySessionList;
      const currentSessionId = useSessions(currentSessionIdOf);
      const modelDirectories = props.modelDirectories;
      const modelDirectory = React.useMemo(() => {
        if (rawPanel !== 'conversation' || currentSessionId === undefined || modelDirectories === undefined) return null;
        try {
          return modelDirectories.directoryFor(currentSessionId);
        } catch {
          return null;
        }
      }, [rawPanel, currentSessionId, modelDirectories]);
      const modelState = React.useSyncExternalStore(
        React.useCallback((notify) => modelDirectory === null ? () => {} : modelDirectory.store.subscribe(notify), [modelDirectory]),
        React.useCallback(() => modelDirectory === null ? undefined : modelDirectory.store.getSnapshot(), [modelDirectory]),
      );
      React.useEffect(() => {
        if (modelDirectory === null) return;
        if (modelDirectory.store.getSnapshot().status === 'idle') {
          modelDirectory.load().catch(() => { /* the shared model directory surfaces failures */ });
        }
      }, [modelDirectory]);
      const providerId = modelState?.current?.provider;
      const providerGroup = providerId === undefined ? undefined
        : modelState.groups.find((group) => group.id === providerId);
      const officialProvider = providerId === 'deepseek-account' || providerId === 'deepseek-official';
      const providerName = providerId === 'deepseek-account' ? 'DeepSeek Account'
        : providerId === 'deepseek-official' ? 'DeepSeek API'
          : providerGroup?.name ?? providerId;
      const modelProvider = providerName === undefined ? null : {
        name: providerName,
        kind: officialProvider ? 'official' : 'third-party',
      };
      const balance = props.balance;
      const balanceState = React.useSyncExternalStore(
        balance === undefined ? subscribeNothing : balance.subscribe,
        balance === undefined ? readEmptyBalance : balance.getSnapshot,
      );
      const useSessionStatus = typeof props.useSessionStatus === 'function'
        ? props.useSessionStatus : useEmptySessionStatus;
      const runningSessions = useSessionStatus((statuses) => {
        let count = 0;
        for (const status of statuses.values()) {
          if (status.running === true) count += 1;
        }
        return count;
      });
      const balanceRows = officialProvider && balanceState.phase === 'ready'
        ? summarizeWallets(balanceState.wallets, balanceState.bonusWallets) : [];
      const visibleBalanceRows = balanceRows.filter((row) => row.total !== 0);
      const showBalanceChip = officialProvider && visibleBalanceRows.length > 0;
      React.useEffect(() => {
        if (!officialProvider || balance === undefined) return undefined;
        return balance.activate();
      }, [officialProvider, balance]);
      const wasRunning = React.useRef(false);
      React.useEffect(() => {
        if (!officialProvider || balance === undefined) {
          wasRunning.current = false;
          return;
        }
        if (runningSessions > 0) {
          wasRunning.current = true;
          return;
        }
        if (wasRunning.current) {
          wasRunning.current = false;
          void balance.refresh();
        }
      }, [officialProvider, balance, runningSessions]);
      /* In the conversation panel the left side of this bar is occupied by the
         composer's parameter row; keep the hint catalog for other panels. */
      const showHints = rawPanel !== 'conversation';
      React.useLayoutEffect(() => {
        const root = document.documentElement;
        const previous = root.dataset.acidPanel;
        root.dataset.acidPanel = rawPanel;
        return () => {
          if (previous === undefined) delete root.dataset.acidPanel;
          else root.dataset.acidPanel = previous;
        };
      }, [rawPanel]);
      const keyOf = (rows, id, repeat = 0) => {
        const row = rows.find((entry) => entry.id === id);
        if (row === undefined || row.keys.length === 0) return '';
        if (repeat > 1 && row.keys.length === repeat && row.keys.every((key) => key === row.keys[0])) {
          return `${row.keys[0]}×${repeat}`;
        }
        return row.keys.join('');
      };
      const hotkeys = [
        { id: 'session.new', key: keyOf(catalog, 'session.new'), label: t('hotkey.new') },
        { id: 'session.search', key: keyOf(catalog, 'session.search'), label: t('hotkey.search') },
        { id: 'sidebar.left.toggle', key: keyOf(catalog, 'sidebar.left.toggle'), label: t('hotkey.sidebar') },
        { id: 'settings.open', key: keyOf(catalog, 'settings.open'), label: t('hotkey.settings') },
        { id: 'response.stop', key: keyOf(fixedCatalog, 'response.stop', 2), label: t('hotkey.stop') },
      ].filter((hotkey) => hotkey.key !== '' && (hotkey.id !== 'response.stop' || rawPanel === 'conversation'));

      return h('footer', {
        className: 'acid-bottombar',
        'aria-label': t('bottombar.label'),
      },
        h('div', { className: 'acid-hotkeys', 'aria-label': showHints ? t('hotkeys.label') : undefined },
          ...(showHints ? hotkeys.map((hotkey) => h('span', { className: 'acid-hotkey', key: hotkey.id },
            h('kbd', null, hotkey.key),
            h('span', { className: 'acid-hotkey-label' }, hotkey.label),
          )) : []),
          h('span', { className: 'acid-hotkey acid-hotkey-serial', 'aria-hidden': 'true' }, t('serial')),
        ),
        modelProvider !== null && h('div', {
          className: 'acid-model-provider',
          'data-kind': modelProvider.kind,
          title: modelProvider.name,
        },
          h('span', { className: 'acid-model-provider-icon', 'aria-hidden': 'true' }),
          h('span', { className: 'acid-model-provider-name' }, modelProvider.name),
          showBalanceChip && h('span', {
            className: 'acid-balance',
            title: walletTitle(visibleBalanceRows),
          },
            visibleBalanceRows.map((row) => formatWalletAmount(row.total, row.currency)).join(' / '),
          ),
        ),
      );
    }

    return {
      inject: ['slots', 'theme', 'locale', 'shortcuts', 'modelDirectories', 'remote', 'remote.account', 'accountUi'],
      apply(ctx) {
        const shortcutCatalog = ctx.shortcuts.catalog;
        const fixedShortcutCatalog = ctx.shortcuts.fixedCatalog;
        const balanceStore = createBalanceStore(ctx);
        ctx.on('account-ui/change', () => { void balanceStore.refresh(); });
        ctx.on('account-ui/refresh', () => { void balanceStore.refresh(); });
        ctx.effect(() => {
          const onVisibility = () => {
            if (document.visibilityState === 'visible') void balanceStore.refresh();
          };
          document.addEventListener('visibilitychange', onVisibility);
          return () => {
            document.removeEventListener('visibilitychange', onVisibility);
            balanceStore.dispose();
          };
        }, 'acid-industrial: account balance');
        /* Keep the chrome's own labels localized through the host service even
           though the industrial labels are English by design. */
        ctx.effect(() => ctx.locale.register(NS, LOCALES), 'acid-industrial: chrome labels');

        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = PKG;
          tag.dataset.pluginCss = `${PKG}/acid.css`;
          tag.textContent = CSS;
          document.head.appendChild(tag);
          return () => { tag.remove(); };
        }, 'acid-industrial: stylesheet');

        ctx.effect(() => installComposerKeys(), 'acid-industrial: composer keys');
        ctx.effect(() => installAtNormalize(), 'acid-industrial: full-width at sign');

        const viewDock = createViewDock(ctx);
        ctx.slots.inject('conversation.input.dock', () => viewDock.register());
        ctx.effect(() => viewDock.install(), 'acid-industrial: view dock');
        if (typeof ctx.inject === 'function') {
          ctx.inject(['configForms'], (scope) => {
            const form = scope.configForms.get('acid-industrial');
            viewDock.setPlacementWriter((mode) => form.set('viewDock', mode));
            const adopt = () => {
              const snapshot = form.getSnapshot();
              if (snapshot.status !== 'ready' || snapshot.value === undefined) return;
              viewDock.store.setMode(snapshot.value.viewDock);
            };
            scope.effect(() => form.subscribe(adopt), 'acid-industrial: view dock placement');
            adopt();
          });
        }

        ctx.effect(() => ctx.theme.overrideTokens(PKG, TOKENS), 'acid-industrial: token layer');

        /* Dark-only: remember what the user had, keep the resolved palette dark
           while this bundle is active, and restore the previous preference
           when the bundle is disposed in the running client. */
        ctx.effect(() => {
          const theme = ctx.theme;
          const previousPreference = theme.getTheme().preference;
          let changed = false;
          const enforceDark = () => {
            if (theme.getTheme().active.colorScheme !== 'dark') {
              theme.setTheme('dark');
              changed = true;
            }
          };
          const disposeListener = ctx.on('theme/change', enforceDark);
          enforceDark();
          return () => {
            disposeListener();
            if (changed && theme.getTheme().preference === 'dark' && previousPreference !== 'dark') {
              try {
                theme.setTheme(previousPreference);
              } catch {
                /* A preference can disappear with its owner; the remaining
                   palette is still valid without restoring it. */
              }
            }
          };
        }, 'acid-industrial: dark-only appearance');

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'acid-industrial.chrome',
          order: -100,
          locale: NS,
        }, Chrome));

        ctx.slots.inject('shell.bottom', () => ctx.slots.register({
          name: 'shell.bottom',
          locale: NS,
          inject: () => ({
            hooks: {
              shortcuts: shortcutCatalog,
              fixedCatalog: fixedShortcutCatalog,
            },
            modelDirectories: ctx.modelDirectories,
            balance: balanceStore,
          }),
        }, ShortcutBar));

      },
    };
  },
});
