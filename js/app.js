(function () {
  'use strict';
  const M = window.Menu;
  const I = window.I18n;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  // ---- storage (best effort: may be unavailable in private mode) ----
  const KEYS = ['rm.draft', 'rm.custom', 'rm.myCode', 'rm.partnerCode', 'rm.lang'];
  const store = {
    get(key) {
      try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    clear() {
      try { KEYS.forEach((k) => localStorage.removeItem(k)); } catch (e) { /* ignore */ }
    },
  };

  // ---- language ----
  // English unless the language switch was used on this device.
  const savedLang = store.get('rm.lang');
  let tr = I.create(I.LANGS.includes(savedLang) ? savedLang : I.DEFAULT_LANG, M);
  const t = (key, vars) => tr.t(key, vars);

  function applyStaticText() {
    document.documentElement.lang = tr.lang;
    document.title = t('doc.title');
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === tr.lang)));
  }

  const isRating = (a) => Number.isInteger(a) && a >= M.NONE && a <= M.OFF;
  function validDraft(d) {
    if (!Array.isArray(d) || d.length > M.ITEM_COUNT || !d.every(isRating)) return null;
    // Drafts saved before items were added are shorter: new items start unanswered.
    return d.concat(Array(M.ITEM_COUNT - d.length).fill(M.NONE));
  }
  function validCustom(list) {
    return Array.isArray(list) && list.length <= M.MAX_CUSTOM &&
      list.every((c) => c && M.CATEGORIES[c.category] && isRating(c.rating) && typeof c.text === 'string' && c.text)
      ? list : null;
  }
  function decodeOrNull(code) {
    try { return M.decode(code); } catch (e) { return null; }
  }
  // Accepts a bare code or a whole share link.
  function extractCode(input) {
    const s = String(input).trim();
    const hash = s.indexOf('#');
    const code = (hash < 0 ? s : s.slice(hash + 1)).replace(/^c=/, '');
    try { return decodeURIComponent(code); } catch (e) { return code; }
  }

  const saved = decodeOrNull(store.get('rm.myCode'));
  const state = {
    answers: validDraft(store.get('rm.draft')) || (saved ? saved.answers : Array(M.ITEM_COUNT).fill(M.NONE)),
    custom: validCustom(store.get('rm.custom')) || (saved ? saved.custom : []),
    myCode: saved ? M.normalize(store.get('rm.myCode')) : null,
    partnerCode: decodeOrNull(store.get('rm.partnerCode')) ? store.get('rm.partnerCode') : null,
    filter: null,
    view: 'intro',
    result: null,
  };

  function saveDraft() {
    store.set('rm.draft', state.answers);
    store.set('rm.custom', state.custom);
  }

  // Only the person who starts the exchange can add custom items; whoever
  // received a partner's answers rates the partner's items instead.
  const canEditCustom = () => !state.partnerCode;

  // ---- incoming link ----
  // A shared link carries the code in the URL fragment, which is never sent to a server.
  // Format: #CODE (older links used #c=CODE).
  let openedPartnerLink = false;
  let linkError = null;
  if (location.hash.length > 1) {
    const code = extractCode(location.hash);
    history.replaceState(null, '', location.pathname + location.search);
    try {
      const partner = M.decode(code);
      const normalized = M.normalize(code);
      if (normalized !== state.myCode) {
        state.partnerCode = normalized;
        store.set('rm.partnerCode', normalized);
        state.custom = M.mergeCustom(state.custom, partner.custom);
        saveDraft();
        openedPartnerLink = true;
      }
    } catch (e) {
      linkError = e;
    }
  }

  // Opening a link while the app is already open only changes the fragment.
  window.addEventListener('hashchange', () => { if (location.hash.length > 1) location.reload(); });

  // ---- views ----
  function show(view) {
    state.view = view;
    document.querySelectorAll('.view').forEach((v) => { v.hidden = v.id !== 'view-' + view; });
    window.scrollTo(0, 0);
  }

  // ---- form ----
  function renderGuide(el) {
    el.innerHTML = tr.ratings().map((r) => `
      <div class="guide-item">
        <span class="pill r${r.value}">${esc(r.label)}</span>
        <span class="guide-desc">${esc(r.description)}</span>
      </div>`).join('');
  }

  function itemRow(name, label, value, extra) {
    return `
      <div class="item" role="radiogroup" aria-labelledby="${name}-label">
        <span class="item-label" id="${name}-label">${esc(label)}${extra || ''}</span>
        <span class="choices">
          ${tr.ratings().map((r) => `
            <label class="choice r${r.value}" title="${esc(`${r.label}: ${r.description}`)}">
              <input type="radio" name="${name}" value="${r.value}" ${value === r.value ? 'checked' : ''}>
              <span>${esc(r.short)}</span>
            </label>`).join('')}
        </span>
      </div>`;
  }

  function renderForm() {
    const editable = canEditCustom();
    const canAdd = editable && state.custom.length < M.MAX_CUSTOM;
    const tag = ` <span class="tag">${esc(t('form.customTag'))}</span>`;
    $('menu-form').innerHTML = M.CATEGORIES.map((cat, ci) => `
      <fieldset class="category">
        <legend>${esc(tr.category(ci))}</legend>
        ${cat.items.map((item) => itemRow(`q${item.slot}`, tr.item(item.slot), state.answers[item.slot])).join('')}
        ${state.custom.map((c, j) => (c.category !== ci ? '' : itemRow(`c${j}`, c.text, c.rating,
          tag + (editable ? ` <button type="button" class="remove" data-remove="${j}" aria-label="${esc(t('form.remove', { text: c.text }))}">✕</button>` : '')))).join('')}
        ${canAdd ? `
          <div class="add-item">
            <input type="text" maxlength="${M.MAX_CUSTOM_LENGTH}" placeholder="${esc(t('form.addPlaceholder'))}" data-input="${ci}" aria-label="${esc(t('form.addAria', { category: tr.category(ci) }))}">
            <button type="button" class="secondary small-btn" data-add="${ci}">${esc(t('form.add'))}</button>
          </div>` : ''}
      </fieldset>`).join('') +
      (editable && !canAdd ? `<p class="muted small">${esc(t('form.maxCustom', { max: M.MAX_CUSTOM }))}</p>` : '');
    updateProgress();
  }

  function updateProgress() {
    const all = state.answers.concat(state.custom.map((c) => c.rating));
    const done = all.filter((a) => a !== M.NONE).length;
    $('progress').textContent = t('form.progress', { done, total: all.length });
    $('progress-bar').style.width = `${(100 * done) / all.length}%`;
    $('btn-submit').textContent = t(state.partnerCode ? 'btn.showResults' : 'btn.getLink');
  }

  function addCustom(ci) {
    const input = document.querySelector(`[data-input="${ci}"]`);
    const text = M.cleanText(input.value);
    if (!text || state.custom.length >= M.MAX_CUSTOM) return;
    state.custom.push({ category: ci, text, rating: M.NONE });
    saveDraft();
    renderForm();
    const next = document.querySelector(`[data-input="${ci}"]`);
    if (next) next.focus();
  }

  $('menu-form').addEventListener('submit', (e) => e.preventDefault());
  $('menu-form').addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (!name) return;
    const i = Number(name.slice(1));
    if (name[0] === 'q') state.answers[i] = Number(value);
    else state.custom[i].rating = Number(value);
    saveDraft();
    updateProgress();
  });
  $('menu-form').addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    const remove = e.target.closest('[data-remove]');
    if (add) addCustom(Number(add.dataset.add));
    if (remove) {
      state.custom.splice(Number(remove.dataset.remove), 1);
      saveDraft();
      renderForm();
    }
  });
  $('menu-form').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.dataset.input !== undefined) {
      e.preventDefault();
      addCustom(Number(e.target.dataset.input));
    }
  });

  function showForm() {
    renderForm();
    show('form');
  }

  $('btn-start').addEventListener('click', showForm);

  // Unanswered items are fine: they show as "unanswered" in the results.
  $('btn-submit').addEventListener('click', () => {
    state.myCode = M.encode(state.answers, state.custom);
    store.set('rm.myCode', state.myCode);
    if (state.partnerCode) showResults();
    else showCode();
  });

  // ---- sharing ----
  const shareLink = () => `${location.origin}${location.pathname}#${state.myCode}`;

  function renderShare(container) {
    const link = shareLink();
    // Link on its own line with nothing after it, so messengers linkify it cleanly.
    const message = `${t(state.partnerCode ? 'share.reply' : 'share.first')}\n${link}`;
    container.innerHTML = `
      <div class="actions share">
        <button type="button" class="primary" data-share>${esc(t('share.partner'))}</button>
      </div>
      <div class="code-box">
        <input readonly value="${esc(link)}" aria-label="${esc(t('share.linkAria'))}">
        <button type="button" class="secondary small-btn" data-copy>${esc(t('share.copy'))}</button>
      </div>`;
    // The system share menu where there is one; elsewhere (e.g. Firefox on desktop)
    // the message and link are copied, ready to paste into any messenger.
    container.querySelector('[data-share]').onclick = (e) => {
      if (navigator.share) navigator.share({ text: message }).catch(() => { /* cancelled */ });
      else copy(message, e.target);
    };
    container.querySelector('[data-copy]').onclick = (e) => copy(link, e.target);
  }

  function copy(text, button) {
    const done = () => {
      const old = button.textContent;
      button.textContent = t('copied');
      setTimeout(() => { button.textContent = old; }, 1500);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* user can copy manually */ }
    ta.remove();
  }

  // ---- my link ----
  function renderCode() {
    const hasCustom = state.myCode.includes('.');
    renderShare($('code-share'));
    $('short-code').hidden = hasCustom;
    $('custom-note').hidden = !hasCustom;
    if (!hasCustom) $('my-code').textContent = M.format(state.myCode);
  }
  function showCode() {
    renderCode();
    show('code');
  }

  $('btn-copy-code').addEventListener('click', (e) => copy(M.format(state.myCode), e.target));
  $('btn-edit').addEventListener('click', showForm);
  $('btn-results-edit').addEventListener('click', showForm);
  $('btn-to-compare').addEventListener('click', showCompare);

  // ---- compare ----
  function showCompare() {
    const fmt = (c) => (c ? M.format(c) : '');
    $('input-mine').value = fmt(state.myCode);
    $('input-theirs').value = fmt(state.partnerCode);
    $('compare-error').hidden = true;
    show('compare');
  }

  $('btn-have-code').addEventListener('click', showCompare);
  $('btn-compare-back').addEventListener('click', () => (state.myCode ? showCode() : show('intro')));

  $('compare-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const mineCode = extractCode($('input-mine').value);
    const theirCode = extractCode($('input-theirs').value);
    let mine;
    try { mine = M.decode(mineCode); } catch (err) { return compareError(t('compare.errMine', { msg: tr.error(err) })); }
    try { M.decode(theirCode); } catch (err) { return compareError(t('compare.errTheirs', { msg: tr.error(err) })); }
    state.myCode = M.normalize(mineCode);
    state.partnerCode = M.normalize(theirCode);
    state.answers = mine.answers;
    state.custom = mine.custom;
    saveDraft();
    store.set('rm.myCode', state.myCode);
    store.set('rm.partnerCode', state.partnerCode);
    showResults();
  });

  function compareError(msg) {
    $('compare-error').textContent = msg;
    $('compare-error').hidden = false;
  }

  // ---- results ----
  // Two small circles, one per person: overlapping for a match, further apart the
  // more the answers differ. The purple overlap uses the clip paths in index.html.
  const PAIRS = {
    match: '<circle cx="13" cy="11" r="10" fill="#1F5FD6"/><circle cx="21" cy="11" r="10" fill="#F2559A"/><circle cx="21" cy="11" r="10" fill="#5B2E91" clip-path="url(#clip-match)"/>',
    close: '<circle cx="10" cy="11" r="9" fill="#1F5FD6"/><circle cx="24" cy="11" r="9" fill="#F2559A"/><circle cx="24" cy="11" r="9" fill="#5B2E91" clip-path="url(#clip-close)"/>',
    discuss: '<circle cx="8" cy="11" r="7" fill="#1F5FD6"/><circle cx="26" cy="11" r="7" fill="#F2559A"/>',
    conflict: '<circle cx="6" cy="11" r="5" fill="#1F5FD6"/><circle cx="28" cy="11" r="5" fill="#F2559A"/>',
    unanswered: '<circle cx="10" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>',
  };
  const pair = (tier) => `<svg class="pair" width="34" height="22" viewBox="0 0 34 22" aria-hidden="true">${PAIRS[tier]}</svg>`;
  const ratingLabel = (v) => (tr.rating(v) || { label: '—' }).label;

  function showResults() {
    state.result = M.compare(M.decode(state.myCode), M.decode(state.partnerCode));
    state.filter = null;
    renderResultsView();
    show('results');
  }

  function renderResultsView() {
    const n = state.result.counts.match;
    $('match-count').textContent = n;
    $('match-label').textContent = t(n === 1 ? 'results.matchOne' : 'results.matchMany');
    renderShare($('results-share'));
    renderSummary(state.result);
    renderResults(state.result);
  }

  $('summary').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tier]');
    if (!btn) return;
    state.filter = state.filter === btn.dataset.tier ? null : btn.dataset.tier;
    renderSummary(state.result);
    renderResults(state.result);
  });

  function renderSummary({ counts }) {
    $('summary').innerHTML = Object.keys(M.TIERS)
      .filter((key) => key !== 'unanswered' || counts.unanswered)
      .map((key) => {
        const tierText = tr.tier(key);
        return `
        <button type="button" class="tier-chip t-${key} ${state.filter === key ? 'active' : ''}" data-tier="${key}"
          aria-pressed="${state.filter === key}">
          <span class="count">${counts[key]}</span>
          <span class="name">${esc(tierText.label)}</span>
          <span class="desc">${esc(tierText.description)}</span>
        </button>`;
      }).join('');
  }

  function renderResults({ categories }) {
    const tag = ` <span class="tag">${esc(t('form.customTag'))}</span>`;
    $('results').innerHTML = categories.map((cat) => {
      const rows = cat.rows.filter((r) => !state.filter || r.tier === state.filter);
      if (!rows.length) return '';
      return `
        <section class="category">
          <h3>${esc(tr.category(cat.index))}</h3>
          ${rows.map((r) => `
            <div class="result-row t-${r.tier}">
              ${pair(r.tier)}
              <div class="result-main">
                <span class="item-label">${esc(r.slot === null ? r.item : tr.item(r.slot))}${r.custom ? tag : ''}</span>
                <span class="answers">
                  <span>${esc(t('results.you'))}: <b class="a${r.mine}">${esc(ratingLabel(r.mine))}</b></span>
                  <span>${esc(t('results.partner'))}: <b class="a${r.theirs}">${esc(ratingLabel(r.theirs))}</b></span>
                </span>
              </div>
              <span class="badge">${esc(tr.tier(r.tier).label)}</span>
            </div>`).join('')}
        </section>`;
    }).join('') || `<p class="muted">${esc(t('results.none'))}</p>`;
  }

  $('btn-print').addEventListener('click', () => window.print());
  $('btn-restart').addEventListener('click', () => {
    if (!confirm(t('confirm.restart'))) return;
    store.clear();
    location.reload();
  });

  // ---- footer dialogs ----
  [['btn-privacy', 'privacy-dialog'], ['btn-tech', 'tech-dialog']].forEach(([button, id]) => {
    const dialog = $(id);
    $(button).addEventListener('click', () => dialog.showModal());
    dialog.querySelectorAll('[data-close], #btn-privacy-close').forEach((b) => b.addEventListener('click', () => dialog.close()));
    // A click on the backdrop (outside the dialog's content) closes it too.
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  });
  $('btn-delete-data').addEventListener('click', () => {
    if (!confirm(t('privacy.deleteConfirm'))) return;
    store.clear();
    location.reload();
  });

  // ---- text that depends on the language ----
  function renderText() {
    applyStaticText();
    renderGuide($('intro-guide'));
    renderGuide($('legend'));
    $('form-about').innerHTML = document.querySelector('#view-intro .about').innerHTML;
    $('btn-start').textContent = t(state.myCode ? 'btn.editAnswers' : 'btn.start');
    $('link-error').hidden = !linkError;
    if (linkError) $('link-error').textContent = t('linkError', { msg: tr.error(linkError) });
    $('compare-error').hidden = true;
  }

  // Switching language re-renders the current view in place, keeping answers and scroll position.
  document.querySelector('.lang-switch').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn || btn.dataset.lang === tr.lang) return;
    tr = I.create(btn.dataset.lang, M);
    store.set('rm.lang', tr.lang);
    renderText();
    if (state.view === 'form') renderForm();
    if (state.view === 'code') renderCode();
    if (state.view === 'results') renderResultsView();
  });

  // ---- start ----
  renderText();
  $('form-notice').hidden = !state.partnerCode;

  if (openedPartnerLink && state.myCode) showResults();
  else if (openedPartnerLink) showForm();
  else show('intro');
})();
