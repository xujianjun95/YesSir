// bg-core.js — 标签轨迹、favicon 缓存、设备 UUID（由 background.js importScripts 加载）
// ─── 全局标签页轨迹（Mod+E 切回「上一个看过的」标签页，可跨窗口） ───
const TAB_HISTORY_MAX_ENTRIES = 20;
const globalTabHistory = { stack: [], current: null, last: null };
const TAB_HISTORY_STORAGE_KEY = 'globalTabHistoryV1';
let tabHistoryReadyResolve;
const tabHistoryReady = new Promise((resolve) => {
    tabHistoryReadyResolve = resolve;
});
let tabHistoryQueue = Promise.resolve();
let windowFocusTimer = null;
let programmaticSwitchGuard = null;
let lastSwitchTrigger = { source: '', at: 0 };

function enqueueTabHistoryTask(fn) {
    const next = tabHistoryQueue.then(fn, fn);
    tabHistoryQueue = next.catch(() => {});
    return next;
}

function callChromeAsync(fn, ...args) {
    return new Promise((resolve, reject) => {
        let settled = false;
        const done = (res) => {
            if (settled) return;
            settled = true;
            if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.lastError) {
                reject(new Error(chrome.runtime.lastError.message || String(chrome.runtime.lastError)));
            } else {
                resolve(res);
            }
        };
        try {
            const ret = fn(...args, done);
            if (ret && typeof ret.then === 'function') {
                ret.then(
                    (val) => {
                        if (!settled) {
                            settled = true;
                            resolve(val);
                        }
                    },
                    (err) => {
                        if (!settled) {
                            settled = true;
                            reject(err);
                        }
                    },
                );
            }
        } catch (err) {
            if (!settled) {
                settled = true;
                reject(err);
            }
        }
    });
}

function syncGlobalTabHistoryPointers() {
    globalTabHistory.current = globalTabHistory.stack[0] || null;
    globalTabHistory.last = globalTabHistory.stack[1] || null;
}

function normalizeHistoryItem(item) {
    if (!item || typeof item !== 'object') return null;
    const rawId = item.tabId != null ? item.tabId : item.id;
    const tabId = Number(rawId);
    const windowId = Number(item.windowId);
    if (!Number.isFinite(tabId) || !Number.isFinite(windowId)) return null;
    return {
        tabId,
        windowId,
        title: item.title ? String(item.title) : '(无标题)',
        url: item.url ? String(item.url) : '',
        favIconUrl: item.favIconUrl ? String(item.favIconUrl) : '',
    };
}

function upsertTabHistoryItem(item) {
    if (!item) return false;
    const head = globalTabHistory.stack[0];
    if (head && head.tabId === item.tabId) {
        const changed =
            head.windowId !== item.windowId ||
            head.title !== item.title ||
            head.url !== item.url ||
            head.favIconUrl !== item.favIconUrl;
        globalTabHistory.stack[0] = item;
        syncGlobalTabHistoryPointers();
        return changed;
    }
    const filtered = globalTabHistory.stack.filter((entry) => entry && entry.tabId !== item.tabId);
    filtered.unshift(item);
    globalTabHistory.stack = filtered.slice(0, TAB_HISTORY_MAX_ENTRIES);
    syncGlobalTabHistoryPointers();
    return true;
}

async function restoreGlobalTabHistory() {
    try {
        const stored = await chrome.storage.local.get(TAB_HISTORY_STORAGE_KEY);
        const raw = stored[TAB_HISTORY_STORAGE_KEY];
        const restored = [];
        const seenIds = new Set();
        const pushUnique = (candidate) => {
            const norm = normalizeHistoryItem(candidate);
            if (!norm || seenIds.has(norm.tabId)) return;
            seenIds.add(norm.tabId);
            restored.push(norm);
        };
        if (raw && typeof raw === 'object') {
            if (Array.isArray(raw.stack)) {
                raw.stack.forEach(pushUnique);
            } else {
                pushUnique(raw.current);
                pushUnique(raw.last);
            }
        }

        let aliveIds = null;
        try {
            const allTabs = await callChromeAsync(chrome.tabs.query.bind(chrome.tabs), {});
            if (Array.isArray(allTabs)) {
                aliveIds = new Set(allTabs.map((t) => t.id));
            }
        } catch (_) {}

        globalTabHistory.stack = (aliveIds ? restored.filter((item) => aliveIds.has(item.tabId)) : restored)
            .slice(0, TAB_HISTORY_MAX_ENTRIES);

        try {
            const activeTabs = await callChromeAsync(chrome.tabs.query.bind(chrome.tabs), {
                active: true,
                lastFocusedWindow: true,
            });
            const activeTab = Array.isArray(activeTabs) && activeTabs[0] ? activeTabs[0] : null;
            if (activeTab && (!globalTabHistory.stack[0] || globalTabHistory.stack[0].tabId !== activeTab.id)) {
                upsertTabHistoryItem(normalizeHistoryItem(activeTab));
            }
        } catch (_) {}

        syncGlobalTabHistoryPointers();
    } catch (error) {
        console.warn('恢复全局标签页轨迹失败:', error);
    } finally {
        tabHistoryReadyResolve();
    }
}

async function persistGlobalTabHistory() {
    try {
        await chrome.storage.local.set({
            [TAB_HISTORY_STORAGE_KEY]: {
                stack: globalTabHistory.stack,
                current: globalTabHistory.current,
                last: globalTabHistory.last,
                updatedAt: Date.now(),
            },
        });
    } catch (error) {
        console.warn('持久化全局标签页轨迹失败:', error);
    }
}

function updateGlobalTab(tabId) {
    return enqueueTabHistoryTask(async () => {
        await tabHistoryReady;
        let tab = null;
        try {
            tab = await callChromeAsync(chrome.tabs.get.bind(chrome.tabs), tabId);
        } catch (_) {
            return;
        }
        if (!tab) return;
        const item = normalizeHistoryItem(tab);
        if (!item) return;
        const changed = upsertTabHistoryItem(item);
        saveFaviconToCache(item.url, item.favIconUrl);
        if (changed) {
            void persistGlobalTabHistory();
        }
    });
}

async function getLastSwitchableTab(excludeTabId = null) {
    await tabHistoryReady;
    await tabHistoryQueue;

    let currentTabId =
        excludeTabId != null && Number.isFinite(Number(excludeTabId)) ? Number(excludeTabId) : null;
    if (currentTabId == null) {
        try {
            const activeTabs = await callChromeAsync(chrome.tabs.query.bind(chrome.tabs), {
                active: true,
                lastFocusedWindow: true,
            });
            if (Array.isArray(activeTabs) && activeTabs[0]) {
                currentTabId = activeTabs[0].id;
            }
        } catch (_) {}
    }

    let hadStale = false;
    let dirty = false;
    let found = null;
    const nextStack = [];

    for (const item of globalTabHistory.stack) {
        if (!item || !Number.isFinite(item.tabId)) continue;
        if (!found && item.tabId !== currentTabId) {
            try {
                const tab = await callChromeAsync(chrome.tabs.get.bind(chrome.tabs), item.tabId);
                if (tab) {
                    const updatedItem = normalizeHistoryItem(tab) || item;
                    nextStack.push(updatedItem);
                    found = { tab, item: updatedItem };
                    continue;
                }
            } catch (_) {
                // 标签已关闭，剔除并继续向历史栈更早项回退
            }
            hadStale = true;
            dirty = true;
            continue;
        }
        nextStack.push(item);
    }

    if (dirty) {
        globalTabHistory.stack = nextStack;
        syncGlobalTabHistoryPointers();
        void persistGlobalTabHistory();
    }

    return {
        tab: found ? found.tab : null,
        item: found ? found.item : null,
        currentTabId,
        hadStale,
    };
}

function sendTabMessageSafe(tabId, payload) {
    try {
        const ret = chrome.tabs.sendMessage(tabId, payload, () => void chrome.runtime.lastError);
        if (ret && typeof ret.catch === 'function') {
            ret.catch(() => {});
        }
    } catch (_) {}
}

async function performSwitchToLastTab({ source = 'content', senderTabId = null } = {}) {
    const now = Date.now();
    if (lastSwitchTrigger.source && source !== lastSwitchTrigger.source && now - lastSwitchTrigger.at < 200) {
        return { success: true, deduped: true };
    }
    lastSwitchTrigger = { source, at: now };

    const { tab, currentTabId, hadStale } = await getLastSwitchableTab(senderTabId);
    if (!tab) {
        const reason = hadStale ? 'gone' : 'no_last';
        if (source === 'command' && currentTabId != null) {
            const msgKey = reason === 'gone' ? 'toastPrevTabClosed' : 'toastNoPrevTab';
            const fallbackMsg = reason === 'gone' ? '上一个标签页已关闭' : '暂无上一个看过的标签页';
            const message = typeof bgT === 'function' ? bgT(msgKey) : fallbackMsg;
            sendTabMessageSafe(currentTabId, {
                action: 'show_message_toast',
                message,
                durationMs: 2800,
            });
        }
        return { success: false, reason };
    }

    if (currentTabId != null && (!globalTabHistory.stack[0] || globalTabHistory.stack[0].tabId !== currentTabId)) {
        try {
            const currentTab = await callChromeAsync(chrome.tabs.get.bind(chrome.tabs), currentTabId);
            if (currentTab) {
                await enqueueTabHistoryTask(async () => {
                    const currentItem = normalizeHistoryItem(currentTab);
                    if (currentItem) upsertTabHistoryItem(currentItem);
                });
            }
        } catch (_) {}
    }

    programmaticSwitchGuard = {
        targetTabId: tab.id,
        targetWindowId: tab.windowId,
        expiresAt: Date.now() + 800,
    };

    try {
        await callChromeAsync(chrome.tabs.update.bind(chrome.tabs), tab.id, { active: true });
    } catch (err) {
        return {
            success: false,
            reason: 'tab',
            message: err && err.message ? String(err.message) : String(err),
        };
    }

    try {
        await callChromeAsync(chrome.windows.update.bind(chrome.windows), tab.windowId, { focused: true });
    } catch (err) {
        return {
            success: false,
            reason: 'window',
            message: err && err.message ? String(err.message) : String(err),
        };
    }

    await updateGlobalTab(tab.id);

    sendTabMessageSafe(tab.id, { action: 'force_hide_switcher' });
    sendTabMessageSafe(tab.id, {
        action: 'show_message_toast',
        message: typeof bgT === 'function' ? bgT('bgSwitchSuccess') : '已切换回上一个标签页',
        durationMs: 2800,
    });
    return { success: true };
}

chrome.tabs.onActivated.addListener((activeInfo) => {
    void updateGlobalTab(activeInfo.tabId);
});

chrome.tabs.onRemoved.addListener(async (tabId) => {
    void enqueueTabHistoryTask(async () => {
        await tabHistoryReady;
        const prevLen = globalTabHistory.stack.length;
        if (prevLen > 0) {
            globalTabHistory.stack = globalTabHistory.stack.filter((item) => item && item.tabId !== tabId);
            if (globalTabHistory.stack.length !== prevLen) {
                syncGlobalTabHistoryPointers();
                void persistGlobalTabHistory();
            }
        }
    });

    const stored = await chrome.storage.local.get('ysPinnedTabs').catch(() => ({}));
    const pinned = stored && stored.ysPinnedTabs;
    if (!pinned) return;
    const clean = (arr) => (Array.isArray(arr) ? arr.map((s) => (s && s.tabId === tabId ? null : s)) : arr);
    // 兼容新格式 { slots, side } 和旧格式 { left, right }
    if (Array.isArray(pinned.slots)) {
        if (!pinned.slots.some((s) => s && s.tabId === tabId)) return;
        await chrome.storage.local.set({ ysPinnedTabs: { slots: clean(pinned.slots), side: pinned.side || 'left' } }).catch(() => {});
    } else {
        const { left = [], right = [] } = pinned;
        const hit = (arr) => Array.isArray(arr) && arr.some((s) => s && s.tabId === tabId);
        if (!hit(left) && !hit(right)) return;
        await chrome.storage.local.set({ ysPinnedTabs: { left: clean(left), right: clean(right) } }).catch(() => {});
    }
    // 通知各 content script 实时更新面板
    const tabs = await chrome.tabs.query({}).catch(() => []);
    tabs.forEach((t) => {
        chrome.tabs.sendMessage(t.id, { action: 'pinned_tab_removed', tabId }, () => void chrome.runtime.lastError);
    });
});

// SW 启动时清理已失效的置顶 tabId。
// 浏览器重启后 tab.id 全部重新分配，storage 里 ysPinnedTabs 保留的是上次 session 的 id，
// 100% 失效，必须在面板初始化前清掉，否则用户看到的是"显示老 favicon 但点不动"的死置顶。
(async () => {
    try {
        const stored = await chrome.storage.local.get('ysPinnedTabs');
        const pinned = stored && stored.ysPinnedTabs;
        if (!pinned) return;
        const tabs = await chrome.tabs.query({});
        const aliveIds = new Set((tabs || []).map((t) => t.id));
        const prune = (arr) => (Array.isArray(arr) ? arr.map((s) => (s && aliveIds.has(s.tabId) ? s : null)) : arr);
        let toWrite = null;
        if (Array.isArray(pinned.slots)) {
            const pruned = prune(pinned.slots);
            if (pruned.some((s, i) => s !== pinned.slots[i])) {
                toWrite = { slots: pruned, side: pinned.side || 'left' };
            }
        } else if (pinned.left || pinned.right) {
            const l = prune(pinned.left || []);
            const r = prune(pinned.right || []);
            const diff = (a, b) => (a || []).some((s, i) => s !== (b || [])[i]);
            if (diff(l, pinned.left) || diff(r, pinned.right)) {
                toWrite = { left: l, right: r };
            }
        }
        if (toWrite) await chrome.storage.local.set({ ysPinnedTabs: toWrite });
    } catch (err) {
        console.warn('启动时 prune 置顶失败:', err);
    }
})();

chrome.windows.onFocusChanged.addListener((windowId) => {
    if (windowId === chrome.windows.WINDOW_ID_NONE) return;
    if (windowFocusTimer) {
        clearTimeout(windowFocusTimer);
        windowFocusTimer = null;
    }
    if (
        programmaticSwitchGuard &&
        Date.now() < programmaticSwitchGuard.expiresAt &&
        programmaticSwitchGuard.targetWindowId === windowId
    ) {
        return;
    }
    windowFocusTimer = setTimeout(() => {
        windowFocusTimer = null;
        if (
            programmaticSwitchGuard &&
            Date.now() < programmaticSwitchGuard.expiresAt &&
            programmaticSwitchGuard.targetWindowId === windowId
        ) {
            return;
        }
        chrome.tabs.query({ active: true, windowId }, (tabs) => {
            if (chrome.runtime.lastError || !tabs || tabs.length === 0) return;
            const activeTab = tabs[0];
            if (globalTabHistory.stack[0] && globalTabHistory.stack[0].tabId === activeTab.id) return;
            void updateGlobalTab(activeTab.id);
        });
    }, 50);
});

// ─── 图标缓存：兜底睡眠/恢复标签页缺失的 favIconUrl ─────────────────────────────
const FAVICON_CACHE_KEY = 'ysFaviconCacheV1';
const FAVICON_CACHE_MAX_ENTRIES = 1200;
const FAVICON_CACHE_TRIM_TO = 900;
let faviconCache = {};
let faviconCacheWriteTimer = null;

async function restoreFaviconCache() {
    try {
        const stored = await chrome.storage.local.get(FAVICON_CACHE_KEY);
        const raw = stored[FAVICON_CACHE_KEY];
        if (raw && typeof raw === 'object') faviconCache = raw;
    } catch (error) {
        console.warn('恢复 favicon 缓存失败:', error);
    }
}

function queuePersistFaviconCache() {
    if (faviconCacheWriteTimer) return;
    faviconCacheWriteTimer = setTimeout(async () => {
        faviconCacheWriteTimer = null;
        try {
            const entries = Object.entries(faviconCache);
            if (entries.length > FAVICON_CACHE_MAX_ENTRIES) {
                // 软裁剪：保留最后写入的一段，避免缓存无限增长
                faviconCache = Object.fromEntries(entries.slice(-FAVICON_CACHE_TRIM_TO));
            }
            await chrome.storage.local.set({ [FAVICON_CACHE_KEY]: faviconCache });
        } catch (error) {
            console.warn('持久化 favicon 缓存失败:', error);
        }
    }, 200);
}

function isUsableFaviconUrl(iconUrl) {
    const s = String(iconUrl || '').trim();
    if (!s) return false;
    if (/^chrome(-extension)?:\/\//i.test(s)) return false;
    return /^https?:\/\//i.test(s);
}

function saveFaviconToCache(url, iconUrl) {
    if (!isUsableFaviconUrl(iconUrl)) return;
    const domain = getDomainFromUrl(url);
    if (!domain) return;
    if (faviconCache[domain] === iconUrl) return;
    faviconCache[domain] = iconUrl;
    queuePersistFaviconCache();
}

// ─── 设备 UUID（中转限流用，首次生成后持久化） ───
const DEVICE_UUID_KEY = 'ysDeviceUUID';
let _deviceUUID = null;
async function getDeviceUUID() {
    if (_deviceUUID) return _deviceUUID;
    const stored = await chrome.storage.local.get(DEVICE_UUID_KEY);
    if (stored[DEVICE_UUID_KEY]) {
        _deviceUUID = stored[DEVICE_UUID_KEY];
        return _deviceUUID;
    }
    // 生成 UUID v4
    const arr = new Uint8Array(16);
    crypto.getRandomValues(arr);
    arr[6] = (arr[6] & 0x0f) | 0x40;
    arr[8] = (arr[8] & 0x3f) | 0x80;
    const hex = Array.from(arr).map((b) => b.toString(16).padStart(2, '0')).join('');
    _deviceUUID = `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
    await chrome.storage.local.set({ [DEVICE_UUID_KEY]: _deviceUUID });
    return _deviceUUID;
}
