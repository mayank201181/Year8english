/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Code-switching", "Moving between languages or dialects depending on the situation and audience."], ["Mother tongue", "The first language you learn at home."], ["UNESCO Intangible Cultural Heritage", "Official recognition of shared living culture; Singapore hawker culture joined in 2020."]],
      qs: [
        { q: "In the cold open, what term does Lexi use for Mei's shift to 'Uncle, one kopi-O kosong, can?' at the hawker stall?", o: ["Broken English", "Code-switching", "Formal rhetoric", "Literal translation"], a: 1, e: "Lexi corrects Nib by calling Mei's local hawker order code-switching — a deliberate, 'mended' skill rather than broken English." },
        { q: "Why does Mei's order ('Uncle, one kopi-O kosong, can?') work with the kopi uncle while Will's overly formal speech fails?", o: ["The kopi uncle could not understand any English words at all.", "Will forgot to say 'please' at the end of his order.", "Formal grammar is banned at UNESCO heritage sites.", "Mei uses a shared local code that fits the hawker setting and relationship."], a: 3, e: "Mei's local code ('Uncle', 'kopi-O kosong') fits the hawker centre and signals community belonging, whereas Will's archaic speech is out of place." }
      ]
    },
    language: {
      title: "Identity, dialect & code-switching",
      words: [["Identity", "Your sense of who you are."], ["Culture", "A group's shared way of life: languages, food, stories, faith and manners."], ["Heritage", "What earlier generations hand down to you, including traditions, languages and values."], ["PLACE", "Five lenses for scanning identity poems: Place, Language, Ancestors, Community, Expression."], ["Creole phonetic spelling", "Spelling words as they sound in an accent, refusing correction into Standard English."], ["Extended metaphor", "A comparison developed across a whole poem, such as Bhatt's regrowing mother tongue."]],
      qs: [
        { q: "What do the five letters of Mr H's PLACE mnemonic stand for when scanning an identity poem?", o: ["Plot, Language, Alliteration, Contrast, Ending", "Perspective, Line-length, Accent, Context, Emotion", "Place, Language, Ancestors, Community, Expression", "Place, Lyric, Audience, Culture, Emphasis"], a: 2, e: "PLACE stands for Place, Language, Ancestors, Community, and Expression — five lenses for spotting identity themes in any poem." },
        { q: "A student argues that John Agard's 'Explain yuself' and 'wha yu mean' show poor spelling. How should you correct this analysis?", o: ["Agard uses deliberate Caribbean Creole phonetic spelling so readers hear his real accent and cannot 'correct' his voice.", "Agard forgot Standard English rules because the poem was drafted quickly as speech notes.", "The spelling shows that code-switching between two dialects leaves speakers confused.", "Non-standard spelling is used only for humour and has no connection to identity."], a: 0, e: "Agard deliberately uses Caribbean Creole phonetic spelling to force readers to hear his real accent rather than 'correcting' his voice into Standard English." }
      ]
    },
    heritage: {
      title: "Heritage, symbolic objects & Ah Ma",
      words: [["Symbol", "A concrete object (clothes, bangles, recipes) standing for an abstract idea or past."], ["Unresolved ending", "Closing in tension or ambiguity ('of no fixed nationality') rather than neat resolution."], ["Sensory lists", "Vivid lists appealing to the senses, such as Naidu's market wares celebrating Indian craft."]],
      qs: [
        { q: "In Moniza Alvi's 'Presents from my Aunts in Pakistan', what does Mr H say the ending 'of no fixed nationality' shows about identity poems?", o: ["Identity poems must always finish with the speaker choosing a single nationality.", "The speaker dislikes the colours of the 'peacock-blue' outfit and glass bangles.", "The poem is celebrating Indian craft under British rule in 1912.", "Identity poems do not always end neatly resolved and can remain in tension."], a: 3, e: "Alvi's speaker admires her aunts' gifts yet feels 'alien in the sitting-room', ending 'of no fixed nationality' to show unresolved in-between identity." },
        { q: "In 'In Paati's Language', speaking one clumsy Tamil sentence feels like putting on a grandmother's bangle. Applying Nib's rule, why is the bangle an effective symbol?", o: ["It shows that heritage can only be passed down through expensive jewellery.", "It turns a concrete family object into a stand-in for an abstract bond of heritage.", "It proves the speaker already speaks Tamil fluently without any hesitation.", "It compares the speaker's grandmother to a market trader in Hyderabad."], a: 1, e: "Heritage poems turn concrete objects like bangles into symbols of an abstract past, making a loved relative's language feel tangible and treasured." }
      ]
    },
    belonging: {
      title: "Migration, place & two worlds",
      words: [["Migration", "Moving from one country to live in another."], ["Displacement", "Being moved, or feeling uprooted and out of place, away from home."], ["Belonging", "Feeling accepted and at home in a place or community."], ["Contrast", "Placing opposing images side by side, like 'emerald island' against 'grey metallic' London."], ["Third culture kid", "A child raised outside their parents' home culture, often moving between countries."], ["Mother of Exiles", "Lazarus's 1883 metaphor presenting the Statue of Liberty as a welcoming parent to migrants."]],
      qs: [
        { q: "In migration poetry such as Grace Nichols's 'Island Man', what does 'displacement' mean?", o: ["Feeling uprooted and out of place, away from where you belong", "Moving fluently between two languages depending on the audience", "Using concrete family recipes to celebrate a grandparent's cooking", "Repeating a single phrase at the start of successive lines"], a: 0, e: "Displacement means being moved, or feeling uprooted and out of place, caught between memories of home and a new country." },
        { q: "In 'Island Man', Grace Nichols contrasts 'blue surf' on an 'emerald island' with 'grey metallic' London, using unpunctuated drifting lines. What effect does this create?", o: ["It proves the Island Man prefers London traffic to the Caribbean sea.", "It shows the Island Man has achieved full belonging in both places, as in 'Hurricane Hits England'.", "It mirrors a displaced mind drifting like waves between a warm remembered home and a harsh city.", "It copies the welcoming voice of Emma Lazarus's Statue of Liberty."], a: 2, e: "Contrasting warm blue-green imagery with 'grey metallic' city noise and wave-like unpunctuated lines captures the Island Man's pull between two worlds." }
      ]
    },
    masks: {
      title: "Masks, form & zooming in",
      words: [["Rondeau", "Strict form with two rhyme sounds and a returning refrain, mirroring entrapment."], ["Refrain", "A line or phrase repeated through a poem, like 'We wear the mask'."], ["Free verse", "Poetry without regular rhyme or metre, creating a natural, unrestrained speaking voice."], ["Caesura", "A pause inside a line of poetry, such as Dickinson's whispering dashes."], ["Anaphora", "Repeating the same word at the start of successive lines, like Tagore's 'Where...'."], ["D-C-E-L", "Single-word analysis steps: Denotation (literal meaning), Connotations (associations), Effect, Link to theme."]],
      qs: [
        { q: "What does Nib's D-C-E-L mnemonic stand for when zooming in on a single word?", o: ["Dialect, Context, Emotion, Line-break", "Denotation, Connotations, Effect, Link", "Description, Contrast, Evidence, Language", "Diction, Caesura, Enjambment, Lyric"], a: 1, e: "D-C-E-L ('Dogs Chase Every Lizard') guides single-word analysis through Denotation, Connotations, Effect, and Link to the poem's theme." },
        { q: "Applying D-C-E-L, why is Emma Lazarus's choice of 'huddled masses' more effective than writing 'crowded masses'?", o: ["'Huddled' simply denotes a large number of people with no extra emotional associations.", "'Huddled' implies the arriving migrants are hostile rather than vulnerable.", "'Huddled' creates a caesura that makes the Statue of Liberty whisper a secret.", "'Huddled' connotes cold, fear and pressing together for warmth, building instant sympathy."], a: 3, e: "Unlike 'crowded', 'huddled' carries connotations of cold, fear, and pressing together for warmth, creating immediate sympathy for migrants." }
      ]
    },
    compare: {
      title: "Comparing two poems & PEEL",
      words: [["Many Musicians Compose", "Compare two poems across Message (ideas), Methods (techniques), and Context (background)."], ["Integrated comparison", "Discussing both poems in every paragraph around one shared point."], ["Block comparison", "Writing all about Poem A then all about Poem B, which drops marks."], ["Comparative connectives", "Linking words showing similarity or difference, such as 'similarly', 'both', 'whereas', 'in contrast'."], ["PEEL", "Analytical paragraph structure: Point, Evidence (embedded quotation), Explain (technique and effect), Link."], ["Stereotype", "An over-simplified, fixed idea about a group; avoid these in identity writing."]],
      qs: [
        { q: "What is an integrated comparison, and why is it stronger than a block comparison?", o: ["It discusses both poems in every paragraph using comparative connectives instead of writing all about Poem A then Poem B.", "It finishes every point on Poem A first and adds one comparative sentence in the conclusion.", "It compares only the poets' historical backgrounds and skips poetic methods like form.", "It copies long stanzas from both poems without embedding short quotations."], a: 0, e: "An integrated comparison puts both poems in every paragraph joined by comparative connectives, whereas a block comparison separates them and drops marks." },
        { q: "Which sentence is the strongest integrated comparison of 'We Wear the Mask' and 'Half-Caste'?", o: ["Dunbar writes about wearing a mask in 1895. Agard writes about Picasso and Tchaikovsky.", "Both poets use a strict rondeau form to trap the speaker behind a smiling mask.", "While Dunbar's speakers hide pain behind a collective 'we' in a strict rondeau, Agard's speaker confronts 'yu' directly in free verse.", "Agard personifies a mask that 'grins and lies', whereas Dunbar mocks the label 'half-caste'."], a: 2, e: "This sentence integrates both message and method (pronouns and form) using the comparative connective 'While', with accurate attribution to each poet." }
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
