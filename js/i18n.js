/* Ballotle – Sprachen (DE/EN). Reihenfolge: ?lang=… → gespeicherte Wahl → Browsersprache. */
(function () {
  'use strict';
  const LS = 'ballotle.lang';
  const SUPPORTED = ['de', 'en'];

  function detect() {
    const p = new URLSearchParams(location.search).get('lang');
    if (p && SUPPORTED.includes(p)) { try { localStorage.setItem(LS, p); } catch (e) { /* privat */ } return p; }
    try { const s = localStorage.getItem(LS); if (SUPPORTED.includes(s)) return s; } catch (e) { /* privat */ }
    const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    return /^de\b/i.test(nav) ? 'de' : 'en';
  }

  const STR = {
    de: {
      'meta.title': 'Ballotle – Wann hörst du auf?',
      'meta.desc': 'Ballotle: das tägliche Push-your-Luck-Spiel mit der Lotterie-Urne. Gold verdoppelt, Schwarz nimmt alles. Weiter oder einkassieren?',
      'aria.sound': 'Ton an/aus', 'aria.shop': 'Sammlung und Shop', 'aria.help': 'Spielregeln', 'aria.lang': 'Switch to English',
      'acct.tip': 'Chip-Konto über alle Tage',
      'tray.empty': 'Messingschale – noch leer',
      'risk.label': 'Bust-Risiko', 'risk.tip': 'Wahrscheinlichkeit, dass die nächste Ziehung deinen Topf kostet',
      'pot': 'Topf',
      'pro.hint': '🧠 Profi-Modus: keine Hilfe, +25 %',
      'btn.draw': 'ZIEHEN', 'btn.cash': 'EINKASSIEREN',
      'pro.label': 'Profi-Modus', 'pro.small': 'ohne Risikoanzeige · +25 % Chips',
      'foot': 'Kein Echtgeld · keine Anmeldung',
      'debug': 'TESTDATUM – zählt nicht',
      'urn.aria': 'Lotterie-Urne', 'tray.aria': 'Gezogene Kugeln', 'counts.aria': 'Kugeln in der Urne',

      'title.legend': 'Urnen-Legende', 'title.genius': 'Mathe-Genie', 'title.cold': 'Eiskalter Rechner', 'title.daredevil': 'Draufgänger',
      'title.lucky': 'Glückspilz', 'title.careful': 'Vorsichtige Seele', 'title.regular': 'Stammspieler', 'title.rookie': 'Neuling',

      'round': 'RUNDE {n}', 'fogBalls': 'Kugeln im Nebel',
      'shield': '🌈 Schild', 'shield.tip': 'Schild gegen die nächste schwarze Kugel',
      'safe': '🧊 {n} sicher', 'safe.tip': 'Dieser Teil ist sicher, auch bei Bust',
      'ev': 'Erwartungswert: <b>{v} Chips</b>', 'ev.tip': 'Erwarteter Gewinn, wenn du jetzt ziehst', 'ev.tipFog': ' (Schätzung: Nebel verdeckt die halbe Urne)',
      'ballsLeft': '{n} Kugeln', 'riskShort': 'Risiko {p}', 'today': 'Heute: {m}',

      'gw.2': 'DOPPELT!', 'gw.4': 'VIERFACH!', 'gw.8': 'ACHTFACH!', 'gw.16': 'SECHZEHNFACH!', 'gw.32': 'MUTPROBE!', 'gw.64': 'WAHNSINN!', 'gw.128': 'LEGENDÄR!', 'gw.gold': 'GOLD!',
      'fx.shield': 'SCHILD!', 'fx.ice': 'EIS!', 'fx.frozen': 'EINGEFROREN!', 'fx.bolt': 'BLITZ!', 'fx.bolt2': 'BLITZ! 2 KUGELN!', 'fx.fog': 'NEBEL!',
      'fx.saved': 'GERETTET!', 'fx.black': 'SCHWARZ', 'fx.near': 'Puh – knapp!', 'fx.greedy': 'DIE URNE WIRD GIERIG…', 'fx.iceSaved': '🧊 {n} gerettet',
      'fx.bigCatch': 'GROSSER FANG!', 'fx.bagged': 'EINGESACKT!', 'fx.bust': 'BUST!',
      'badge.toast': 'Abzeichen: {n}',

      'chart.aria': 'Verlauf: Du, Mathe-Linie, Glücks-Linie',
      'math.bust': 'gebustet', 'math.cash': 'bei {m} kassiert',
      'v.perfect': '<b>Mathe-perfekt!</b> Genau hier hätte auch die Mathematikerin gestoppt: Der Erwartungswert der nächsten Ziehung war negativ.',
      'v.early': '<b>Mathematisch zu früh.</b> Weiterziehen hätte im Schnitt <b>{g} Chips</b> gebracht. Die Mathematikerin hätte weitergezogen und {math}.',
      'v.lucky': '<b>Glück gehabt!</b> Du hast über den Mathe-Stopp hinaus gezogen (ab Ziehung {n} war der Erwartungswert negativ) und es ging gut. Die Mathematikerin hätte {math}.',
      'v.unlucky': '<b>Pech, kein Fehler.</b> Jede deiner Ziehungen hatte einen positiven Erwartungswert. Auch die Mathematikerin hätte gezogen und wäre hier gebustet.',
      'v.mistake': '<b>Fehler, nicht Pech.</b> Ab Ziehung {n} war der Erwartungswert negativ ({g} Chips). Die Mathematikerin hätte {math}.',
      'h.cash': 'Runde {n} · Eingekassiert', 'h.bust': 'Runde {n} · Bust', 'h.proBonus': ' · Profi-Bonus +25 %',
      'h.iceRescued': 'Das Eis hat {n} Chips gerettet', 'h.allGone': 'Die schwarze Kugel hat alles genommen',
      'lg.you': 'Du', 'lg.math': 'Mathe-Linie', 'lg.luck': 'Glücks-Linie',
      'wi.title': 'Was wäre gewesen, wenn du weitergezogen hättest?',
      'wi.phew': '😮‍💨 <b>Puh!</b> Die nächste Kugel wäre schwarz gewesen.',
      'wi.could': 'Du hättest bis <b>{m}</b> kommen können – danach wäre die Urne zugeschnappt.',
      'wi.nothing': 'Weiterziehen hätte nichts mehr gebracht.',
      'wi.merciful': 'Die Urne war gnädig: bis <b>{m}</b> ohne Bust.',
      'decisions': '🎯 {c}/{n} Entscheidungen mathematisch richtig',
      'btn.day': 'Tagesauswertung', 'btn.next': 'Nächste Runde ({n}/3)',

      'cmp.win': '🏅 Du hast die Mathematikerin geschlagen!', 'cmp.tie': '🤝 Gleichstand mit der Mathematikerin.', 'cmp.lose': '👩‍🏫 Die Mathematikerin lag heute vorne.',
      'day.kicker': 'Ballotle #{n} · Tageswertung', 'day.sub': 'Chips heute · Konto: {c}', 'day.mathline': '(Mathe-Linie: {n})',
      'share': '📋 Ergebnis teilen', 'nextUrn': 'Nächste Urne in', 'tomorrow': 'Morgen:', 'streakDays': '🔥 {n} Tage in Folge',
      'collShop': '🏆 Sammlung & Shop', 'close': 'Schliessen', 'copied': 'Kopiert!', 'copied.sub': 'Ab damit in den Gruppenchat.',

      'st.rounds': 'Runden', 'st.bust': 'Bust-Quote', 'st.correct': 'Mathe-richtig', 'st.bestPot': 'Bester Topf', 'st.bestDay': 'Bester Tag', 'st.perfect': 'Mathe-perfekt',
      'active': '✓ Aktiv', 'use': 'Benutzen', 'shop.note': 'Nur mit Spiel-Chips. Kein Echtgeld, keine Käufe.', 'account': 'Chip-Konto',
      'tab.badges': 'Abzeichen', 'tab.skin': 'Kugel-Skins', 'tab.urn': 'Urnen',

      'help.kicker': "So geht's", 'help.title': 'Wann hörst du auf?',
      'help.p1': 'Jeden Tag gibt es <b>eine Urne für alle</b> und <b>3 Runden</b>. Dein Topf startet mit <b>10 Chips</b>. Zieh Kugel um Kugel – oder <b>kassier ein</b>, bevor die schwarze kommt.',
      'help.greed': '<b>Ohne Zurücklegen:</b> Jede Kugel verändert das Risiko. <b>Gier-Regel:</b> Jede goldene Kugel lässt {g} in die Urne fallen.',
      'help.greed1': 'eine schwarze Kugel', 'help.greedN': '{n} schwarze Kugeln',
      'help.pro': '<b>Profi-Modus:</b> Ohne Risikoanzeige und Erwartungswert, dafür <b>+25 %</b> auf eingekassierte Chips.',
      'help.lines': 'Nach jeder Runde siehst du die <b>Mathe-Linie</b> (Stopp, sobald der Erwartungswert der nächsten Ziehung negativ ist) und die <b>Glücks-Linie</b> (was beim Weiterziehen passiert wäre). Pech und Fehler sind zwei verschiedene Dinge!',
      'help.keys': 'Tastatur: <kbd>Leertaste</kbd> ziehen · <kbd>K</kbd> einkassieren. Kein Echtgeld, keine Anmeldung.',
      'help.go': "Los geht's!",

      // Kugeln, Modifikatoren, Abzeichen, Shop: DE-Texte kommen aus logic.js bzw. main.js
    },
    en: {
      'meta.title': 'Ballotle – When do you stop?',
      'meta.desc': 'Ballotle: the daily push-your-luck game with a lottery urn. Gold doubles, black takes it all. Draw again or cash out?',
      'aria.sound': 'Sound on/off', 'aria.shop': 'Collection and shop', 'aria.help': 'How to play', 'aria.lang': 'Auf Deutsch wechseln',
      'acct.tip': 'Chip account across all days',
      'tray.empty': 'Brass bowl – still empty',
      'risk.label': 'Bust risk', 'risk.tip': 'Chance that the next draw costs you your pot',
      'pot': 'Pot',
      'pro.hint': '🧠 Pro mode: no help, +25 %',
      'btn.draw': 'DRAW', 'btn.cash': 'CASH OUT',
      'pro.label': 'Pro mode', 'pro.small': 'no risk display · +25 % chips',
      'foot': 'No real money · no sign-up',
      'debug': 'TEST DATE – does not count',
      'urn.aria': 'Lottery urn', 'tray.aria': 'Drawn balls', 'counts.aria': 'Balls in the urn',

      'title.legend': 'Urn Legend', 'title.genius': 'Math Genius', 'title.cold': 'Ice-Cold Calculator', 'title.daredevil': 'Daredevil',
      'title.lucky': 'Lucky Duck', 'title.careful': 'Careful Soul', 'title.regular': 'Regular', 'title.rookie': 'Rookie',

      'round': 'ROUND {n}', 'fogBalls': 'Balls in the fog',
      'shield': '🌈 Shield', 'shield.tip': 'Shield against the next black ball',
      'safe': '🧊 {n} safe', 'safe.tip': 'This part is safe, even if you bust',
      'ev': 'Expected value: <b>{v} chips</b>', 'ev.tip': 'Expected gain if you draw now', 'ev.tipFog': ' (estimate: fog hides half the urn)',
      'ballsLeft': '{n} balls', 'riskShort': 'Risk {p}', 'today': 'Today: {m}',

      'gw.2': 'DOUBLE!', 'gw.4': 'QUADRUPLE!', 'gw.8': 'EIGHTFOLD!', 'gw.16': 'SIXTEENFOLD!', 'gw.32': 'DAREDEVIL!', 'gw.64': 'INSANE!', 'gw.128': 'LEGENDARY!', 'gw.gold': 'GOLD!',
      'fx.shield': 'SHIELD!', 'fx.ice': 'ICE!', 'fx.frozen': 'FROZEN!', 'fx.bolt': 'LIGHTNING!', 'fx.bolt2': 'LIGHTNING! 2 BALLS!', 'fx.fog': 'FOG!',
      'fx.saved': 'SAVED!', 'fx.black': 'BLACK', 'fx.near': 'Phew – close one!', 'fx.greedy': 'THE URN GETS GREEDY…', 'fx.iceSaved': '🧊 {n} saved',
      'fx.bigCatch': 'BIG CATCH!', 'fx.bagged': 'CASHED IN!', 'fx.bust': 'BUST!',
      'badge.toast': 'Badge: {n}',

      'chart.aria': 'History: you, math line, luck line',
      'math.bust': 'busted', 'math.cash': 'cashed out at {m}',
      'v.perfect': '<b>Math-perfect!</b> This is exactly where the mathematician would have stopped too: the expected value of the next draw was negative.',
      'v.early': '<b>Mathematically too early.</b> Drawing on would have been worth <b>{g} chips</b> on average. The mathematician would have kept drawing and {math}.',
      'v.lucky': '<b>Lucky you!</b> You drew past the math stop (from draw {n} the expected value was negative) and it worked out. The mathematician would have {math}.',
      'v.unlucky': '<b>Bad luck, not a mistake.</b> Every one of your draws had a positive expected value. The mathematician would have drawn too and busted right here.',
      'v.mistake': '<b>A mistake, not bad luck.</b> From draw {n} the expected value was negative ({g} chips). The mathematician would have {math}.',
      'h.cash': 'Round {n} · Cashed out', 'h.bust': 'Round {n} · Bust', 'h.proBonus': ' · Pro bonus +25 %',
      'h.iceRescued': 'The ice saved {n} chips', 'h.allGone': 'The black ball took everything',
      'lg.you': 'You', 'lg.math': 'Math line', 'lg.luck': 'Luck line',
      'wi.title': 'What if you had kept drawing?',
      'wi.phew': '😮‍💨 <b>Phew!</b> The next ball would have been black.',
      'wi.could': 'You could have reached <b>{m}</b> – then the urn would have snapped shut.',
      'wi.nothing': 'Drawing on would have gained you nothing.',
      'wi.merciful': 'The urn was merciful: up to <b>{m}</b> without a bust.',
      'decisions': '🎯 {c}/{n} decisions mathematically correct',
      'btn.day': 'Daily results', 'btn.next': 'Next round ({n}/3)',

      'cmp.win': '🏅 You beat the mathematician!', 'cmp.tie': '🤝 Tied with the mathematician.', 'cmp.lose': '👩‍🏫 The mathematician was ahead today.',
      'day.kicker': 'Ballotle #{n} · Daily score', 'day.sub': 'Chips today · Account: {c}', 'day.mathline': '(Math line: {n})',
      'share': '📋 Share result', 'nextUrn': 'Next urn in', 'tomorrow': 'Tomorrow:', 'streakDays': '🔥 {n} days in a row',
      'collShop': '🏆 Collection & shop', 'close': 'Close', 'copied': 'Copied!', 'copied.sub': 'Off to the group chat with it.',

      'st.rounds': 'Rounds', 'st.bust': 'Bust rate', 'st.correct': 'Math-correct', 'st.bestPot': 'Best pot', 'st.bestDay': 'Best day', 'st.perfect': 'Math-perfect',
      'active': '✓ Active', 'use': 'Use', 'shop.note': 'Game chips only. No real money, no purchases.', 'account': 'Chip account',
      'tab.badges': 'Badges', 'tab.skin': 'Ball skins', 'tab.urn': 'Urns',

      'help.kicker': 'How to play', 'help.title': 'When do you stop?',
      'help.p1': 'Every day there is <b>one urn for everyone</b> and <b>3 rounds</b>. Your pot starts at <b>10 chips</b>. Draw ball after ball – or <b>cash out</b> before the black one comes.',
      'help.greed': '<b>No replacement:</b> every ball changes the risk. <b>Greed rule:</b> every gold ball drops {g} into the urn.',
      'help.greed1': 'a black ball', 'help.greedN': '{n} black balls',
      'help.pro': '<b>Pro mode:</b> no risk display or expected value, but <b>+25 %</b> on the chips you cash out.',
      'help.lines': 'After each round you see the <b>math line</b> (stop as soon as the expected value of the next draw is negative) and the <b>luck line</b> (what would have happened if you had kept drawing). Bad luck and mistakes are two different things!',
      'help.keys': 'Keyboard: <kbd>Space</kbd> draw · <kbd>K</kbd> cash out. No real money, no sign-up.',
      'help.go': "Let's go!",

      'ball.G.name': 'Gold', 'ball.G.desc': 'Doubles the pot',
      'ball.S.name': 'Silver', 'ball.S.desc': '+5 chips',
      'ball.B.name': 'Black', 'ball.B.desc': 'Bust – the pot is gone',
      'ball.R.name': 'Rainbow', 'ball.R.desc': 'Shield against the next black ball',
      'ball.I.name': 'Ice', 'ball.I.desc': 'Freezes half of the pot safely',
      'ball.L.name': 'Lightning', 'ball.L.desc': 'Instantly draws two more balls',
      'ball.F.name': 'Fog', 'ball.F.desc': 'Fogs up half the urn',

      'mod.classic.name': 'Classic Urn', 'mod.classic.desc': 'No tricks. Just you, the urn and your gut feeling.',
      'mod.fog.name': 'Fog Urn', 'mod.fog.desc': 'Half of the urn lies in the fog. You can’t see all the balls.',
      'mod.double.name': 'Black Counts Double', 'mod.double.desc': 'Twice as many black balls. But each gold drops in only one, and silver gives +10.',
      'mod.storm.name': 'Storm Urn', 'mod.storm.desc': 'Two extra lightning balls: each instantly draws two more balls.',
      'mod.ice.name': 'Ice Age', 'mod.ice.desc': 'Two extra ice balls. Lock in half of your pot.',
      'mod.silver.name': 'Silver Rain', 'mod.silver.desc': 'Silver gives +10 instead of +5, and there is more of it.',
      'mod.rainbow.name': 'Rainbow Day', 'mod.rainbow.desc': 'Two extra rainbow shields in the urn.',
      'mod.goldrush.name': 'Gold Rush', 'mod.goldrush.desc': 'Three extra gold balls – but each one drops three black balls in.',

      'badge.first.name': 'First Ball', 'badge.first.desc': 'Your first draw.',
      'badge.math.name': 'Math-Perfect', 'badge.math.desc': 'Stopped exactly at the optimal point.',
      'badge.brave.name': 'Daredevil', 'badge.brave.desc': 'Reached x32 in the pot.',
      'badge.jackpot.name': 'Jackpot', 'badge.jackpot.desc': 'Reached x100 in the pot.',
      'badge.saved.name': 'Rainbow Rescue', 'badge.saved.desc': 'A shield swallowed a black ball.',
      'badge.icecold.name': 'Ice Cold', 'badge.icecold.desc': 'Ice saved chips on a bust.',
      'badge.hattrick.name': 'Hat Trick', 'badge.hattrick.desc': 'Cashed out all 3 rounds of a day.',
      'badge.pro.name': 'Pro', 'badge.pro.desc': 'Played a whole day in pro mode.',
      'badge.beatmath.name': 'Better than Math', 'badge.beatmath.desc': 'Daily score above the mathematician.',
      'badge.streak3.name': 'Regular Guest', 'badge.streak3.desc': 'Played 3 days in a row.',
      'badge.nobust7.name': 'Never Busted', 'badge.nobust7.desc': '7 days in a row without a bust.',

      'skin.glanz.name': 'Gloss', 'skin.glanz.desc': 'Classic lottery balls.',
      'skin.pixel.name': 'Pixel', 'skin.pixel.desc': 'Chiptune balls in 8-bit style.',
      'skin.juwel.name': 'Jewel', 'skin.juwel.desc': 'Cut gemstones.',
      'urn.glas.name': 'Glass Urn', 'urn.glas.desc': 'Clear glass, golden frame.',
      'urn.messing.name': 'Brass', 'urn.messing.desc': 'Riveted brass ring, warm glass.',
      'urn.mitternacht.name': 'Midnight', 'urn.mitternacht.desc': 'Neon ring, dark glass.',
    },
  };

  const lang = detect();
  const locale = lang === 'de' ? 'de-CH' : 'en-US';

  // tr('key', {n: 3}) – fällt auf Deutsch, dann auf `fallback` zurück
  function tr(key, vars, fallback) {
    let s = STR[lang][key];
    if (s == null) s = STR.de[key];
    if (s == null) s = fallback != null ? fallback : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : m));
    return s;
  }
  // Übersetzt Datenobjekte mit DE-Text als Fallback (Kugeln, Modifikatoren, Abzeichen, Shop)
  const name = (prefix, id, de) => tr(prefix + '.' + id + '.name', null, de);
  const desc = (prefix, id, de) => tr(prefix + '.' + id + '.desc', null, de);

  // Statische Texte in index.html: data-i18n, data-i18n-title, data-i18n-aria, data-i18n-html
  function applyStatic(root) {
    root = root || document;
    document.documentElement.lang = lang;
    document.title = tr('meta.title');
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = tr('meta.desc');
    root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = tr(el.dataset.i18n)));
    root.querySelectorAll('[data-i18n-html]').forEach((el) => (el.innerHTML = tr(el.dataset.i18nHtml)));
    root.querySelectorAll('[data-i18n-title]').forEach((el) => (el.title = tr(el.dataset.i18nTitle)));
    root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', tr(el.dataset.i18nAria)));
    root.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const [attr, key] = el.dataset.i18nAttr.split(':'); el.setAttribute(attr, tr(key));
    });
  }

  function setLang(l) {
    if (!SUPPORTED.includes(l)) return;
    try { localStorage.setItem(LS, l); } catch (e) { /* privat */ }
    const p = new URLSearchParams(location.search);
    p.delete('lang');
    const q = p.toString();
    location.href = location.pathname + (q ? '?' + q : '') + location.hash;
  }

  window.I18N = { lang, locale, tr, name, desc, applyStatic, setLang, other: lang === 'de' ? 'en' : 'de' };
})();
