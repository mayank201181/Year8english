/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Comma of direct address", "Separates the name of the person being spoken to from the sentence."], ["Object", "The noun receiving the verb's action, as 'Grandma' does without a comma."], ["Full stop", "Marks the end of a complete sentence."], ["Semicolon", "Holds two closely related main clauses together."], ["Apostrophe", "Never used simply to make a plural (so 'FRIED NOODLE'S' is wrong)."]],
      qs: [
        { q: "In 'Let's eat Grandma!', what grammatical role does 'Grandma' accidentally take without a comma of direct address?", o: ["The subject performing the verb 'eat'", "The object of the verb 'eat'", "The main verb of the sentence", "A separate main clause on its own"], a: 1, e: "Without a comma of direct address, 'Grandma' becomes the object of 'eat', turning an invitation into eating her." },
        { q: "Which sentence correctly uses a comma of direct address to show the speaker is talking to Marcus?", o: ["Let's call, Marcus before dinner.", "Let's call Marcus before dinner.", "Please pass the curry, Marcus.", "Please pass, the curry Marcus."], a: 2, e: "A comma of direct address separates the name being spoken to from the rest of the sentence ('...curry, Marcus.'), unlike a single misplaced comma after a verb." }
      ]
    },
    words: {
      title: "Word classes, roots and RAVEN",
      words: [["Word class", "A word's grammatical category, decided by the job it does in a sentence."], ["Abstract noun", "Names an untouchable idea or feeling, such as 'courage'."], ["Modal verb", "Shows possibility or obligation, such as can, could, might, must or should."], ["Determiner vs pronoun", "Determiners come before nouns ('my bag'); pronouns stand alone ('mine')."], ["Word root", "Latin or Greek core carrying meaning: chron (time), bene (good), mal (bad)."], ["RAVEN", "Remember, Affect is a Verb, Effect is a Noun."]],
      qs: [
        { q: "Which group of words consists only of modal verbs showing possibility or obligation?", o: ["under, through, beside", "friendly, lovely, lonely", "Singapore, courage, toves", "can, could, might, must, should"], a: 3, e: "Can, could, might, must and should are modal verbs; the other sets are prepositions, adjectives and nouns." },
        { q: "Using the RAVEN rule, which sentence uses both 'affect' and 'effect' correctly?", o: ["The heavy rain did not affect our match, and it had a cooling effect.", "The loud noise had a strange affect on my focus, yet its effect soon faded.", "Too little sleep can effect your mood, even if it does not affect your memory.", "The new timetable will have a positive affect, though it may effect lunch."], a: 0, e: "RAVEN reminds us that 'affect' is a verb ('did not affect') and 'effect' is a noun ('a cooling effect')." }
      ]
    },
    clauses: {
      title: "Phrases, clauses and four sentence types",
      words: [["Phrase vs clause", "A phrase has no subject doing a verb; a clause has both."], ["Subordinate clause", "Usually starts with an AAAWWUBBIS subordinating conjunction and cannot stand alone."], ["Relative clause", "Starts with who, which, that or whose to describe a noun."], ["Simple sentence", "Contains just one main clause, regardless of how long it is."], ["Compound sentence", "Joins two equal main clauses using a FANBOYS conjunction or a semicolon."], ["Complex & minor sentences", "Complex pairs main and subordinate clauses; minor has no main verb."]],
      qs: [
        { q: "What is the grammatical difference between a phrase and a clause?", o: ["A phrase is always short, whereas a clause is always a long sentence.", "A phrase can stand alone as a complete sentence, whereas a clause cannot.", "A clause has a subject and a verb, whereas a phrase has no subject doing a verb.", "A phrase begins with FANBOYS, whereas a clause always begins with 'which'."], a: 2, e: "A phrase (such as 'under the old bridge') lacks a subject doing a verb, while a clause (such as 'the river froze') has both." },
        { q: "Which sentence type is: 'The exhausted, rain-soaked hikers on the ridge finally reached the hut before dark'?", o: ["Compound sentence", "Simple sentence", "Complex sentence", "Minor sentence"], a: 1, e: "Sentence types depend on clauses, not length: this sentence has just one main clause ('hikers ... reached'), so it is simple." }
      ]
    },
    splice: {
      title: "Defeating the comma splice (enter Semicolon)",
      words: [["Comma splice", "Error of joining two main clauses with only a comma."], ["However / therefore", "Adverbs, not conjunctions; put a semicolon or full stop before them."], ["Non-defining clause", "Removable extra information enclosed by a pair of commas."], ["Colon", "Follows a complete main clause to introduce a list, explanation or reveal."], ["Dashes & brackets", "Dashes add a dramatic twist; brackets whisper a quieter aside."], ["Hyphen", "Shorter punctuation mark that joins words together, like 'well-known'."]],
      qs: [
        { q: "What must come immediately before a colon when introducing a list, explanation or reveal?", o: ["A single noun or short prepositional phrase", "A subordinate clause starting with 'because'", "A coordinating conjunction such as 'and' or 'but'", "A complete main clause"], a: 3, e: "A colon requires a complete main clause before it, then points like a drumroll to a list, explanation or reveal." },
        { q: "Which sentence correctly fixes the comma splice in 'The rain poured down, however we still played'?", o: ["The rain poured down; however, we still played.", "The rain poured down, however, we still played.", "The rain poured down: however we still played.", "The rain poured down however, we still played."], a: 0, e: "'However' is an adverb, not a conjunction, so put a semicolon (or full stop) before it and a comma after it." }
      ]
    },
    apostrophe: {
      title: "Apostrophes, homophones and speech",
      words: [["Apostrophe of omission", "Shows missing letters in contractions like don't, they're and it's (it is)."], ["Apostrophe of possession", "Shows belonging: girl's (singular), girls' (plural ending in s), children's (plural without s)."], ["Possessive pronouns", "Its, hers, yours, theirs and whose show belonging and never take an apostrophe."], ["Homophones", "Words sounding the same with different meanings, like their, there and they're."], ["Speech punctuation", "Put end punctuation inside closing speech marks; start a new line per speaker."], ["TiPToP", "Start a new paragraph for a change of Time, Place, Topic or Person."]],
      qs: [
        { q: "What do the letters in the paragraphing mnemonic TiPToP stand for?", o: ["Tense, Imagery, Purpose, Tone, Pace", "Time, Place, Topic, Person", "Title, Introduction, Point, Topic, Proof", "Theme, Plot, Tone, Perspective"], a: 1, e: "TiPToP stands for Time, Place, Topic, Person — change any one (including a new speaker) to start a new paragraph." },
        { q: "Which sentence uses apostrophes and homophones completely accurately?", o: ["The dog wagged it's tail near the childrens' books.", "The players left there bags in the girls' changing room.", "Who's coat was left on the children's bench?", "The cat licked its paw near the children's toys over there."], a: 3, e: "Possessive 'its' takes no apostrophe, plural 'children' without an 's' takes 's ('children's'), and 'there' refers to a place." }
      ]
    },
    finale: {
      title: "Standard English, register and Kevin's moment",
      words: [["Standard English", "Shared formal English used in exams: 'Arjun and I were', 'could have'."], ["Subject–verb agreement", "Matching a singular or plural verb to the true subject of the sentence."], ["Active vs passive voice", "Active subject acts; passive uses 'be' plus past participle to shift focus."], ["Register", "The level of formality chosen to suit your audience and purpose."], ["Code-switching", "Moving between varieties like Singlish and Standard English to match the situation."], ["PEEL", "Point, Evidence, Explain, Link: structure for analysing how grammar creates effect."]],
      qs: [
        { q: "How is the passive voice formed, and what effect can it create in a sentence like 'Mistakes were made'?", o: ["A form of 'be' plus a past participle; it shifts focus or hides who is to blame.", "A modal verb plus an adjective; it always makes writing sound informal.", "Any past-tense verb on its own; it shows the action happened in the past.", "Two parallel clauses joined by commas; it builds breathless antithesis."], a: 0, e: "The passive voice uses 'be' plus a past participle ('were made'), shifting focus away from the doer or hiding blame." },
        { q: "Which sentence follows Standard English and matches the verb to the true subject?", o: ["Me and Priya was early, so we could of taken the bus.", "The box of old photographs were sitting on the shelf.", "Each of the finalists receives a certificate at assembly.", "Priya and I could of finished earlier, because each of the tasks were tough."], a: 2, e: "'Each' is a singular subject taking the singular verb 'receives'; the other options misuse 'box ... were', 'Me and Priya was' or 'could of'." }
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
