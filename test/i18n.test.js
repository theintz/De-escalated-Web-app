const test = require('node:test');
const assert = require('node:assert/strict');
const Menu = require('../js/menu.js');
const I18n = require('../js/i18n.js');

test('English and German have the same interface strings', () => {
  assert.deepEqual(Object.keys(I18n.STRINGS.de).sort(), Object.keys(I18n.STRINGS.en).sort());
  for (const lang of I18n.LANGS) {
    for (const [key, text] of Object.entries(I18n.STRINGS[lang])) assert.ok(text.trim(), `${lang} ${key}`);
  }
});

test('placeholders match between languages', () => {
  const vars = (s) => (s.match(/\{\w+\}/g) || []).sort();
  for (const key of Object.keys(I18n.STRINGS.en)) {
    assert.deepEqual(vars(I18n.STRINGS.de[key]), vars(I18n.STRINGS.en[key]), key);
  }
});

test('every category, item, answer and result group has German text', () => {
  const de = I18n.create('de', Menu);
  assert.equal(I18n.MENU_DE.categories.length, Menu.CATEGORIES.length);
  assert.equal(I18n.MENU_DE.items.length, Menu.ITEM_COUNT);
  for (let slot = 0; slot < Menu.ITEM_COUNT; slot++) assert.ok(de.item(slot), `slot ${slot}`);
  for (const r of Menu.RATINGS) {
    const t = de.rating(r.value);
    assert.ok(t.label && t.short && t.description, `rating ${r.value}`);
  }
  for (const key of Object.keys(Menu.TIERS)) assert.ok(de.tier(key).label && de.tier(key).description, key);
});

test('German items line up with their English slots', () => {
  const de = I18n.create('de', Menu);
  const en = I18n.create('en', Menu);
  assert.equal(en.item(0), 'Marriage');
  assert.equal(de.item(0), 'Heirat');
  assert.equal(en.item(72), 'Balance of time together and apart');
  assert.equal(de.item(72), 'Ausgewogenheit von gemeinsamer und getrennter Zeit');
  assert.match(en.item(78), /^Equal\/fair share of joint costs/);
  assert.match(de.item(78), /^Gleiche\/faire Aufteilung gemeinsamer Kosten/);
  assert.equal(de.category(7), 'Autonomie');
});

test('code errors are translated, with their details', () => {
  const de = I18n.create('de', Menu);
  const en = I18n.create('en', Menu);
  const code = Menu.encode(Array(Menu.ITEM_COUNT).fill(Menu.MUST));
  const errorFor = (c) => { try { Menu.decode(c); } catch (e) { return e; } };
  const bad = errorFor(code.slice(0, 3) + 'U' + code.slice(4));
  assert.equal(bad.code, 'char');
  assert.equal(de.error(bad), '„U“ ist kein gültiges Zeichen.');
  assert.equal(en.error(bad), bad.message);
  for (const c of ['', code.slice(0, -2), '9' + code.slice(1)]) {
    const err = errorFor(c);
    assert.ok(I18n.MENU_DE.errors[err.code], `missing German error for ${err.code}`);
  }
});

test('interface strings fill in placeholders', () => {
  const de = I18n.create('de', Menu);
  assert.equal(de.t('form.progress', { done: 3, total: 79 }), '3 von 79 beantwortet');
});

test('English is the default language', () => {
  assert.equal(I18n.DEFAULT_LANG, 'en');
  assert.equal(I18n.create('xx', Menu).lang, 'en');
});

test('compare rows carry slots and category indexes for translation', () => {
  const answers = Array(Menu.ITEM_COUNT).fill(Menu.LIKE);
  const { categories } = Menu.compare(
    { answers, custom: [{ category: 1, text: 'Mine', rating: Menu.MUST }] },
    { answers, custom: [] });
  assert.deepEqual(categories.map((c) => c.index), [0, 1, 2, 3, 4, 5, 6, 7]);
  assert.equal(categories[0].rows[0].slot, 0);
  assert.equal(categories[6].rows.at(-1).slot, 78);
  assert.equal(categories[1].rows.at(-1).slot, null);
});
