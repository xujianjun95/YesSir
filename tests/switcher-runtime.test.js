const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');

function makeNode(tag = 'div') {
    const children = [];
    const attrs = new Map();
    const classSet = new Set();
    const style = new Proxy({}, {
        set(target, prop, value) {
            target[prop] = value;
            return true;
        },
        get(target, prop) {
            return target[prop] ?? '';
        },
    });
    const el = {
        tagName: String(tag).toUpperCase(),
        nodeType: 1,
        id: '',
        children,
        style,
        dataset: {},
        innerText: '',
        textContent: '',
        value: '',
        isConnected: true,
        parentNode: null,
        parentElement: null,
        classList: {
            add: (...cls) => cls.forEach((c) => classSet.add(c)),
            remove: (...cls) => cls.forEach((c) => classSet.delete(c)),
            contains: (c) => classSet.has(c),
        },
        setAttribute: (k, v) => {
            attrs.set(k, String(v));
            if (k === 'id') el.id = String(v);
        },
        getAttribute: (k) => attrs.get(k) ?? null,
        appendChild: (child) => {
            if (!child) return child;
            child.parentNode = el;
            child.parentElement = el;
            children.push(child);
            return child;
        },
        append: (...nodes) => nodes.forEach((n) => el.appendChild(n)),
        replaceChildren: (...nodes) => {
            children.length = 0;
            nodes.forEach((n) => el.appendChild(n));
        },
        remove: () => {
            el.isConnected = false;
        },
        addEventListener: () => {},
        removeEventListener: () => {},
        focus: () => {},
        animate: () => ({ cancel() {} }),
        getBoundingClientRect: () => ({ left: 0, top: 0, right: 700, bottom: 620, width: 700, height: 620 }),
        querySelector: (sel) => findOne(el, sel),
        querySelectorAll: (sel) => findAll(el, sel),
        closest: () => null,
        contains: () => false,
    };

    let _innerHTML = '';
    Object.defineProperty(el, 'innerHTML', {
        get: () => _innerHTML,
        set: (html) => {
            _innerHTML = String(html);
            // Parse id="..." and class="..." attributes from template HTML so querySelector works
            const ids = [..._innerHTML.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
            ids.forEach((id) => {
                if (!findOne(el, `#${id}`)) {
                    const stub = makeNode('div');
                    stub.id = id;
                    el.appendChild(stub);
                }
            });
            const classes = [..._innerHTML.matchAll(/\bclass="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/));
            classes.filter(Boolean).forEach((cls) => {
                if (!findOne(el, `.${cls}`)) {
                    const stub = makeNode('div');
                    stub.classList.add(cls);
                    el.appendChild(stub);
                }
            });
        },
    });
    return el;
}

function matchesSelector(node, sel) {
    if (!node) return false;
    if (sel.startsWith('#')) return node.id === sel.slice(1);
    if (sel.startsWith('.')) return node.classList.contains(sel.slice(1));
    return node.tagName.toLowerCase() === sel.toLowerCase();
}

function findOne(rootNode, sel) {
    for (const c of rootNode.children || []) {
        if (matchesSelector(c, sel)) return c;
        const nested = findOne(c, sel);
        if (nested) return nested;
    }
    return null;
}

function findAll(rootNode, sel) {
    const out = [];
    for (const c of rootNode.children || []) {
        if (matchesSelector(c, sel)) out.push(c);
        out.push(...findAll(c, sel));
    }
    return out;
}

const head = makeNode('head');
const body = makeNode('body');
const docEl = makeNode('html');
docEl.append(head, body);

const documentMock = {
    head,
    body,
    documentElement: docEl,
    visibilityState: 'visible',
    activeElement: null,
    createElement: (tag) => makeNode(tag),
    createDocumentFragment: () => makeNode('fragment'),
    getElementById: (id) => findOne(docEl, `#${id}`),
    querySelector: (sel) => findOne(docEl, sel),
    querySelectorAll: (sel) => findAll(docEl, sel),
    addEventListener: () => {},
    removeEventListener: () => {},
    elementsFromPoint: () => [],
};

const windowMock = {
    innerWidth: 1280,
    innerHeight: 800,
    addEventListener: () => {},
    removeEventListener: () => {},
    matchMedia: () => ({ matches: false, addEventListener: () => {} }),
};
windowMock.top = windowMock;
windowMock.self = windowMock;

const context = vm.createContext({
    window: windowMock,
    document: documentMock,
    navigator: { userAgent: 'Macintosh', language: 'zh-CN' },
    location: { protocol: 'https:' },
    getComputedStyle: () => ({ backgroundColor: 'rgb(255, 255, 255)', colorScheme: 'light' }),
    requestAnimationFrame: (fn) => fn(),
    cancelAnimationFrame: () => {},
    setTimeout,
    clearTimeout,
    setInterval: () => 0,
    clearInterval: () => {},
    URL,
    ResizeObserver: class { observe() {} disconnect() {} },
    fetch: () => Promise.resolve({ ok: false, json: async () => ({}) }),
    chrome: {
        i18n: {
            getMessage: (k) => k,
            getUILanguage: () => 'zh-CN',
        },
        runtime: {
            id: 'test-ext',
            lastError: null,
            getURL: (p) => `chrome-extension://test-ext/${p}`,
            sendMessage: (_msg, cb) => { if (typeof cb === 'function') cb({ success: true }); },
            onMessage: { addListener: () => {} },
        },
        storage: {
            local: {
                get: (defaults, cb) => { if (typeof cb === 'function') cb(defaults || {}); },
                set: (_obj, cb) => { if (typeof cb === 'function') cb(); },
            },
            onChanged: { addListener: () => {} },
        },
    },
    console,
});

const scripts = [
    'content.js',
    'content-switcher/00-i18n.js',
    'content-switcher/01-utils-and-state.js',
    'content-switcher/01b-liquid-glass-and-icons.js',
    'content-switcher/02-selection-and-scroll.js',
    'content-switcher/03-build-tab-item.js',
    'content-switcher/04b-switcher-list-bundle.js',
    'content-switcher/04-show-switcher.js',
    'content-switcher/05-hide-and-toasts.js',
];

for (const rel of scripts) {
    const code = fs.readFileSync(path.join(root, rel), 'utf8');
    vm.runInContext(code, context, { filename: rel });
}

assert.strictEqual(typeof context.ysEscapeHtml, 'function', 'ysEscapeHtml must be globally available');
assert.strictEqual(context.ysEscapeHtml('<Tab & "E">'), '&lt;Tab &amp; &quot;E&quot;&gt;');

context.showSwitcher(
    [{ id: 1, title: 'Example', url: 'https://example.com', windowId: 1, active: true }],
    false,
    1
);

const card = documentMock.getElementById('ys-switcher-card');
assert(card, 'showSwitcher must mount #ys-switcher-card without throwing');

console.log('Switcher runtime checks passed');
