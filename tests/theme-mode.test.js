const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const content = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
const switcher = fs.readFileSync(path.join(root, 'content-switcher/04-show-switcher.js'), 'utf8');
const zh = JSON.parse(fs.readFileSync(path.join(root, '_locales/zh_CN/messages.json'), 'utf8'));
const en = JSON.parse(fs.readFileSync(path.join(root, '_locales/en/messages.json'), 'utf8'));

assert(content.includes("return ['system', 'auto', 'light', 'dark'].includes(mode) ? mode : 'auto';"), 'theme must normalize to system/auto/light/dark with auto as default');
assert(content.includes('function ysDetectPageIsDark()'), 'page background brightness detector must exist');
assert(content.includes('function ysResolveThemeMode(mode)'), 'theme must resolve system/auto/light/dark modes');
assert(switcher.includes("className = 'ys-theme-segment'"), 'appearance must use a 4-way segmented control');
assert(switcher.includes("key: 'system'") && switcher.includes("key: 'auto'") && switcher.includes("key: 'light'") && switcher.includes("key: 'dark'"), 'segmented control must include system, auto, light, dark');
assert.strictEqual(zh.menuTheme.message, '外观', 'Chinese menu must label the appearance section');
assert.strictEqual(zh.menuEnglishMode.message, '英文界面', 'Chinese menu must describe the inline language switch');
assert(switcher.includes("const languageSwitch = createSwitch(englishEnabled, ysT('menuEnglishMode'))"), 'language must use an inline switch');
assert(content.includes('// initFloatingWidget();'), 'floating widget bootstrap must remain disabled but recoverable');
assert(switcher.includes('// menu.appendChild(floatToggle);'), 'floating widget menu entry must remain disabled but recoverable');

const menuSource = switcher.slice(switcher.indexOf(
  "chrome.storage.local.get({ showFloatingWidget: true, themeMode: 'light', uiLanguage: 'auto' }",
));
const expectedMenuOrder = [
  "ysT('menuEnglishMode')",
  "ysT('menuTheme')",
  "ysT('menuModifierKeys')",
  "ysT('menuCustomRules')",
  "ysT('menuApiKey')",
  "ysT('menuOnboarding')",
  "ysT('menuRateExtension')",
];
let previousMenuIndex = -1;
expectedMenuOrder.forEach((token) => {
  const currentMenuIndex = menuSource.indexOf(token);
  assert(currentMenuIndex > previousMenuIndex, `menu item order is incorrect around ${token}`);
  previousMenuIndex = currentMenuIndex;
});

console.log('Theme mode checks passed');
