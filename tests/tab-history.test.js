const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');

function createHarness() {
  const storage = {};
  const tabs = new Map([
    [1, { id: 1, windowId: 10, title: 'Tab A', url: 'https://a.example.com', active: true, favIconUrl: '' }],
    [2, { id: 2, windowId: 10, title: 'Tab B', url: 'https://b.example.com', active: false, favIconUrl: '' }],
    [3, { id: 3, windowId: 10, title: 'Tab C', url: 'https://c.example.com', active: false, favIconUrl: '' }],
    [4, { id: 4, windowId: 20, title: 'Win2 Tab D', url: 'https://d.example.com', active: true, favIconUrl: '' }],
  ]);

  let focusedWindowId = 10;
  const callOrder = [];
  const activatedListeners = [];
  const removedListeners = [];
  const focusChangedListeners = [];
  const messagesSent = [];

  function setActiveInWindow(tabId) {
    const target = tabs.get(tabId);
    if (!target) return null;
    for (const t of tabs.values()) {
      if (t.windowId === target.windowId) {
        t.active = t.id === tabId;
      }
    }
    return target;
  }

  const chrome = {
    runtime: {
      lastError: null,
      getURL: (p) => `chrome-extension://test/${p}`,
    },
    i18n: {
      getUILanguage: () => 'zh-CN',
      getMessage: (k) => k,
    },
    storage: {
      local: {
        get: (keys, cb) => {
          const out = {};
          if (typeof keys === 'string') {
            if (keys in storage) out[keys] = storage[keys];
          } else if (Array.isArray(keys)) {
            keys.forEach((k) => { if (k in storage) out[k] = storage[k]; });
          } else if (keys && typeof keys === 'object') {
            Object.keys(keys).forEach((k) => { out[k] = k in storage ? storage[k] : keys[k]; });
          }
          if (cb) cb(out);
          return Promise.resolve(out);
        },
        set: (obj, cb) => {
          Object.assign(storage, obj);
          if (cb) cb();
          return Promise.resolve();
        },
      },
      onChanged: {
        addListener: () => {},
      },
    },
    tabs: {
      get: (tabId, cb) => {
        const t = tabs.get(tabId) || null;
        if (!t) {
          chrome.runtime.lastError = { message: 'No tab' };
          if (cb) cb(undefined);
          chrome.runtime.lastError = null;
          return Promise.reject(new Error('No tab'));
        }
        chrome.runtime.lastError = null;
        if (cb) cb({ ...t });
        return Promise.resolve({ ...t });
      },
      query: (queryInfo, cb) => {
        let list = Array.from(tabs.values());
        if (queryInfo && typeof queryInfo.windowId === 'number') {
          list = list.filter((t) => t.windowId === queryInfo.windowId);
        }
        if (queryInfo && queryInfo.lastFocusedWindow) {
          list = list.filter((t) => t.windowId === focusedWindowId);
        }
        if (queryInfo && typeof queryInfo.active === 'boolean') {
          list = list.filter((t) => t.active === queryInfo.active);
        }
        const res = list.map((t) => ({ ...t }));
        if (cb) cb(res);
        return Promise.resolve(res);
      },
      update: (tabId, props, cb) => {
        callOrder.push(`tabs.update:${tabId}`);
        const t = tabs.get(tabId);
        if (!t) {
          chrome.runtime.lastError = { message: 'No tab' };
          if (cb) cb(undefined);
          chrome.runtime.lastError = null;
          return Promise.reject(new Error('No tab'));
        }
        if (props && props.active) {
          setActiveInWindow(tabId);
        }
        chrome.runtime.lastError = null;
        if (cb) cb({ ...t });
        return Promise.resolve({ ...t });
      },
      sendMessage: (tabId, payload, cb) => {
        messagesSent.push({ tabId, payload });
        if (cb) cb();
        return Promise.resolve();
      },
      onActivated: {
        addListener: (fn) => activatedListeners.push(fn),
      },
      onRemoved: {
        addListener: (fn) => removedListeners.push(fn),
      },
    },
    windows: {
      WINDOW_ID_NONE: -1,
      update: (windowId, props, cb) => {
        callOrder.push(`windows.update:${windowId}`);
        if (props && props.focused) {
          focusedWindowId = windowId;
        }
        chrome.runtime.lastError = null;
        if (cb) cb({ id: windowId, focused: true });
        return Promise.resolve({ id: windowId, focused: true });
      },
      onFocusChanged: {
        addListener: (fn) => focusChangedListeners.push(fn),
      },
    },
  };

  const context = {
    chrome,
    console,
    setTimeout,
    clearTimeout,
    Date,
    Promise,
    Set,
    Map,
    Array,
    Object,
    Number,
    String,
    Boolean,
    Error,
    Uint8Array,
    crypto: { getRandomValues: (arr) => arr.fill(1) },
  };
  context.self = context;
  context.globalThis = context;

  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, 'rules.js'), 'utf8'), context, { filename: 'rules.js' });
  vm.runInContext(fs.readFileSync(path.join(root, 'bg-i18n.js'), 'utf8'), context, { filename: 'bg-i18n.js' });
  vm.runInContext(fs.readFileSync(path.join(root, 'bg-core.js'), 'utf8'), context, { filename: 'bg-core.js' });

  return {
    context,
    tabs,
    callOrder,
    messagesSent,
    getFocusedWindowId: () => focusedWindowId,
    activateTab: async (tabId) => {
      const t = setActiveInWindow(tabId);
      if (t) focusedWindowId = t.windowId;
      for (const fn of activatedListeners) fn({ tabId, windowId: t ? t.windowId : 10 });
      await new Promise((r) => setTimeout(r, 10));
    },
    closeTab: async (tabId) => {
      tabs.delete(tabId);
      for (const fn of removedListeners) await fn(tabId);
      await new Promise((r) => setTimeout(r, 10));
    },
    focusWindow: async (windowId) => {
      focusedWindowId = windowId;
      for (const fn of focusChangedListeners) fn(windowId);
    },
  };
}

(async () => {
  // 1. A -> B -> C 后关闭 B，切回自动落到 A
  const h1 = createHarness();
  await h1.context.restoreGlobalTabHistory();
  await h1.activateTab(1);
  await h1.activateTab(2);
  await h1.activateTab(3);
  await h1.closeTab(2);
  const res1 = await h1.context.performSwitchToLastTab({ source: 'content', senderTabId: 3 });
  assert.strictEqual(res1.success, true, 'should fall back to Tab A when Tab B was closed');
  assert.strictEqual(h1.tabs.get(1).active, true, 'Tab A should become active');

  // 2. 永远不会切回当前活跃标签页（即便 stack[0] 或传入 senderTabId 相等）
  const resSelf = await h1.context.performSwitchToLastTab({ source: 'content', senderTabId: 1 });
  assert.strictEqual(resSelf.success, true);
  assert.strictEqual(h1.tabs.get(3).active, true, 'should switch from Tab 1 to Tab 3, never to itself');

  // 3. 跨窗口切页：先 tabs.update 再 windows.update，且连续两次能稳定在 Tab 1 <-> Tab 4 来回切换
  const h2 = createHarness();
  await h2.context.restoreGlobalTabHistory();
  await h2.activateTab(1); // win 10
  await h2.activateTab(4); // win 20
  h2.callOrder.length = 0;

  const cross1 = await h2.context.performSwitchToLastTab({ source: 'command' });
  assert.strictEqual(cross1.success, true);
  assert.strictEqual(h2.getFocusedWindowId(), 10);
  assert.strictEqual(h2.tabs.get(1).active, true);
  assert.deepStrictEqual(
    h2.callOrder.slice(0, 2),
    ['tabs.update:1', 'windows.update:10'],
    'cross-window switch must activate tab before focusing window',
  );

  // 模拟系统窗口焦点事件触发（应被 programmaticSwitchGuard 忽略，不污染历史）
  await h2.focusWindow(10);
  await new Promise((r) => setTimeout(r, 70));

  const cross2 = await h2.context.performSwitchToLastTab({ source: 'command' });
  assert.strictEqual(cross2.success, true);
  assert.strictEqual(h2.getFocusedWindowId(), 20, 'second switch should return to win 20');
  assert.strictEqual(h2.tabs.get(4).active, true, 'second switch should return to Tab 4');

  // 4. 200ms 内跨来源（command + content）触发只执行一次
  const deduped = await h2.context.performSwitchToLastTab({ source: 'content', senderTabId: 4 });
  assert.strictEqual(deduped.success, true);
  assert.strictEqual(deduped.deduped, true, 'cross-source trigger within 200ms must dedupe');
  assert.strictEqual(h2.tabs.get(4).active, true, 'must stay on Tab 4 without bouncing back');

  console.log('Tab history and switch regression checks passed');
})();
