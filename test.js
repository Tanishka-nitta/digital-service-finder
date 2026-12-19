// Run with node test.js. Exercise each page with a small DOM stub.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

class Element {
  constructor() {
    this.children = [];
    this.listeners = {};
    this.attributes = {};
    this.dataset = {};
    this.value = '';
    const classes = new Set();
    this.classList = {
      toggle(name) {
        if (classes.has(name)) { classes.delete(name); return false; }
        classes.add(name);
        return true;
      },
      remove: name => classes.delete(name)
    };
  }
  append(child) { this.children.push(child); }
  replaceChildren() { this.children = []; }
  setAttribute(key, value) { this.attributes[key] = value; }
  addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); }
  fire(type, event = {}) {
    for (const fn of this.listeners[type] || []) fn({ target: this, preventDefault() {}, ...event });
  }
  querySelector(selector) { return (this.parts ||= {})[selector] ||= new Element(); }
  showModal() { this.open = true; }
  close() { this.open = false; this.fire('close'); }
  focus() { this.focused = true; }
}

function loadPage(file, search = '') {
  const html = fs.readFileSync(file, 'utf8');
  const elements = new Map();
  for (const match of html.matchAll(/\bid="([^"]+)"/g)) elements.set('#' + match[1], new Element());
  elements.set('.menu-toggle', new Element());
  if (elements.has('#details')) elements.set('.close-dialog', new Element());
  const get = selector => elements.get(selector) || null;
  const document = {
    querySelector: get,
    querySelectorAll: selector => selector === '.filter' ? get('#filters').children : [],
    createElement: () => new Element(),
    addEventListener() {}
  };
  vm.runInNewContext(fs.readFileSync('script.js', 'utf8'), {
    document, window: {}, location: { search }, URLSearchParams, encodeURIComponent
  });
  for (const target of ['index.html', 'services.html', 'categories.html', 'about.html']) {
    assert.ok(html.includes('href="' + target + '"'), file + ' missing link to ' + target);
  }
  assert.ok(html.includes('aria-current="page" href="' + file + '"'), file + ' missing current navigation');
  get('.menu-toggle').fire('click');
  assert.equal(get('.menu-toggle').attributes['aria-expanded'], 'true');
  return get;
}

const home = loadPage('index.html');
assert.equal(home('#service-grid').children.length, 3);
assert.equal(home('#category-cards').children.length, 4);
const categories = loadPage('categories.html');
assert.equal(categories('#category-cards').children[3].href, 'services.html?category=Entrance%20Exams');
loadPage('about.html');
const directory = loadPage('services.html', '?category=Entrance%20Exams');
assert.equal(directory('#service-grid').children.length, 2);
directory('#filters').children[0].fire('click');
assert.equal(directory('#service-grid').children.length, 12);
directory('#search').value = 'Study Webs of Active Learning';
directory('#search').fire('input');
assert.equal(directory('#service-grid').children.length, 1);
directory('#service-grid').children[0].querySelector('.card-title').fire('click');
assert.equal(directory('#details').open, true);
assert.equal(directory('#detail-title').textContent, 'SWAYAM');
directory('.close-dialog').fire('click');
assert.equal(directory('#details').open, false);
directory('#search').value = 'no matching resource';
directory('#search').fire('input');
assert.equal(directory('#empty-state').hidden, false);
directory('#reset').fire('click');
assert.equal(directory('#service-grid').children.length, 12);
const searchPage = loadPage('services.html', '?q=JEE');
assert.equal(searchPage('#service-grid').children.length, 1);
console.log('Passed page navigation, search, filters, details, reset and menu tests.');
