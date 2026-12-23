import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import MenuToggle from '../../app/assets/javascript/menuToggle.js';

class Element extends EventTarget {
  constructor() {
    super();
    this.attributes = new Map();
    this.classes = new Set();
    this.classList = {
      toggle: (name, enabled) => enabled ? this.classes.add(name) : this.classes.delete(name)
    };
  }

  getAttribute(name) { return this.attributes.get(name) ?? null; }
  setAttribute(name, value) { this.attributes.set(name, value); }
  focus() { globalThis.document.activeElement = this; }
  click() { this.dispatchEvent(new Event('click')); }
}

function setup() {
  const toggle = new Element();
  const close = new Element();
  const nav = new Element();
  const desktop = new EventTarget();
  const elements = {
    '.masthead .nhsuk-header__menu-toggle': toggle,
    '.masthead .nhsuk-header__navigation-close': close,
    '#header-navigation': nav
  };
  globalThis.document = new EventTarget();
  document.querySelector = (selector) => elements[selector] ?? null;
  globalThis.window = { matchMedia: () => desktop };
  toggle.setAttribute('aria-expanded', 'false');
  MenuToggle();
  return { toggle, close, nav, desktop };
}

afterEach(() => {
  delete globalThis.document;
  delete globalThis.window;
});

test('menu opens and closes, restoring focus', () => {
  const { toggle, close, nav } = setup();
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(nav.classes.has('js-show'), true);

  close.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classes.has('js-show'), false);
  assert.equal(document.activeElement, toggle);

  toggle.click();
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classes.has('js-show'), false);
});

test('Escape and switching to desktop close the menu', () => {
  const { toggle, nav, desktop } = setup();
  toggle.click();
  const escape = new Event('keydown');
  escape.key = 'Escape';
  document.dispatchEvent(escape);
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classes.has('js-show'), false);
  assert.equal(document.activeElement, toggle);

  toggle.click();
  const change = new Event('change');
  change.matches = true;
  desktop.dispatchEvent(change);
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(nav.classes.has('js-show'), false);
});
