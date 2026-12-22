// Interface text and translations (English and German).
// English menu items, answers and result groups come from menu.js; this file adds
// their German versions. Menu items are translated by slot, so their order here
// must follow the slot numbers in menu.js, not the order in which they are shown.
(function (root) {
  'use strict';

  const LANGS = ['en', 'de'];
  const DEFAULT_LANG = 'en';

  const STRINGS = {
    en: {
      'doc.title': 'Relationship De-Escalator',
      'app.name': 'Relationship De-Escalator',
      'app.tagline': 'non-escalator, for two',
      'lang.label': 'Language',

      'intro.about': 'This tool is a discussion aid for people in a relationship to identify and discuss their personal desires and relationship expectations. It’s only the start of a conversation: revisit the menu when circumstances or relationships change.',
      'intro.step1': 'Fill out the menu. Skip anything you like, and add your own items if something is missing.',
      'intro.step2': 'Send your link to your partner. They fill out the same menu.',
      'intro.step3': 'You both see where your answers match.',
      'intro.privacy': 'Nothing is stored on a server. Your answers live only in your link and in this browser. Anyone who has your link can see your answers, so only share it with your partner.',
      'guide.title': 'The four answers',
      'guide.aria': 'What the answers mean',
      'btn.start': 'Fill out the menu',
      'btn.editAnswers': 'Edit my answers',
      'btn.haveCode': 'I have a code',

      'form.noticeTitle': 'Your partner has shared their answers.',
      'form.noticeBody': 'Fill out your menu to see how they compare. You can skip items and show the results at any time.',
      'form.noticeMore': 'What is this?',
      'form.customTag': 'custom',
      'form.addPlaceholder': 'Add your own item',
      'form.addAria': 'Add your own {category} item',
      'form.add': 'Add',
      'form.remove': 'Remove {text}',
      'form.maxCustom': 'You’ve added the maximum of {max} custom items.',
      'form.progress': '{done} of {total} answered',
      'btn.getLink': 'Get my link',
      'btn.showResults': 'Show results',

      'code.title': 'Your link',
      'code.intro': 'Send the link to your partner. Opening it lets them fill out their menu and then compare.',
      'code.or': 'Or send just the code. They can enter it after filling out their own menu.',
      'code.copy': 'Copy code',
      'code.customNote': 'Your menu includes custom items, so share the link: it carries them to your partner.',
      'code.keep': 'Keep your link too. You can use it to come back to your answers later.',
      'btn.toCompare': 'Enter partner’s code',

      'compare.title': 'Compare',
      'compare.hint': 'Paste a code or a whole link.',
      'compare.mine': 'Your code',
      'compare.theirs': 'Your partner’s code',
      'compare.errMine': 'Your code: {msg}',
      'compare.errTheirs': 'Partner’s code: {msg}',
      'btn.back': 'Back',

      'results.title': 'Results',
      'results.matchOne': 'item matches',
      'results.matchMany': 'items match',
      'results.shareTitle': 'Share your answers',
      'results.shareHint': 'Your partner needs your link to see these results too.',
      'results.filterHint': 'Tap a group to filter. This is a starting point for a conversation, not a verdict.',
      'results.you': 'You',
      'results.partner': 'Partner',
      'results.none': 'Nothing in this group.',
      'btn.print': 'Print',
      'btn.restart': 'Start over',
      'confirm.restart': 'This clears your answers and links from this browser. Make sure you have saved your link if you need it. Continue?',

      'share.first': 'I filled out the relationship menu. Fill out yours and we can compare our answers:',
      'share.reply': 'Here are my answers to the relationship menu. Open the link to see how they compare with yours:',
      'share.partner': 'Share with your partner',
      'share.linkAria': 'Share link',
      'share.copy': 'Copy link',
      'copied': 'Copied!',
      'linkError': 'The link you opened doesn’t work: {msg}',

      'footer.tech': 'Technical details',
      'tech.title': 'Technical details',
      'tech.body': `
        <h3>Static files, no server</h3>
        <p>The app is one HTML page, one stylesheet and three plain JavaScript files: no framework, no libraries, no build step. Cloudflare serves them as static files. There is no backend and no database, and fonts and icons come from this domain too. The code isn’t minified, so your browser’s developer tools show it as written.</p>
        <h3>Answers as a code</h3>
        <p>Each of the 79 items has five possible states: unanswered or one of the four answers. The app reads all of them together as a single base-5 number, about 183 bits, and writes it in Crockford base32, which leaves out I, L, O and U so codes are easy to read and type. A version digit goes in front and two check characters at the end: 40 characters, shown in groups of five.</p>
        <p>The check characters hold the number modulo the prime 1021. That catches every single mistyped character and every swap of two neighbouring characters. When you type a code, lowercase letters, dashes, O for zero and I or L for one are all accepted.</p>
        <p>Items you add yourself follow after a dot: one line per item with category, answer and text, as UTF-8 in base64url, with check characters of their own. That makes the code too long to type, so it is only shared as a link.</p>
        <h3>Links</h3>
        <p>A link is this page’s address, then <code>#</code> and the code. Browsers don’t send the part after <code>#</code> to the server. When a link opens, the app reads the code and removes it from the address bar.</p>
        <h3>Comparing</h3>
        <p>The comparison runs in your browser. Both codes are decoded and every item is grouped by its pair of answers: match (same answer), close (must have vs. like to have), discuss (at least one maybe), conflict (wanted vs. off limits) or unanswered. Items you added yourself are matched by category and text.</p>`,
      'footer.privacy': 'Privacy',
      'footer.note': 'No accounts, no tracking. Your answers stay in your link.',
      'privacy.title': 'Privacy',
      'privacy.body': `
        <h3>Hosting</h3>
        <p>This site is hosted on Cloudflare. To deliver the page, Cloudflare processes technical data such as your IP address, as with any website. The app itself does not record or analyse visits: no analytics, no cookies, no tracking, and nothing is loaded from other services. How Cloudflare handles data is described in its <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">privacy policy</a>.</p>
        <h3>Your answers</h3>
        <p>Your answers are never sent to a server or stored there. They are packed into your link, after the # sign, and browsers never send that part to the server. Anyone who has your link can read your answers, so only share it with your partner.</p>
        <h3>On this device</h3>
        <p>So you don’t lose your progress, this browser keeps your draft answers, your link, your partner’s code and your language choice in its local storage. This data stays on this device and is never transmitted. You can delete it here at any time.</p>
        <h3>Sharing</h3>
        <p>If you send your link via WhatsApp or your phone’s share menu, it passes through that service, and its own privacy terms apply.</p>`,
      'privacy.delete': 'Delete my data from this device',
      'privacy.deleteConfirm': 'This deletes your draft answers, your link, your partner’s code and your language choice from this browser. Make sure you have saved your link if you need it. Continue?',
      'privacy.close': 'Close',
    },

    de: {
      'doc.title': 'Relationship De-Escalator',
      'app.name': 'Relationship De-Escalator',
      'app.tagline': 'ohne Beziehungsrolltreppe, für zwei',
      'lang.label': 'Sprache',

      'intro.about': 'Dieses Tool hilft Menschen in einer Beziehung, ihre persönlichen Wünsche und Erwartungen an die Beziehung zu erkennen und darüber zu sprechen. Es ist nur der Anfang eines Gesprächs: Schaut euch das Menü wieder an, wenn sich Umstände oder Beziehungen ändern.',
      'intro.step1': 'Füll das Menü aus. Überspring, was du möchtest, und ergänze eigene Punkte, wenn etwas fehlt.',
      'intro.step2': 'Schick deinen Link an deine Partnerperson. Sie füllt dasselbe Menü aus.',
      'intro.step3': 'Ihr seht beide, wo eure Antworten übereinstimmen.',
      'intro.privacy': 'Nichts wird auf einem Server gespeichert. Deine Antworten stecken nur in deinem Link und in diesem Browser. Wer deinen Link hat, kann deine Antworten sehen. Teile ihn also nur mit deiner Partnerperson.',
      'guide.title': 'Die vier Antworten',
      'guide.aria': 'Was die Antworten bedeuten',
      'btn.start': 'Menü ausfüllen',
      'btn.editAnswers': 'Meine Antworten bearbeiten',
      'btn.haveCode': 'Ich habe einen Code',

      'form.noticeTitle': 'Deine Partnerperson hat ihre Antworten geteilt.',
      'form.noticeBody': 'Füll dein Menü aus, um eure Antworten zu vergleichen. Du kannst Punkte überspringen und dir die Ergebnisse jederzeit anzeigen lassen.',
      'form.noticeMore': 'Worum geht’s?',
      'form.customTag': 'eigener Punkt',
      'form.addPlaceholder': 'Eigenen Punkt hinzufügen',
      'form.addAria': 'Eigenen Punkt zu {category} hinzufügen',
      'form.add': 'Hinzufügen',
      'form.remove': '{text} entfernen',
      'form.maxCustom': 'Du hast die Höchstzahl von {max} eigenen Punkten erreicht.',
      'form.progress': '{done} von {total} beantwortet',
      'btn.getLink': 'Meinen Link erstellen',
      'btn.showResults': 'Ergebnisse anzeigen',

      'code.title': 'Dein Link',
      'code.intro': 'Schick den Link an deine Partnerperson. Damit kann sie ihr Menü ausfüllen und eure Antworten vergleichen.',
      'code.or': 'Oder schick nur den Code. Sie kann ihn eingeben, nachdem sie ihr eigenes Menü ausgefüllt hat.',
      'code.copy': 'Code kopieren',
      'code.customNote': 'Dein Menü enthält eigene Punkte. Teile deshalb den Link: Er bringt sie zu deiner Partnerperson.',
      'code.keep': 'Heb deinen Link auch selbst auf. Damit kommst du später zu deinen Antworten zurück.',
      'btn.toCompare': 'Code der Partnerperson eingeben',

      'compare.title': 'Vergleichen',
      'compare.hint': 'Füg einen Code oder einen ganzen Link ein.',
      'compare.mine': 'Dein Code',
      'compare.theirs': 'Code deiner Partnerperson',
      'compare.errMine': 'Dein Code: {msg}',
      'compare.errTheirs': 'Code der Partnerperson: {msg}',
      'btn.back': 'Zurück',

      'results.title': 'Ergebnisse',
      'results.matchOne': 'Punkt stimmt überein',
      'results.matchMany': 'Punkte stimmen überein',
      'results.shareTitle': 'Teile deine Antworten',
      'results.shareHint': 'Deine Partnerperson braucht deinen Link, um diese Ergebnisse auch zu sehen.',
      'results.filterHint': 'Tippe auf eine Gruppe, um zu filtern. Das ist ein Ausgangspunkt für ein Gespräch, kein Urteil.',
      'results.you': 'Du',
      'results.partner': 'Partnerperson',
      'results.none': 'Nichts in dieser Gruppe.',
      'btn.print': 'Drucken',
      'btn.restart': 'Neu anfangen',
      'confirm.restart': 'Damit werden deine Antworten und Links aus diesem Browser gelöscht. Speichere vorher deinen Link, falls du ihn noch brauchst. Fortfahren?',

      'share.first': 'Ich habe das Menü im Relationship De-Escalator ausgefüllt. Füll deins aus, dann können wir unsere Antworten vergleichen:',
      'share.reply': 'Hier sind meine Antworten aus dem Relationship De-Escalator. Öffne den Link, um sie mit deinen zu vergleichen:',
      'share.partner': 'Mit deiner Partnerperson teilen',
      'share.linkAria': 'Link zum Teilen',
      'share.copy': 'Link kopieren',
      'copied': 'Kopiert!',
      'linkError': 'Der geöffnete Link funktioniert nicht: {msg}',

      'footer.tech': 'Technische Details',
      'tech.title': 'Technische Details',
      'tech.body': `
        <h3>Statische Dateien, kein Server</h3>
        <p>Die App besteht aus einer HTML-Seite, einem Stylesheet und drei schlichten JavaScript-Dateien: kein Framework, keine Bibliotheken, kein Build-Schritt. Cloudflare liefert sie als statische Dateien aus. Es gibt kein Backend und keine Datenbank, und auch Schriften und Icons kommen von dieser Domain. Der Code ist nicht minifiziert, die Entwicklertools deines Browsers zeigen ihn also so, wie er geschrieben wurde.</p>
        <h3>Antworten als Code</h3>
        <p>Jeder der 79 Punkte hat fünf mögliche Zustände: unbeantwortet oder eine der vier Antworten. Die App liest alle zusammen als eine einzige Zahl zur Basis 5, rund 183 Bit, und schreibt sie in Crockford-Base32. Darin fehlen I, L, O und U, damit sich Codes leicht lesen und abtippen lassen. Vorne steht eine Versionsziffer, hinten zwei Prüfzeichen: 40 Zeichen, angezeigt in Fünfergruppen.</p>
        <p>Die Prüfzeichen enthalten die Zahl modulo der Primzahl 1021. Damit fällt jedes einzelne falsch getippte Zeichen auf und jede Vertauschung zweier benachbarter Zeichen. Beim Abtippen werden Kleinbuchstaben, Bindestriche, O statt Null und I oder L statt Eins akzeptiert.</p>
        <p>Eigene Punkte stehen im Code hinter einem „.“: eine Zeile pro Punkt mit Kategorie, Antwort und Text, als UTF-8 in Base64url, mit eigenen Prüfzeichen. Dadurch wird der Code zu lang zum Abtippen und wird nur als Link geteilt.</p>
        <h3>Links</h3>
        <p>Ein Link ist die Adresse dieser Seite, dann <code>#</code> und der Code. Den Teil nach <code>#</code> senden Browser nicht an den Server. Beim Öffnen eines Links liest die App den Code und entfernt ihn aus der Adresszeile.</p>
        <h3>Vergleichen</h3>
        <p>Der Vergleich läuft in deinem Browser. Beide Codes werden decodiert und jeder Punkt nach seinem Antwortpaar eingeordnet: einig (gleiche Antwort), nah dran (muss sein vs. wäre schön), besprechen (mindestens ein „vielleicht“), Konflikt (gewünscht vs. tabu) oder unbeantwortet. Eigene Punkte werden über Kategorie und Text zugeordnet.</p>`,
      'footer.privacy': 'Datenschutz',
      'footer.note': 'Keine Konten, kein Tracking. Deine Antworten bleiben in deinem Link.',
      'privacy.title': 'Datenschutz',
      'privacy.body': `
        <h3>Hosting</h3>
        <p>Diese Seite wird bei Cloudflare gehostet. Um die Seite auszuliefern, verarbeitet Cloudflare technische Daten wie deine IP-Adresse, wie bei jeder Website. Die App selbst zeichnet keine Besuche auf und wertet nichts aus: keine Analyse-Tools, keine Cookies, kein Tracking, und es wird nichts von anderen Diensten geladen. Wie Cloudflare mit Daten umgeht, steht in der <a href="https://www.cloudflare.com/de-de/privacypolicy/" target="_blank" rel="noopener">Datenschutzerklärung von Cloudflare</a>.</p>
        <h3>Deine Antworten</h3>
        <p>Deine Antworten werden nie an einen Server geschickt oder dort gespeichert. Sie stecken in deinem Link, hinter dem #-Zeichen, und diesen Teil senden Browser nie an den Server. Wer deinen Link hat, kann deine Antworten lesen. Teile ihn also nur mit deiner Partnerperson.</p>
        <h3>Auf diesem Gerät</h3>
        <p>Damit dein Fortschritt nicht verloren geht, speichert dieser Browser deine Antwortentwürfe, deinen Link, den Code deiner Partnerperson und deine Sprachwahl im lokalen Speicher. Diese Daten bleiben auf diesem Gerät und werden nie übertragen. Du kannst sie hier jederzeit löschen.</p>
        <h3>Teilen</h3>
        <p>Wenn du deinen Link per WhatsApp oder über das Teilen-Menü deines Telefons verschickst, läuft er über diesen Dienst, und es gelten dessen Datenschutzbestimmungen.</p>`,
      'privacy.delete': 'Meine Daten auf diesem Gerät löschen',
      'privacy.deleteConfirm': 'Damit werden deine Antwortentwürfe, dein Link, der Code deiner Partnerperson und deine Sprachwahl aus diesem Browser gelöscht. Speichere vorher deinen Link, falls du ihn noch brauchst. Fortfahren?',
      'privacy.close': 'Schließen',
    },
  };

  // German menu. Categories in display order; items by slot (0–78).
  const MENU_DE = {
    categories: [
      'Verbindlichkeit',
      'Emotionale Intimität',
      'Soziale Einbindung',
      'Körperliche Intimität',
      'Kommunikation',
      'Gemeinsame Zeit',
      'Finanzen',
      'Autonomie',
    ],
    items: [
      // Commitment: slots 0–14
      'Heirat',
      'Schwangerschaft/gemeinsame Kinder',
      'Miterziehung von Kindern aus anderen Partnerschaften',
      'Gemeinsame(s) Haustier(e)',
      'Einen Schlüssel haben',
      'Zusammenwohnen',
      'Gemeinsames Wohneigentum',
      'Vorrang vor anderen Partnerpersonen',
      'Beziehungsbezeichnungen (Labels)',
      'Zukunftsplanung',
      'Erwartung einer langfristigen Beziehung',
      'Bereitschaft, Schwierigkeiten gemeinsam durchzustehen',
      'Bereitschaft zur Beziehungspflege',
      'Vorsorgevollmacht/Testament',
      'Unterstützung bei gesundheitlichen Problemen',
      // Emotional Intimacy: slots 15–24
      'Freude und Glück zeigen',
      'Unterstützung in schweren Zeiten',
      'Verletzliche Gefühle teilen',
      '„Ich liebe dich“ sagen',
      'Von der Vergangenheit erzählen',
      'Hoffnungen für die Zukunft teilen',
      'Vorlieben und Abneigungen kennen (z. B. Lieblingsessen)',
      'Kosenamen',
      'Über psychische Probleme sprechen',
      'Unterstützung bei der Arbeit an der psychischen Gesundheit',
      // Social Integration: slots 25–36
      'Metamours kennenlernen (die anderen Partnerpersonen meiner Partnerpersonen)',
      'Kinder kennenlernen',
      'Eltern/Geschwister/weitere Familie kennenlernen',
      'Freundeskreis kennenlernen',
      'Als Paar Zeit mit Freundeskreis/Familie verbringen',
      'Gutes Verhältnis zu Metamours',
      'Begleitung (+1) bei Veranstaltungen',
      'In der Öffentlichkeit als Paar auftreten',
      'Sich in sozialen Medien folgen',
      'In sozialen Medien als Paar auftreten',
      'Im beruflichen Umfeld als Paar auftreten',
      'Gemeinsamer Urlaub mit Familie/Metamours',
      // Physical Intimacy: slots 37–51
      'Körperliche Zärtlichkeit',
      'Zärtlichkeit in der Öffentlichkeit (PDA)',
      'Ähnlich viel Lust auf Sex',
      'Sexuelle Anziehung',
      'Orgasmen',
      'Küssen',
      'Oralsex',
      'Sex mit den Händen (Fingern)',
      'Gegenseitige Masturbation',
      'Penetration/PIV (Penis in Vagina)',
      'Sexspielzeug benutzen',
      'Kondome/Barrieremethoden benutzen',
      'Regelmäßige Tests auf sexuell übertragbare Infektionen (STI)',
      'Kinky Sachen',
      'Dreier oder Gruppensex',
      // Communication: slots 52–60
      'Tägliches oder häufiges Melden',
      'Textnachrichten',
      'Telefonate/Videoanrufe',
      'Über Arbeit und Hobbys sprechen',
      'Über Familie, Partnerschaften und Beziehungen sprechen',
      'Über Politik und aktuelle Ereignisse sprechen',
      'Meinungsverschiedenheiten und Kränkungen ansprechen können',
      'Konflikte ansprechen und lösen können',
      'Radikale Ehrlichkeit',
      // Quality Time: slots 61–66
      'Regelmäßige feste gemeinsame Zeit',
      'Date-Abende',
      'Übernachten',
      'Gemeinsame Hobbys oder Aktivitäten',
      'Gemeinsamer Urlaub als Paar',
      'Terminplanung (wer Treffen vorschlägt und organisiert)',
      // Financial Management: slots 67–71
      'Gemeinsame(s) Bankkonto/-konten',
      'Gemeinsame Kasse für Urlaub/Unternehmungen',
      'Finanzielle Unterstützung',
      'Große Geschenke',
      'Vollständig gemeinsame Finanzen',
      // Autonomy: slots 72–77
      'Ausgewogenheit von gemeinsamer und getrennter Zeit',
      'Unterstützung bei eigenen Interessen',
      'Eigene Freundschaften pflegen',
      'Eigene Liebesbeziehungen pflegen',
      'Gleich verteilte Macht in der Beziehung',
      'Zeit für sich allein',
      // Financial Management, added later: slot 78
      'Gleiche/faire Aufteilung gemeinsamer Kosten (z. B. im gemeinsamen Urlaub)',
    ],
    // By answer value: 1 must, 2 like, 3 maybe, 4 off.
    ratings: {
      1: { label: 'Muss sein', short: 'Muss', description: 'Darauf kann ich nicht verzichten' },
      2: { label: 'Wäre schön', short: 'Gern', description: 'Brauche ich nicht, wäre aber schön' },
      3: { label: 'Vielleicht', short: 'Vielleicht', description: 'Vielleicht, aber auch ohne völlig zufrieden' },
      4: { label: 'Tabu', short: 'Tabu', description: 'Lieber nie' },
    },
    tiers: {
      match: { label: 'Einig', description: 'Gleiche Antwort' },
      close: { label: 'Nah dran', description: 'Muss sein vs. wäre schön' },
      discuss: { label: 'Besprechen', description: 'Mindestens ein „vielleicht“' },
      conflict: { label: 'Konflikt', description: 'Gewünscht vs. tabu' },
      unanswered: { label: 'Unbeantwortet', description: 'Mindestens eine Person hat es übersprungen' },
    },
    // Code errors from menu.js, by error code.
    errors: {
      empty: 'Bitte gib einen Code ein.',
      version: 'Dieser Code stammt aus einer anderen Version des Menüs.',
      length: 'Dieser Code hat die falsche Länge. Prüfe, ob Zeichen fehlen oder zu viel sind.',
      char: '„{char}“ ist kein gültiges Zeichen.',
      typo: 'Dieser Code enthält einen Tippfehler. Bitte prüfe ihn.',
      invalid: 'Dieser Code ist ungültig.',
      damaged: 'Dieser Link ist unvollständig oder beschädigt. Bitte lass ihn dir noch einmal schicken.',
    },
  };

  const fill = (text, vars) => String(text).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? vars[k] : m));

  // A translator for one language. menu is the Menu API from menu.js.
  function create(lang, menu) {
    if (!LANGS.includes(lang)) lang = DEFAULT_LANG;
    const de = lang === 'de';
    const slotText = new Map(menu.CATEGORIES.flatMap((c) => c.items.map((i) => [i.slot, i.text])));
    return {
      lang,
      t: (key, vars) => fill(key in STRINGS[lang] ? STRINGS[lang][key] : STRINGS.en[key] ?? key, vars),
      category: (index) => (de ? MENU_DE.categories[index] : menu.CATEGORIES[index].title),
      item: (slot) => (de ? MENU_DE.items[slot] : slotText.get(slot)),
      rating: (value) => {
        const r = menu.RATINGS.find((x) => x.value === value);
        if (!r) return null;
        return de ? { value, ...MENU_DE.ratings[value] } : { value, label: r.label, short: r.short, description: r.description };
      },
      ratings() { return menu.RATINGS.map((r) => this.rating(r.value)); },
      tier: (key) => (de ? MENU_DE.tiers[key] : menu.TIERS[key]),
      // A user-facing message for an error thrown by menu.decode().
      error: (err) => (de && err && MENU_DE.errors[err.code] ? fill(MENU_DE.errors[err.code], err) : err.message),
    };
  }

  const api = { LANGS, DEFAULT_LANG, STRINGS, MENU_DE, create };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.I18n = api;
})(this);
