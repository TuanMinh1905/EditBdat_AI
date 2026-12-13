const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const rootDir = path.join(__dirname, '..');
const html = readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const workflowHelpSrc = readFileSync(path.join(__dirname, 'workflowHelp.js'), 'utf8');
const mainJs = readFileSync(path.join(rootDir, 'main.js'), 'utf8');

const EXPECTED_TABS = ['create', 'rules', 'source-suggester', 'silver-source', 'clip-splitter', 'premiere-gen', 'settings'];

function extractContainerKeys(sourceHtml) {
  const matches = Array.from(sourceHtml.matchAll(/data-rule-container="([^"]+)"/g));
  return matches.map(m => m[1]);
}

function createFakeDom() {
  class FakeNode {
    constructor(tagName = '') {
      this.tagName = tagName.toUpperCase();
      this.nodeType = 1;
      this.children = [];
      this.childNodes = this.children;
      this.parentNode = null;
      this.style = {};
      this.dataset = {};
      this.attributes = {};
      this._classes = new Set();
      this._listeners = {};
      this._text = '';
      this.id = '';
      this.hidden = false;
      this.disabled = false;
      this.open = false;
      this.tabIndex = 0;
      this.classList = {
        add: (...cls) => cls.forEach(c => this._classes.add(c)),
        remove: (...cls) => cls.forEach(c => this._classes.delete(c)),
        contains: (c) => this._classes.has(c),
      };
    }
    set className(val) {
      this._classes = new Set(String(val || '').split(/\s+/).filter(Boolean));
    }
    get className() {
      return Array.from(this._classes).join(' ');
    }
    set textContent(val) {
      this._text = String(val ?? '');
      this.children = [];
      this.childNodes = this.children;
    }
    get textContent() {
      if (this.children.length === 0) return this._text;
      return this.children.map(c => c.textContent).join('');
    }
    setAttribute(k, v) {
      this.attributes[k] = String(v);
      if (k === 'id') this.id = String(v);
      if (k.startsWith('data-')) {
        const key = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
        this.dataset[key] = String(v);
      }
    }
    getAttribute(k) {
      if (k === 'id' && this.id) return this.id;
      return Object.prototype.hasOwnProperty.call(this.attributes, k) ? this.attributes[k] : null;
    }
    removeAttribute(k) {
      delete this.attributes[k];
    }
    append(...nodes) {
      for (const n of nodes) {
        if (typeof n === 'string') {
          const textNode = { nodeType: 3, textContent: n, parentNode: this };
          this.children.push(textNode);
        } else if (n) {
          n.parentNode = this;
          this.children.push(n);
        }
      }
    }
    insertBefore(newNode, refNode) {
      const idx = this.children.indexOf(refNode);
      if (idx === -1) {
        this.append(newNode);
      } else {
        newNode.parentNode = this;
        this.children.splice(idx, 0, newNode);
      }
      return newNode;
    }
    replaceChildren(...nodes) {
      this.children = [];
      this.childNodes = this.children;
      this._text = '';
      this.append(...nodes);
    }
    addEventListener(type, fn) {
      (this._listeners[type] ||= []).push(fn);
    }
    dispatchEvent(event) {
      event.target = event.target || this;
      event.currentTarget = this;
      if (typeof event.preventDefault !== 'function') event.preventDefault = () => {};
      if (typeof event.stopPropagation !== 'function') {
        event.stopPropagation = () => { event._stopped = true; };
      }
      const list = this._listeners[event.type] || [];
      const results = list.map(fn => fn(event));
      if (!event._stopped && this.parentNode && typeof this.parentNode.dispatchEvent === 'function') {
        return Promise.all(results).then(() => this.parentNode.dispatchEvent(event));
      }
      return Promise.all(results);
    }
    click() {
      return this.dispatchEvent({ type: 'click' });
    }
    focus() {}
    contains(other) {
      if (other === this) return true;
      return this.children.some(c => c.nodeType === 1 && c.contains(other));
    }
    showModal() { this.open = true; }
    close() {
      this.open = false;
      this.dispatchEvent({ type: 'close' });
    }
    getBoundingClientRect() { return { left: 0, right: 500, top: 0, bottom: 500 }; }
    set innerHTML(markup) {
      // Minimal parser for static dialog scaffold inside workflowHelp.js
      this.children = [];
      this.childNodes = this.children;
      if (markup.includes('workflow-title')) {
        const header = new FakeNode('div'); header.className = 'workflow-header';
        const h2 = new FakeNode('h2'); h2.id = 'workflow-title';
        const closeBtn = new FakeNode('button'); closeBtn.setAttribute('data-action', 'close');
        header.append(h2, closeBtn);

        const actions = new FakeNode('div'); actions.className = 'workflow-actions';
        for (const act of ['edit', 'save', 'cancel', 'delete', 'previous', 'shortcuts']) {
          const b = new FakeNode('button'); b.setAttribute('data-action', act);
          actions.append(b);
        }

        const format = new FakeNode('div'); format.className = 'workflow-format';
        const undoBtn = new FakeNode('button'); undoBtn.setAttribute('data-action', 'undo');
        const redoBtn = new FakeNode('button'); redoBtn.setAttribute('data-action', 'redo');
        const fontSel = new FakeNode('select'); fontSel.setAttribute('data-format', 'font');
        const colorIn = new FakeNode('input'); colorIn.setAttribute('data-format', 'color');
        const blockSel = new FakeNode('select'); blockSel.setAttribute('data-format', 'block');
        const sizeSel = new FakeNode('select'); sizeSel.setAttribute('data-format', 'size');
        format.append(undoBtn, redoBtn, fontSel, colorIn, blockSel, sizeSel);

        const shortcuts = new FakeNode('div'); shortcuts.className = 'workflow-shortcuts';
        const confirm = new FakeNode('div'); confirm.className = 'workflow-confirm';
        const cp = new FakeNode('p'); cp.id = 'workflow-confirm-message';
        const cy = new FakeNode('button'); cy.setAttribute('data-confirm', 'yes');
        const cn = new FakeNode('button'); cn.setAttribute('data-confirm', 'no');
        confirm.append(cp, cy, cn);

        const status = new FakeNode('p'); status.className = 'workflow-status';
        const doc = new FakeNode('article'); doc.className = 'workflow-document';
        this.append(header, actions, format, shortcuts, confirm, status, doc);
      } else {
        this._text = markup;
      }
    }
    get innerHTML() {
      return this._text;
    }
    _matches(sel) {
      if (!sel) return false;
      const parts = sel.trim().split('>').map(s => s.trim());
      if (parts.length > 1) return false; // handled in querySelectorAll
      const token = parts[0];
      if (token.startsWith('#')) return this.id === token.slice(1);
      if (token.startsWith('.')) return this._classes.has(token.slice(1).split('.')[0]);
      if (token.startsWith('[') && token.endsWith(']')) {
        const inner = token.slice(1, -1);
        const eqIdx = inner.indexOf('=');
        if (eqIdx === -1) return this.getAttribute(inner) !== null;
        const attr = inner.slice(0, eqIdx);
        const val = inner.slice(eqIdx + 1).replace(/^"|"$/g, '');
        return this.getAttribute(attr) === val;
      }
      return this.tagName.toLowerCase() === token.toLowerCase();
    }
    _find(selector, all) {
      const results = [];
      const selectors = selector.split(',').map(s => s.trim()).filter(Boolean);
      const matchChain = (node, chain) => {
        const tokens = chain.replace(/\s*>\s*/g, ' > ').trim().split(/\s+/);
        const last = tokens[tokens.length - 1];
        if (!node._matches(last)) return false;
        let cur = node;
        let i = tokens.length - 2;
        while (i >= 0) {
          if (tokens[i] === '>') {
            i--;
            cur = cur.parentNode;
            if (!cur) return false;
            if (tokens[i] === ':scope') {
              if (cur !== this) return false;
            } else if (!cur._matches(tokens[i])) {
              return false;
            }
            i--;
          } else {
            cur = cur.parentNode;
            while (cur && !cur._matches(tokens[i])) {
              cur = cur.parentNode;
            }
            if (!cur) return false;
            i--;
          }
        }
        return true;
      };
      const walk = (node) => {
        for (const child of node.children) {
          if (child.nodeType !== 1) continue;
          if (selectors.some(sel => matchChain(child, sel))) {
            results.push(child);
            if (!all) return;
          }
          walk(child);
          if (!all && results.length) return;
        }
      };
      walk(this);
      return all ? results : (results[0] || null);
    }
    querySelector(selector) { return this._find(selector, false); }
    querySelectorAll(selector) { return this._find(selector, true); }
  }

  const document = {
    body: new FakeNode('body'),
    activeElement: null,
    createElement: (tag) => new FakeNode(tag),
    createTextNode: (txt) => ({ nodeType: 3, textContent: String(txt), parentNode: null }),
    getElementById: (id) => document.body.querySelector(`#${id}`),
    querySelector: (sel) => document.body.querySelector(sel),
    querySelectorAll: (sel) => document.body.querySelectorAll(sel),
  };

  return { document, FakeNode };
}

test('official Summary, workflows.css, overview.html and all 7 tab docs exist with valid structure', () => {
  assert.ok(existsSync(path.join(rootDir, 'doc', 'official', 'Summary.md')));
  assert.ok(existsSync(path.join(rootDir, 'doc', 'workflows.css')));
  assert.ok(existsSync(path.join(rootDir, 'doc', 'workflows', 'overview.html')));

  const overview = readFileSync(path.join(rootDir, 'doc', 'workflows', 'overview.html'), 'utf8');
  assert.match(overview, /Phần mềm này dùng để làm gì\?/);
  assert.match(overview, /Thứ tự sử dụng 7 Tab/);

  for (const tab of EXPECTED_TABS) {
    const file = path.join(rootDir, 'doc', 'workflows', `${tab}.html`);
    assert.ok(existsSync(file), `Missing doc/workflows/${tab}.html`);
    const content = readFileSync(file, 'utf8');
    assert.match(content, /Cập nhật 14\/12\/2026/, `${tab}.html should have updated date`);
    assert.match(content, /<h2>Mục đích của Tab này<\/h2>/, `${tab}.html missing Mục đích`);
    assert.match(content, /<h2>Đầu vào &amp; Đầu ra<\/h2>/, `${tab}.html missing Đầu vào & Đầu ra`);
    assert.match(content, /<h2>Từng bước sử dụng chính xác<\/h2>/, `${tab}.html missing Từng bước`);
    assert.match(content, /<h2>Quy tắc, quy ước &amp; Lưu ý quan trọng<\/h2>/, `${tab}.html missing Quy tắc`);
  }

  assert.match(mainJs, /WORKFLOW_TABS\s*=\s*new Set\([^)]*'overview'/);
  for (const tab of EXPECTED_TABS) {
    assert.match(mainJs, new RegExp(`'${tab}'`), `main.js WORKFLOW_TABS missing ${tab}`);
  }
});

test('every data-rule-container in index.html maps 1-to-1 with WORKFLOW_CONTAINER_RULES', () => {
  const htmlKeys = extractContainerKeys(html);
  assert.ok(htmlKeys.length >= 39, `Expected >= 39 containers, found ${htmlKeys.length}`);
  assert.equal(new Set(htmlKeys).size, htmlKeys.length, 'Duplicate data-rule-container in src/index.html');

  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(`${workflowHelpSrc}\nthis.__RULES__ = WORKFLOW_CONTAINER_RULES;`, ctx);
  const rules = ctx.__RULES__;
  const ruleKeys = Object.keys(rules);

  for (const key of htmlKeys) {
    assert.ok(rules[key], `Missing WORKFLOW_CONTAINER_RULES entry for "${key}"`);
    const entry = rules[key];
    assert.ok(EXPECTED_TABS.includes(entry.tab), `Invalid tab "${entry.tab}" on "${key}"`);
    assert.ok(typeof entry.title === 'string' && entry.title.trim().length > 0, `Empty title on "${key}"`);
    assert.ok(typeof entry.purpose === 'string' && entry.purpose.trim().length > 0, `Empty purpose on "${key}"`);
    assert.ok(Array.isArray(entry.steps) && entry.steps.length > 0, `Empty steps on "${key}"`);
    assert.ok(Array.isArray(entry.rules) && entry.rules.length > 0, `Empty rules on "${key}"`);
  }

  for (const key of ruleKeys) {
    assert.ok(htmlKeys.includes(key), `Orphan rule "${key}" not present in src/index.html`);
  }
});

test('initWorkflowHelp mounts Tổng quan button, per-tab buttons, and container "?" dialogs safely', async () => {
  const { document, FakeNode } = createFakeDom();

  const sidebar = new FakeNode('nav');
  sidebar.className = 'sidebar';
  const backendStatus = new FakeNode('div');
  backendStatus.id = 'backend-status';
  sidebar.append(backendStatus);
  document.body.append(sidebar);

  for (const id of EXPECTED_TABS) {
    const tab = new FakeNode('main');
    tab.id = `tab-${id}`;
    document.body.append(tab);
  }

  // Container 1: header with .sg-cls-actions
  const clsCard = new FakeNode('div');
  clsCard.setAttribute('data-rule-container', 'sg-classifications');
  const clsHeader = new FakeNode('div'); clsHeader.className = 'sg-cls-header';
  const clsActions = new FakeNode('div'); clsActions.className = 'sg-cls-actions';
  clsHeader.append(clsActions);
  clsCard.append(clsHeader);
  document.getElementById('tab-source-suggester').append(clsCard);

  // Container 2: header with .log-chevron (verify stopPropagation)
  const spLogCard = new FakeNode('div');
  spLogCard.setAttribute('data-rule-container', 'sp-log');
  const spLogHeader = new FakeNode('div');
  spLogHeader.className = 'sp-card-header log-toggle-header';
  const chevron = new FakeNode('svg'); chevron.className = 'log-chevron';
  spLogHeader.append(chevron);
  let headerToggled = false;
  spLogHeader.addEventListener('click', () => { headerToggled = true; });
  spLogCard.append(spLogHeader);
  document.getElementById('tab-clip-splitter').append(spLogCard);

  // Container 3: banner/pane without standard header + dynamic #sv-req-list-meta untouched
  const svReqPane = new FakeNode('div');
  svReqPane.setAttribute('data-rule-container', 'sv-req-list');
  const svMeta = new FakeNode('div');
  svMeta.id = 'sv-req-list-meta';
  svMeta.textContent = '58 yêu cầu';
  svReqPane.append(svMeta);
  document.getElementById('tab-silver-source').append(svReqPane);

  const calls = [];
  const windowObj = {
    api: {
      getWorkflowDocument: async ({ tab }) => {
        calls.push(tab);
        return { html: `<h1>${tab}</h1><p>Noi dung quy tac.</p>`, revision: `rev-${tab}` };
      },
      saveWorkflowDocument: async () => ({ success: true, revision: 'rev-2' }),
    },
    getSelection: () => ({ rangeCount: 0, removeAllRanges() {}, addRange() {} }),
  };

  class FakeDOMParser {
    parseFromString(str) {
      const body = new FakeNode('body');
      const p = new FakeNode('p');
      p.textContent = str.replace(/<[^>]+>/g, '');
      body.append(p);
      return { body };
    }
  }

  const ctx = {
    document,
    window: windowObj,
    DOMParser: FakeDOMParser,
    console,
  };
  vm.createContext(ctx);
  vm.runInContext(`${workflowHelpSrc}\ninitWorkflowHelp();`, ctx);

  // 1. Sidebar overview button placed before #backend-status
  const overviewBtn = sidebar.querySelector('[data-workflow-doc="overview"]');
  assert.ok(overviewBtn, 'Overview button should be added to sidebar');
  assert.equal(sidebar.children[0], overviewBtn);
  await overviewBtn.click();
  assert.equal(calls[0], 'overview');
  const workflowDialog = document.querySelector('.workflow-dialog');
  assert.equal(workflowDialog.open, true);
  workflowDialog.close();

  // 2. Per-tab buttons
  for (const id of EXPECTED_TABS) {
    const tabBtn = document.getElementById(`tab-${id}`).querySelector('.workflow-help-button');
    assert.ok(tabBtn, `Missing Quy tắc Tab button on tab-${id}`);
    assert.equal(tabBtn.textContent, '📖 Quy tắc Tab');
  }

  // 3. Container "?" buttons mounted properly without modifying dynamic meta
  assert.ok(clsActions.querySelector('[data-rule-key="sg-classifications"]'));
  assert.equal(svMeta.textContent, '58 yêu cầu');
  assert.equal(svMeta.children.length, 0);
  const svBtn = svReqPane.querySelector('[data-rule-key="sv-req-list"]');
  assert.ok(svBtn && svBtn.classList.contains('container-rule-btn-corner'));

  // 4. Clicking "?" inside log header does NOT trigger log toggle and opens container dialog
  const spLogBtn = spLogHeader.querySelector('[data-rule-key="sp-log"]');
  assert.ok(spLogBtn);
  await spLogBtn.click();
  assert.equal(headerToggled, false, 'Clicking "?" must stop propagation to log toggle');
  const containerDialog = document.querySelector('.container-rule-dialog');
  assert.equal(containerDialog.open, true);
  assert.match(containerDialog.querySelector('#container-rule-title').textContent, /Log cắt clip/);

  // 5. Clicking "Xem quy tắc đầy đủ của Tab này" closes container dialog and opens tab doc
  const openFullBtn = containerDialog.querySelector('.container-rule-footer button');
  await openFullBtn.click();
  assert.equal(containerDialog.open, false);
  assert.equal(workflowDialog.open, true);
  assert.equal(calls[calls.length - 1], 'clip-splitter');
});
