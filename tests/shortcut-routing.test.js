const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const content = fs.readFileSync(path.join(root, 'content.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));

assert(
  content.includes('if (isOnlyModHeld(event) && event.code === \'KeyE\')'),
  'Mod+E must match exact modifier key via isOnlyModHeld so Cmd+Shift+E etc. do not misfire',
);

assert(
  !content.includes('if (isEditableTarget && !isSwitcherSearchInput) return;'),
  'Mod+E should no longer be skipped inside host page editable elements',
);

assert(
  /chrome\.storage\.onChanged\.addListener[\s\S]*?changes\.modifierKey/.test(content),
  'content.js must sync modifierKey across open tabs via chrome.storage.onChanged',
);

assert(
  /document\.addEventListener\('keydown',[\s\S]*?\n\}, true\);/.test(content),
  'the global shortcut listener must run in capture phase before host pages can stop propagation',
);

assert(
  manifest.commands &&
    manifest.commands.switch_to_last_tab &&
    manifest.commands.switch_to_last_tab.suggested_key &&
    manifest.commands.switch_to_last_tab.suggested_key.mac === 'Command+E',
  'manifest.json must declare global Command+E shortcut for switch_to_last_tab',
);

console.log('Shortcut routing regression checks passed');
