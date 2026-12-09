'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const ROOT = path.resolve(__dirname, '..');

function rd(rel) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
}

test('built-in extension pack never translates the Devin Cloud product name', () => {
  // 3.16.16 删掉了 devin.acp.shareUserEdits 设置，所以不能写死那一个 key：
  // 改为对整个内置扩展贡献点表断言——凡是英文里出现 Devin Cloud 的，中文必须原样保留。
  const zh = rd('assets/ext-manifest.zh.json');
  const en = rd('assets/ext-manifest.en.json');
  const keys = Object.keys(en).filter((k) => /Devin Cloud/.test(en[k]));
  for (const k of keys) {
    assert.match(zh[k] || '', /Devin Cloud/, k + ' 必须保留 Devin Cloud');
  }
  for (const [k, v] of Object.entries(zh)) {
    assert.doesNotMatch(v, /Devin 云会话/, k + ' 不应把 Devin Cloud 译成「Devin 云会话」');
  }
});

test('account and billing keep Pro untranslated like Max and Teams', () => {
  const wa = rd('assets/webapp-i18n.json');
  const en = rd('tools/data/webapp-en.json').namespaces;
  assert.equal(en.auth['accountPicker.tierPro'], 'Pro');
  assert.equal(en.billing['planNames.pro'], 'Pro');
  assert.equal(wa.auth['accountPicker.tierPro'], undefined);
  assert.equal(wa.billing['planNames.pro'], undefined);
  assert.equal(wa.auth['accountPicker.tierMax'], undefined);
  assert.equal(wa.billing['planNames.max'], undefined);
});

test('automation and cron date pickers use distinct weekday initials', () => {
  const wa = rd('assets/webapp-i18n.json');
  assert.equal(wa.automations.dayInitialSunday, '日');
  assert.equal(wa.automations.dayInitialSaturday, '六');
  assert.equal(wa.automations.dayInitialTuesday, '二');
  assert.equal(wa.automations.dayInitialThursday, '四');
  assert.equal(wa.ui['crontabEditor.daySun'], '日');
  assert.equal(wa.ui['crontabEditor.daySat'], '六');
  assert.equal(wa.ui['crontabEditor.dayTue'], '二');
  assert.equal(wa.ui['crontabEditor.dayThu'], '四');
});
