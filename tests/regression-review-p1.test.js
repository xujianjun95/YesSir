const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const bgAiNetwork = fs.readFileSync(path.join(root, 'bg-ai-network.js'), 'utf8');
const showSwitcher = fs.readFileSync(path.join(root, 'content-switcher/04-show-switcher.js'), 'utf8');
const groupingStart = bgAiNetwork.indexOf('async function performBatchAutoGrouping(');
const groupingEnd = bgAiNetwork.indexOf('async function performBatchAutoGroupingApplyGroups(', groupingStart);
const groupingSource = bgAiNetwork.slice(groupingStart, groupingEnd);

assert(
  bgAiNetwork.includes('...(isSigMatch ? cached : {})'),
  'computeAiSnapshotForTabs must not carry stale pageLabel/topic/siteName when tab signature changes',
);

assert(
  !/action:\s*['"]prewarm_ai_snapshot['"]/.test(showSwitcher),
  'showSwitcher must not call prewarm_ai_snapshot directly; it should reuse throttled current-window prewarm',
);

assert(
  groupingSource.includes('const toQuery = structuredRuleResult.unmatchedTabs;'),
  'manual AI grouping must send every structurally unmatched tab to the LLM',
);

assert(
  !groupingSource.includes('results.push({ id: t.id, topic: cached[topicField] })'),
  'manual AI grouping must not lock cached topics before global regrouping',
);

assert(
  groupingSource.includes('仅作参考，不是硬约束'),
  'user category preferences must remain soft guidance during global regrouping',
);

assert(
  groupingSource.includes('ysGetActiveCustomGroupingRules()'),
  'manual AI grouping must load currently active custom rules',
);

assert(
  groupingSource.includes('if (toQuery.length > 0)'),
  'manual AI grouping must skip the AI request when structured rules match every tab',
);

function checkMixedSystemTopics() {
  const splitStart = bgAiNetwork.indexOf('function splitMixedSystemTopics(');
  assert(splitStart >= 0, 'AI grouping must check for mixed business systems');
  const assignments = [
    { id: 1, topic: '📚 教材管理' },
    { id: 2, topic: '📚 教材管理' },
    { id: 3, topic: '📚 教材管理' },
    { id: 4, topic: '📈 投资调研' },
    { id: 5, topic: '📈 投资调研' },
    { id: 6, topic: '📚 教材管理' },
  ];
  const names = ['培育项目管理系统', '普通高等教育本科国家级规划教材评审系统'];
  const tabById = new Map([
    [1, { title: names[0], url: 'https://www.zsjcgz.cn/pyxm/AdminManuscriptList', windowId: 1 }],
    [2, { title: names[1] + '-管理系统', url: 'https://jcps.eqea.edu.cn/ghjcsb/TextbookQualification', windowId: 1 }],
    [3, { title: '项目详情', url: 'https://www.zsjcgz.cn/pyxm/Details', windowId: 1 }],
    [4, { title: '银行分红公告', url: 'https://finance.example.org/dividends', windowId: 1 }],
    [5, { title: '个股研报', url: 'https://reports.example.net/equity', windowId: 1 }],
    [6, { title: names[0], url: 'https://www.zsjcgz.cn/pyxm/AdminManuscriptList', windowId: 2 }],
  ]);
  const context = vm.createContext({ assignments, tabById, URL });
  vm.runInContext(bgAiNetwork.slice(splitStart, groupingStart), context);
  const systemTabIds = vm.runInContext('splitMixedSystemTopics(assignments, tabById)', context);
  assert.deepStrictEqual(assignments.map(({ topic }) => topic), [
    '📁 ' + names[0], '📁 ' + names[1], '📁 ' + names[0],
    '📈 投资调研', '📈 投资调研', '📚 教材管理',
  ]);
  assert.deepStrictEqual(Array.from(systemTabIds), [1, 2, 3]);
}

async function checkStandaloneTabs() {
  const grouped = [];
  const ungrouped = [];
  const warnings = [];
  const applyGroupsEnd = bgAiNetwork.indexOf('async function fetchSearchSuggestions(', groupingEnd);
  const context = vm.createContext({
    chrome: {
      tabs: {
        group: async ({ tabIds, createProperties: { windowId } }) => grouped.push({
          tabIds: Array.from(tabIds),
          windowId,
        }),
        query: async ({ windowId, active }) => {
          if (active) return [{ id: 6, windowId: 1 }, { id: 13, windowId: 3 }];
          if (windowId === 4) {
            // 分类期间关闭了一个标签，实际只剩 4 个。
            return [16, 17, 18, 19].map((id) => ({ id }));
          }
          assert.strictEqual(windowId, 3);
          return [11, 12, 13, 14, 15].map((id) => ({ id, active: id === 13 }));
        },
        ungroup: async (tabId) => {
          if (tabId === 10) throw new Error('Tab closed');
          ungrouped.push(tabId);
        },
      },
    },
    updateTabGroupProgrammatically: async (id, { title, color, collapsed }) => {
      Object.assign(grouped[id - 1], { title, color, collapsed });
    },
    TAB_GROUP_COLORS: ['blue'],
    console: { warn: (...args) => warnings.push(args) },
    shouldCollapseTabGroup: (tabIds, activeTabId) => !tabIds.includes(activeTabId),
    topics: new Map([
      ['📁 培育', new Map([[1, [1, 2, 3]], [2, [7]]])],
      ['🛍️ 淘宝订单', new Map([[1, [4]]])],
      ['🌤️ 天气预报', new Map([[1, [5]]])],
      ['📁 新时代', new Map([[1, [6]]])],
      ['已关闭的标签', new Map([[2, [10]]])],
      ['🗂️ 零碎浏览', new Map([[1, [8, 9]]])],
      ['🙋 问答', new Map([[3, [11]]])],
      ['🎬 视频', new Map([[3, [12]]])],
      ['📦 订单', new Map([[3, [13]]])],
      ['🎵 音乐', new Map([[3, [14]]])],
      ['📚 教材', new Map([[3, [15]]])],
      ['未分组', new Map([[4, [16, 17, 18, 19, 20]]])],
      ['📁 规划教材评审系统', new Map([[1, [21]]])],
    ]),
  });
  const reservedTopicStart = bgAiNetwork.indexOf('function isReservedTopic(');
  vm.runInContext(bgAiNetwork.slice(reservedTopicStart, groupingStart), context);
  vm.runInContext(bgAiNetwork.slice(groupingEnd, applyGroupsEnd), context);
  const result = await vm.runInContext(
    'performBatchAutoGroupingApplyGroups(topics, 1, { "📁 新时代": "green" }, "其他标签", new Set([21]))',
    context,
  );
  assert.deepStrictEqual(grouped, [
    { tabIds: [1, 2, 3], windowId: 1, title: '📁 培育', color: 'blue', collapsed: true },
    { tabIds: [6], windowId: 1, title: '📁 新时代', color: 'green', collapsed: false },
    { tabIds: [21], windowId: 1, title: '📁 规划教材评审系统', color: 'blue', collapsed: true },
    { tabIds: [11, 12, 14, 15], windowId: 3, title: '其他标签', color: 'grey', collapsed: true },
  ]);
  assert.deepStrictEqual(ungrouped.sort((a, b) => a - b), [4, 5, 7, 8, 9, 13, 16, 17, 18, 19]);
  assert.strictEqual(result.groupCount, 4);
  assert.strictEqual(result.appliedTopics.get(4), null);
  assert.strictEqual(result.appliedTopics.get(6), '📁 新时代');
  assert.strictEqual(result.appliedTopics.get(11), '其他标签');
  assert.strictEqual(result.appliedTopics.has(10), false);
  assert.strictEqual(result.ungroupFailed, true);
  assert.strictEqual(warnings.length, 1);
  assert.strictEqual(vm.runInContext('isReservedTopic("其他标签") && isReservedTopic("Other tabs")', context), true);
}

async function checkTabStripOrder() {
  const windows = new Map([
    [1, [
      { id: 1, index: 0, groupId: -1, pinned: true },
      { id: 2, index: 1, groupId: -1 },
      { id: 3, index: 2, groupId: 100, active: true },
      { id: 4, index: 3, groupId: -1 },
      { id: 5, index: 4, groupId: 200 },
      { id: 6, index: 5, groupId: -1 },
    ]],
    [2, [
      { id: 7, index: 0, groupId: 300, active: true },
      { id: 8, index: 1, groupId: -1 },
    ]],
    [3, [
      { id: 9, index: 0, groupId: -1, active: true },
      { id: 10, index: 1, groupId: -1 },
    ]],
  ]);
  const moves = [];
  const openedGroups = [];
  const context = vm.createContext({
    chrome: {
      tabGroups: {
        TAB_GROUP_ID_NONE: -1,
        update: async (groupId, { collapsed }) => {
          assert.strictEqual(collapsed, false);
          openedGroups.push(groupId);
        },
        move: async (groupId, options) => {
          assert.strictEqual(options.index, -1);
          assert.strictEqual(options.windowId, undefined);
          moves.push(groupId);
          const tabs = windows.get(1);
          windows.set(1, [
            ...tabs.filter((tab) => tab.groupId !== groupId),
            ...tabs.filter((tab) => tab.groupId === groupId),
          ]);
        },
      },
      tabs: {
        query: async ({ windowId, windowType }) => {
          assert.strictEqual(windowType, 'normal');
          return [...windows.get(windowId)].reverse();
        },
        move: async (ids, options) => {
          assert.strictEqual(options.index, -1);
          assert.strictEqual(options.windowId, undefined);
          moves.push(Array.from(ids));
          const tabs = windows.get(1);
          windows.set(1, [
            ...tabs.filter((tab) => !ids.includes(tab.id)),
            ...Array.from(ids, (id) => tabs.find((tab) => tab.id === id)),
          ]);
        },
      },
    },
  });
  const orderStart = bgAiNetwork.indexOf('async function orderAiGroupedTabStrip(');
  const orderEnd = bgAiNetwork.indexOf('async function fetchSearchSuggestions(', orderStart);
  vm.runInContext(bgAiNetwork.slice(orderStart, orderEnd), context);
  await vm.runInContext('orderAiGroupedTabStrip(1)', context);
  await vm.runInContext('orderAiGroupedTabStrip(2)', context);
  await vm.runInContext('orderAiGroupedTabStrip(3)', context);
  assert.deepStrictEqual(openedGroups, [100, 300]);
  assert.deepStrictEqual(moves, [100, [2, 4, 6]]);
  assert.deepStrictEqual(windows.get(1).map((tab) => tab.id), [1, 5, 3, 2, 4, 6]);
}

checkMixedSystemTopics();
Promise.all([checkStandaloneTabs(), checkTabStripOrder()]).then(() => {
  console.log('P1 regression checks passed');
}).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
