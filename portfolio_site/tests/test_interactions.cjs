const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const root = process.env.SITE_OUTPUT ? path.resolve(process.env.SITE_OUTPUT) : path.resolve(__dirname, '..', 'build');

function page() {
  const dom = new JSDOM(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), {
    url: 'https://example.test/', runScripts: 'outside-only'
  });
  dom.window.eval(fs.readFileSync(path.join(root, 'assets/app.js'), 'utf8'));
  return dom;
}

test('mobile navigation opens, follows links and closes accessibly', async () => {
  const dom = page(), doc = dom.window.document;
  const button = doc.querySelector('#menu-toggle'), menu = doc.querySelector('#mobile-menu');
  assert.equal(menu.hidden, true);
  button.click();
  assert.equal(menu.hidden, false);
  assert.equal(button.getAttribute('aria-expanded'), 'true');
  menu.querySelector('a[href="#projects"]').click();
  assert.equal(menu.hidden, true);
  assert.equal(button.getAttribute('aria-expanded'), 'false');
  await new Promise(resolve => setTimeout(resolve, 20));
  assert.equal(dom.window.location.hash, '#projects');
  dom.window.close();
});

test('form validates, displays honest demo feedback, then resets', () => {
  const dom = page(), doc = dom.window.document, form = doc.querySelector('form');
  assert.equal(form.checkValidity(), false);
  doc.querySelector('#name').value = 'Alex';
  doc.querySelector('#email').value = 'alex@example.test';
  doc.querySelector('#message').value = 'Hello';
  assert.equal(form.checkValidity(), true);
  let callback;
  dom.window.setTimeout = fn => { callback = fn; return 1; };
  form.requestSubmit();
  assert.equal(form.hidden, true);
  assert.equal(doc.querySelector('#contact-feedback').hidden, false);
  assert.match(doc.querySelector('#contact-feedback').textContent, /No message was sent/);
  callback();
  assert.equal(form.hidden, false);
  assert.equal(doc.querySelector('#name').value, '');
  assert.equal(doc.querySelector('#contact-feedback').hidden, true);
  dom.window.close();
});

test('scroll updates the active section and navbar', () => {
  const dom = page(), doc = dom.window.document;
  ['home', 'about', 'skills', 'projects', 'contact'].forEach((id, index) => {
    Object.defineProperty(doc.getElementById(id), 'offsetTop', { value: index * 500 });
    Object.defineProperty(doc.getElementById(id), 'offsetHeight', { value: 500 });
  });
  Object.defineProperty(dom.window, 'scrollY', { value: 1000 });
  dom.window.dispatchEvent(new dom.window.Event('scroll'));
  assert.equal(doc.querySelector('nav a[href="#skills"]').getAttribute('aria-current'), 'location');
  assert.equal(doc.querySelector('#navbar').classList.contains('bg-white/80'), true);
  dom.window.close();
});
