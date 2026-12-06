/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Simile", "Compares two things using 'like' or 'as', such as Tennyson's 'like a thunderbolt'."], ["Metaphor", "Compares directly by saying one thing IS another, without 'like' or 'as'."], ["Vague effect", "Generic phrases like 'makes the reader want to read on' fail to analyse."]],
      qs: [
        { q: "What is the key difference between a simile and a metaphor?", o: ["A metaphor uses 'like' or 'as', whereas a simile says one thing IS another", "A simile is always longer than one line, whereas a metaphor is a single word", "A simile uses 'like' or 'as', whereas a metaphor says one thing IS another", "A simile describes only sounds, whereas a metaphor describes only colours"], a: 2, e: "A simile compares two things using 'like' or 'as', whereas a metaphor states directly that one thing is another." },
        { q: "A student writes: 'Wordsworth uses a metaphor in \"I wandered lonely as a cloud\", which makes the reader want to read on.' What are the two errors?", o: ["It is a metaphor rather than a simile, and the quotation is too short", "'As a cloud' is a simile not a metaphor, and 'makes the reader want to read on' is a vague effect", "Wordsworth did not write this line, and adjectives should not be quoted", "Using 'as' means it is neither a simile nor a metaphor, and the poem's date is missing"], a: 1, e: "'As a cloud' compares using 'as' (making it a simile), and 'makes the reader want to read on' fails to explain a specific effect." }
      ]
    },
    golden: {
      title: "Effect, speaker & tone",
      words: [["Feature spotting", "Naming a poetic device without explaining its effect; earns almost nothing."], ["Connotations", "Associations and feelings a word carries beyond its literal dictionary meaning."], ["Speaker / persona", "The voice saying the poem, not automatically the poet ('poet chooses, speaker says')."], ["Dramatic monologue", "Poem spoken by one character to a silent listener, e.g. Browning's 'My Last Duchess'."], ["Tone vs mood", "Tone is the speaker's attitude; mood is the atmosphere the reader feels."], ["SMILE", "Unseen poem checklist: Structure, Meaning, Imagery, Language, Effect (Effect in every sentence)."]],
      qs: [
        { q: "What is the difference between tone and mood in poetry analysis?", o: ["Tone is the speaker's attitude, while mood is the atmosphere the reader feels", "Tone is the atmosphere the reader feels, while mood is the poet's biography", "Tone is the rhyme pattern, while mood is the length of each stanza", "Tone appears only in dramatic monologues, while mood appears in every poem"], a: 0, e: "Tone refers to the speaker's attitude (such as wistful, awed or bitter), whereas mood is the atmosphere the poem creates for the reader." },
        { q: "Which response about 'Monsoon, Four O'Clock' follows the WHAT? HOW? WHY? analysis chain rather than feature spotting?", o: ["The poet uses a simile, 'clenches like a fist', and also uses imagery and language.", "The poem describes a Singapore afternoon when a heavy rainstorm starts and people run indoors.", "The phrase 'clenches like a fist' proves the poet felt angry on the day they wrote it.", "The simile 'clenches like a fist' draws on the tense, aggressive connotations of 'clenches' to create a threatening mood before the storm."], a: 3, e: "It names the technique, embeds a short quotation, unpacks the connotations of 'clenches', and explains the threatening mood created." }
      ]
    },
    imagery: {
      title: "Imagery: pictures made of words",
      words: [["Extended metaphor", "A metaphor developed across several lines or a whole poem, e.g. Dickinson's bird."], ["Personification", "Giving human qualities or actions to non-human things, e.g. 'The wrinkled sea... crawls'."], ["Pathetic fallacy", "Weather or nature reflecting human emotion, e.g. Keats's withered sedge mirroring despair."], ["Symbolism", "An object or creature representing a bigger idea, e.g. Blake's Lamb for innocence."], ["Semantic field", "Words from one area of meaning, e.g. hammer, chain, furnace, anvil."]],
      qs: [
        { q: "Which imagery technique uses weather or nature to mirror human emotions?", o: ["Semantic field", "Extended metaphor", "Symbolism", "Pathetic fallacy"], a: 3, e: "Pathetic fallacy is when weather or nature reflects human feelings, as in Keats's withered, silent landscape mirroring despair." },
        { q: "In Tennyson's 'The Eagle', which technique is used in 'The wrinkled sea beneath him crawls', and what is its effect?", o: ["Pathetic fallacy: stormy weather mirrors the eagle's grief", "Personification: human traits shrink the vast ocean into something old and weak beneath the eagle", "Symbolism: the sea stands for childhood innocence", "Simile: the ocean is compared to an old creature using 'like' or 'as'"], a: 1, e: "Giving the sea human traits ('wrinkled', 'crawls') is personification, shrinking the ocean into something old and feeble to emphasise the eagle's power." }
      ]
    },
    sound: {
      title: "Sound: poems are made to be heard",
      words: [["Alliteration", "Repeated consonant sounds at the start of nearby words, e.g. 'clasps... crag... crooked'."], ["Assonance", "Repeated vowel sounds inside nearby words, e.g. Poe's 'mellow wedding bells'."], ["Consonance", "Repeated consonant sounds within or ending nearby words, e.g. 'black, cracked rocks'."], ["Sibilance", "Repeated 's', 'sh' or soft 'c' sounds; can feel soothing or sinister."], ["Plosives", "Explosive consonants (p, b, t, d, k, g) creating harsh or abrupt effects."], ["Onomatopoeia", "A word imitating the sound it describes, e.g. 'rattle' or 'stuttering'."]],
      qs: [
        { q: "Which sound device is the repetition of vowel sounds inside nearby words?", o: ["Alliteration", "Consonance", "Assonance", "Sibilance"], a: 2, e: "Assonance repeats vowel sounds inside nearby words (such as the short 'e' in Poe's 'mellow wedding bells'), whereas alliteration repeats starting consonant sounds." },
        { q: "In Wilfred Owen's 'The shrill, demented choirs of wailing shells', which sound device links 'shrill' and 'shells', and how should you explain its effect?", o: ["Sibilance — specify that the hissing 'sh' and 's' sounds feel sinister, mimicking shells flying through the air", "Sibilance — note that repeated 's' and 'sh' sounds always create a calm, soothing mood", "Assonance — point out that 'shrill' and 'shells' share the exact same vowel sound", "Onomatopoeia — explain that 'choirs' imitates the noise of a machine gun"], a: 0, e: "Sibilance can be soothing or sinister, so you must specify that here the hissing sounds feel menacing like incoming shells." }
      ]
    },
    rhythm: {
      title: "Rhythm, metre & rhyme",
      words: [["Metre & foot", "Regular pattern of stressed and unstressed syllables, measured in units called feet."], ["Iamb vs trochee", "Iamb goes da-DUM ('a-WAY', heartbeat); trochee goes DUM-da ('TI-ger', hammering)."], ["Iambic pentameter", "Five iambic feet per line (ten syllables), creating a steady heartbeat rhythm."], ["Half (slant) rhyme", "Words with close but imperfect end sounds (e.g. 'soul / all'), creating unease."], ["Internal rhyme", "A rhyme occurring inside a single line rather than at line ends."], ["Rhyme scheme", "Letter pattern tracking end rhymes (e.g. ABABCC, ending in a rhyming couplet)."]],
      qs: [
        { q: "What makes one regular line of iambic pentameter?", o: ["Four iambic feet (eight syllables), with each foot going da-DUM", "Five iambic feet (ten syllables), with each foot going da-DUM", "Five trochaic feet (ten syllables), with each foot going DUM-da", "Three anapaestic feet (nine syllables), creating a galloping rhythm"], a: 1, e: "Iambic pentameter has five iambs (da-DUM), giving ten syllables per line with a steady heartbeat rhythm like Shakespeare's Sonnet 18." },
        { q: "A six-line stanza ends with the words: 'lake, sky, wake, high, shore, more'. What is its rhyme scheme, and how does it close?", o: ["AABBCC, closing with an internal rhyme", "ABCBDD, closing with a half rhyme", "ABBAAC, closing with an eye rhyme", "ABABCC, closing with a rhyming couplet"], a: 3, e: "Labelling returning end sounds gives lake/wake (A), sky/high (B), and shore/more (C) — ABABCC, ending neatly on a rhyming couplet." }
      ]
    },
    form: {
      title: "Form, structure & the Volta",
      words: [["Enjambment vs end-stopping", "Enjambment runs a sentence across a line break; end-stopping pauses with end punctuation."], ["Caesura", "A pause inside a line created by punctuation, e.g. 'Yes. I remember Adlestrop—'."], ["Volta", "A turn in mood or argument, often signalled by 'Yet' or 'But'."], ["Sonnet forms", "14 lines: Petrarchan (octave, sestet, line 9 turn) or Shakespearean (three quatrains, couplet)."], ["Cyclical structure", "Ending where a poem began, often with a revealing change ('Could' to 'Dare')."], ["Free verse", "Poetry without fixed rhyme or metre, shaped by deliberate line breaks."]],
      qs: [
        { q: "How is a Petrarchan sonnet structured, and where does its volta usually occur?", o: ["Three quatrains and a rhyming couplet (ABAB CDCD EFEF GG), turning at line 13", "Five tercets and a final quatrain with two refrains, turning at line 16", "An eight-line octave (ABBAABBA) and a six-line sestet, turning at line 9", "Two septets with no fixed rhyme scheme, turning at line 8"], a: 2, e: "A Petrarchan sonnet pairs an eight-line octave (ABBAABBA) with a six-line sestet and places its volta (turn) at line 9, as in Rossetti's 'Remember'." },
        { q: "At line 9 of Rossetti's 'Remember', she writes: 'Yet if you should forget me for a while / And afterwards remember'. Which two structural devices appear here?", o: ["A volta (turning on 'Yet') and enjambment (the sentence runs over 'while' without punctuation)", "End-stopping (a pause after 'while') and a Shakespearean couplet turn", "A caesura (a mid-line full stop) and free verse with no rhyme scheme", "Cyclical structure (repeating line 1 unchanged) and a ballad refrain"], a: 0, e: "'Yet' signals the Petrarchan sonnet's volta at line 9, and the lack of punctuation after 'while' creates enjambment as the sentence flows into line 10." }
      ]
    }
  };

  var audioEl = null;
  var origPlay = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this instanceof HTMLAudioElement) audioEl = this; return origPlay.apply(this, arguments); };

  /* Spoken recap: browser text-to-speech (no downloads). Unlock it on the first tap, for iPad/iPhone. */
  var SYN = window.speechSynthesis || null, voice = null, unlocked = false;
  function pickVoice(lang) {
    if (!SYN) return null;
    var vs = SYN.getVoices() || [];
    if (lang && !/^en/i.test(lang)) {
      var exact = new RegExp('^' + lang.replace(/[-_]/g, '[-_]'), 'i');
      for (var a = 0; a < vs.length; a++) if (exact.test(vs[a].lang)) return vs[a];
      if (/^zh/i.test(lang)) {
        for (var b = 0; b < vs.length; b++) if (/^zh[-_](CN|SG|Hans)/i.test(vs[b].lang)) return vs[b];
        for (var b2 = 0; b2 < vs.length; b2++) if (/^zh[-_]TW/i.test(vs[b2].lang)) return vs[b2];
      }
      var base = new RegExp('^' + lang.split(/[-_]/)[0] + '(?:[-_]|$)', 'i');
      for (var c = 0; c < vs.length; c++) if (base.test(vs[c].lang)) return vs[c];
      return null;
    }
    var pref = ['Daniel', 'Serena', 'Kate', 'Google UK English Female', 'Google UK English Male', 'Microsoft Sonia', 'Microsoft Libby', 'Microsoft Ryan'];
    for (var i = 0; i < pref.length; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(pref[i]) === 0) return vs[j];
    for (var k = 0; k < vs.length; k++) if (/^en[-_]GB/i.test(vs[k].lang)) return vs[k];
    for (var m = 0; m < vs.length; m++) if (/^en/i.test(vs[m].lang)) return vs[m];
    return null;
  }
  function refreshVoice() { voice = pickVoice(); }
  if (SYN) { refreshVoice(); try { SYN.addEventListener('voiceschanged', refreshVoice); } catch (e) { /* old Safari */ } }
  document.addEventListener('click', function () {
    if (!SYN || unlocked) return; unlocked = true;
    try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; SYN.speak(u); } catch (e) { /* ignore */ }
  }, true);
  function sayable(s, lang) {
    var t = String(s);
    if (lang && /^zh/i.test(lang)) {
      if (/[\u4e00-\u9fff]/.test(t)) t = t.replace(/[A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z\u00C0-\u024F\u1E00-\u1EFF]+)*/g, ' ');
      return t.replace(/[“”"()（）]/g, '').replace(/[\/—–]+/g, '，').replace(/(\s*，\s*)+/g, '，').replace(/^，|，$/g, '').replace(/\s+/g, ' ').trim();
    }
    if (lang && !/^en/i.test(lang)) {
      return t.replace(/\s*\/\s*/g, ', ').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
    }
    return t.replace(/CO₂/g, 'carbon dioxide').replace(/O₂/g, 'oxygen').replace(/H₂O/g, 'water')
      .replace(/→/g, ' to ').replace(/~/g, 'about ').replace(/°C/g, ' degrees Celsius').replace(/°/g, ' degrees')
      .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/=/g, ' equals ').replace(/\s\/\s/g, ' or ')
      .replace(/(\w)\/(\w)/g, '$1 or $2').replace(/[“”"()]/g, '').replace(/—|–/g, ', ').replace(/\s+/g, ' ').trim();
  }
  function speak(text, done, lang) {
    if (!SYN) { setTimeout(done, 3500); return; }
    var v = lang ? pickVoice(lang) : (voice || pickVoice());
    if (lang && !/^en/i.test(lang) && !v) { setTimeout(done, 900); return; }
    var clean = sayable(text, lang);
    if (!clean) { setTimeout(done, 400); return; }
    var finished = false, fin = function () { if (finished) return; finished = true; clearTimeout(guard); done(); };
    var u = new SpeechSynthesisUtterance(clean);
    if (v) u.voice = v; u.lang = v ? v.lang : (lang || 'en-GB'); u.rate = 0.95;
    u.onend = fin; u.onerror = fin;
    var guard = setTimeout(fin, 2500 + clean.length * 90);   // never get stuck if the browser drops the event
    try { SYN.cancel(); SYN.speak(u); } catch (e) { fin(); }
  }

  function start() {
    var tlEl = document.getElementById('timeline'), player = document.getElementById('player');
    if (!tlEl || !player) return;
    var TL = JSON.parse(tlEl.textContent), ends = [];
    TL.chapters.forEach(function (c) { if (CP[c.id]) ends.push({ id: c.id, end: c.lines[c.lines.length - 1].end }); });
    var shown = {}, last = -1, open = false, runId = 0;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    var css = document.createElement('style');
    css.textContent = '#cp-ov{position:absolute;inset:0;z-index:50;background:rgba(15,23,42,.95);color:#fff;overflow:auto;padding:16px;font-family:"Atkinson Hyperlegible Next",system-ui,sans-serif}' +
      '#cp-ov .cp-in{max-width:640px;margin:0 auto}#cp-ov h3{margin:0 0 4px;font-size:20px}#cp-ov .cp-sub{opacity:.85;font-size:14px;margin:0 0 10px}' +
      '#cp-ov .cp-words{display:grid;gap:8px;margin:0 0 12px;padding:0;list-style:none}' +
      '#cp-ov .cp-words li{background:rgba(255,255,255,.08);border-radius:12px;padding:9px 12px;font-size:16px;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s,background .35s}' +
      '#cp-ov .cp-words li.on{opacity:1;transform:none}#cp-ov .cp-words li.now{background:rgba(251,191,36,.22);box-shadow:0 0 0 2px #fbbf24 inset}' +
      '#cp-ov .cp-words b{color:#fde68a;font-size:18px}#cp-ov .cp-qs[hidden]{display:none}' +
      '#cp-ov .cp-q{background:rgba(255,255,255,.06);border-radius:12px;padding:10px;margin:0 0 10px}#cp-ov .cp-q p{margin:0 0 8px;font-weight:700}' +
      '#cp-ov .cp-o{display:block;width:100%;text-align:left;margin:5px 0;padding:9px 12px;min-height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:transparent;color:#fff;font:600 15px inherit;cursor:pointer}' +
      '#cp-ov .cp-o.ok{border-color:#22c55e;background:rgba(34,197,94,.2)}#cp-ov .cp-o.no{border-color:#ef4444;background:rgba(239,68,68,.2)}#cp-ov .cp-e{font-size:14px;margin:6px 0 0}' +
      '#cp-ov .cp-go{display:inline-block;margin-top:6px;padding:11px 18px;min-height:44px;border-radius:999px;border:0;background:#fbbf24;color:#111;font:800 16px inherit;cursor:pointer}' +
      '#cp-ov .cp-sec{margin:0 0 10px 0;padding:8px 14px;min-height:40px;border-radius:999px;border:2px solid rgba(255,255,255,.35);background:transparent;color:#fff;font:700 14px inherit;cursor:pointer}' +
      '#cp-ov .cp-skip{margin-left:10px;background:transparent;border:0;color:#cbd5e1;text-decoration:underline;cursor:pointer;font-size:14px}';
    document.head.appendChild(css);
    if (getComputedStyle(player).position === 'static') player.style.position = 'relative';

    function show(id) {
      var c = CP[id]; if (!c) return;
      open = true; shown[id] = true; var tok0 = ++runId;
      var btn = document.getElementById('btn-play');
      if (audioEl && !audioEl.paused && btn) btn.click(); else if (audioEl && !audioEl.paused) audioEl.pause();
      var h = '<div class="cp-in"><h3>⏸ Key words: ' + esc(c.title) + '</h3><p class="cp-sub">Listen and read: each new word, then what it means.</p><ul class="cp-words">' +
        c.words.map(function (w, wi) { return '<li data-wi="' + wi + '"><b>' + esc(w[0]) + '</b>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul>' +
        '<button type="button" class="cp-sec" data-act="replay" hidden>🔊 Hear the words again</button> <button type="button" class="cp-sec" data-act="skipread">⏭ Skip to the questions</button>' +
        '<div class="cp-qs" hidden><p class="cp-sub">Quick check</p>' +
        c.qs.map(function (q, qi) { return '<div class="cp-q" data-qi="' + qi + '"><p>' + (qi + 1) + '. ' + esc(q.q) + '</p>' +
          q.o.map(function (o, oi) { return '<button type="button" class="cp-o" data-oi="' + oi + '">' + esc(o) + '</button>'; }).join('') + '<p class="cp-e" hidden></p></div>'; }).join('') +
        '<button type="button" class="cp-go">▶ Continue the episode</button><button type="button" class="cp-skip">Skip</button></div></div>';
      var ov = document.createElement('div'); ov.id = 'cp-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Key words and quick check'); ov.innerHTML = h;
      player.appendChild(ov);
      var items = ov.querySelectorAll('.cp-words li'), qs = ov.querySelector('.cp-qs'),
          replayBtn = ov.querySelector('[data-act="replay"]'), skipBtn = ov.querySelector('[data-act="skipread"]');

      function revealQs() {
        items.forEach(function (li) { li.classList.add('on'); li.classList.remove('now'); });
        qs.hidden = false; replayBtn.hidden = false; skipBtn.hidden = true;
      }
      function readFrom(k, then, tok) {
        if (tok !== runId || !document.getElementById('cp-ov')) return;
        if (k >= items.length) { then(); return; }
        items.forEach(function (li) { li.classList.remove('now'); });
        var li = items[k]; li.classList.add('on', 'now');
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* ignore */ }
        var w = c.words[k];
        var next = function () { setTimeout(function () { readFrom(k + 1, then, tok); }, 350); };
        if (w[2] && SYN) {
          speak(w[0], function () {
            if (tok !== runId || !document.getElementById('cp-ov')) return;
            setTimeout(function () {
              if (tok !== runId || !document.getElementById('cp-ov')) return;
              speak(w[1] + '.', next);
            }, 220);
          }, w[2]);
        } else {
          speak(w[0] + '. ' + w[1] + '.', next);
        }
      }
      setTimeout(function () { readFrom(0, revealQs, tok0); }, 400);

      ov.addEventListener('click', function (e) {
        var act = e.target.closest('[data-act]');
        if (act && act.dataset.act === 'skipread') { runId++; if (SYN) SYN.cancel(); revealQs(); return; }
        if (act && act.dataset.act === 'replay') { if (SYN) SYN.cancel(); var t2 = ++runId; readFrom(0, function () { items.forEach(function (li) { li.classList.remove('now'); }); }, t2); return; }
        var o = e.target.closest('.cp-o');
        if (o) {
          var box = o.closest('.cp-q'); if (box.dataset.done) return; box.dataset.done = '1';
          var q = c.qs[+box.dataset.qi], oi = +o.dataset.oi;
          box.querySelectorAll('.cp-o').forEach(function (b, i) { if (i === q.a) b.classList.add('ok'); else if (i === oi) b.classList.add('no'); b.disabled = true; });
          var ex = box.querySelector('.cp-e'); ex.hidden = false; ex.textContent = (oi === q.a ? '✅ Correct! ' : '❌ Not quite. ') + q.e;
          return;
        }
        if (e.target.closest('.cp-go') || e.target.closest('.cp-skip')) {
          runId++; if (SYN) SYN.cancel();
          ov.remove(); open = false;
          var btn2 = document.getElementById('btn-play');
          if (btn2) btn2.click(); else if (audioEl) audioEl.play();
        }
      });
    }

    setInterval(function () {
      if (!audioEl || open) return;
      var t = audioEl.currentTime;
      if (!audioEl.paused && last >= 0 && t > last && t - last < 1.5) {
        for (var k = 0; k < ends.length; k++) {
          var x = ends[k];
          if (!shown[x.id] && last < x.end && t >= x.end) { show(x.id); break; }
        }
      }
      last = t;
    }, 150);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
