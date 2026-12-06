/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Unseen poem", "A poem you have not studied in class before the assessment."], ["Spoken analysis", "A 3–5 minute verbal argument about a poem after brief preparation."], ["Technique-listing", "Naming poetic devices without explaining meaning or building an argument."], ["Fillers", "Verbal habits like 'um' and 'basically' that weaken a spoken talk."]],
      qs: [
        { q: "In this assessment, how long should a spoken analysis of an unseen poem last?", o: ["Thirty to sixty seconds", "Three to five minutes", "Ten to fifteen minutes", "Twenty to thirty minutes"], a: 1, e: "Mr Hargreaves explains the task is a three-to-five-minute spoken analysis following brief preparation with a pen." },
        { q: "A student begins their unseen poetry talk with: 'Um, this poem is basically about lots of techniques.' What is the main flaw?", o: ["They failed to list at least ten poetic devices in their opening", "They forgot to memorise the poem before the assessment", "They relied on fillers and technique-listing instead of making an argument", "They spoke without reading a full written essay word for word"], a: 2, e: "Mike flags fillers ('um', 'basically') and Nib warns that technique-listing is not an argument about meaning." }
      ]
    },
    reads: {
      title: "Read cold without panicking",
      words: [["TSST", "First-read checklist for WHAT happens: Title, Speaker, Situation, Tone."], ["Speaker / persona", "The voice in a poem; never assume it is the poet."], ["Gist", "A brief one-sentence summary of the poem's literal story."], ["Feature + effect", "Annotation rule: always explain 'so what?' beside any technique named."], ["Connotation", "Ideas or feelings a word suggests beyond its literal meaning."], ["Zooming in", "Exploring a few rich words deeply rather than listing many devices."]],
      qs: [
        { q: "What does the first-read checklist TSST stand for?", o: ["Title, Speaker, Situation, Tone", "Theme, Structure, Stanza, Tempo", "Technique, Simile, Sound, Tension", "Title, Subject, Syntax, Timing"], a: 0, e: "TSST anchors your first read around WHAT is happening: Title, Speaker, Situation, and Tone." },
        { q: "You are annotating 'The sky unzips at four o'clock' on your second read. Which margin note best follows the 'feature + effect' rule?", o: ["Verb, metaphor, personification, rhythm", "The poet says rain starts at four in the afternoon", "Unfamiliar verb — stop here until I find a dictionary", "Verb 'unzips' — sudden, cheeky opening, like a bag flung open"], a: 3, e: "Strong annotation pairs a feature with its connotations and effect rather than merely naming devices or retelling." }
      ]
    },
    volta: {
      title: "Titles, endings and the volta",
      words: [["Volta", "The turning point in a poem, especially in a sonnet."], ["Octave and sestet", "A Petrarchan sonnet's first eight lines and final six lines."], ["Turn words", "Words like 'but', 'yet', 'still', 'now', or 'however' signalling a shift."], ["Structural shift", "A change in tone, tense, or place creating before, turn, after."], ["Caesura", "A mid-line pause, often punctuated, that slows pace or isolates sounds."], ["Enjambment", "A sentence flowing over a line or stanza break without pause."]],
      qs: [
        { q: "In Christina Rossetti's Petrarchan sonnet 'Remember', where does the volta occur and which word signals it?", o: ["Line 1, signalled by 'Remember'", "Line 9, signalled by 'Yet'", "Line 7, signalled by 'Only'", "Line 13, signalled by 'Better'"], a: 1, e: "After the eight-line octave, line 9 opens the sestet with the turn word 'Yet', releasing the loved one." },
        { q: "In Edward Thomas's 'Adlestrop', what structural device appears in 'The steam hissed. Someone cleared his throat.' and what is its effect?", o: ["Caesura — the mid-line full stop isolates two tiny sounds in huge silence", "Enjambment — the sentence spills over the line break to mimic fast motion", "Volta — a turn word reverses the speaker's mood from calm to angry", "Sestet — six short clauses build a loud, crowded station atmosphere"], a: 0, e: "The mid-line full stop creates a caesura, isolating two small sounds so the surrounding silence feels vast." }
      ]
    },
    thesis: {
      title: "On the surface, but really",
      words: [["Thesis", "An arguable big idea stated early that every later point proves."], ["On the surface... but really...", "Formula moving from literal summary to a deeper interpretive argument."], ["Prep time split", "10% gist, 40% annotate, 35% cue card, 15% whispered rehearsal."], ["Only Lazy Students Forget Proper Conclusions", "Talk order: Overview, Language, Structure, Form, Personal response, Conclusion."], ["Cue card", "Brief notes in three columns: Point, short Quote, and Effect word."]],
      qs: [
        { q: "In the mnemonic 'Only Lazy Students Forget Proper Conclusions', what are the six talk sections in order?", o: ["Opening, Line-by-line, Summary, Form, Poetic devices, Conclusion", "Overview, Language, Stanzas, Feelings, Purpose, Context", "Overview, Language, Structure, Form, Personal response, Conclusion", "Opinion, Literature, Structure, Fluency, Pace, Conclusion"], a: 2, e: "The six sections are Overview (thesis), Language, Structure, Form, Personal response, and a Conclusion returning to the thesis." },
        { q: "Which opening best turns a retelling of Paul Laurence Dunbar's 'Sympathy' into an arguable thesis?", o: ["In 'Sympathy', a bird beats its wings against its cage bars and sings across three stanzas.", "Dunbar uses repetition, imagery, rhyme and exclamation marks throughout his poem 'Sympathy'.", "Paul Laurence Dunbar published 'Sympathy' in 1899, and the poem is about a bird wanting to get out.", "On the surface, 'Sympathy' describes a trapped bird, but really its prayer-like song explores human suffering and the ache for freedom."], a: 3, e: "Using 'On the surface... but really...' moves past retelling or technique-listing to make an arguable claim about deeper meaning." }
      ]
    },
    oracy: {
      title: "Sounding like a critic",
      words: [["PEEP", "Delivery checklist: Pace, Eye contact, Emphasis, and calm silent Pauses."], ["Signposting", "Phrases like 'Moving on to structure...' that guide listeners through points."], ["Tentative phrasing", "Balanced hedges like 'could suggest' or 'perhaps' recognising multiple meanings."], ["Embedded quotation", "A short quote woven into speech and voiced by slowing down."], ["PEEL", "Point, Evidence, Explain, Link — the structure for each analytical point."]],
      qs: [
        { q: "In spoken delivery, what does the acronym PEEP remind you to use?", o: ["Point, Evidence, Explain, Personal response", "Pace, Eye contact, Emphasis, Pauses", "Pitch, Emotion, Enjambment, Pronouns", "Preparation, Expression, Evaluation, Posture"], a: 1, e: "PEEP stands for Pace, Eye contact, Emphasis, and Pauses — replacing fillers like 'um' with calm silence." },
        { q: "Which spoken sentence best uses an embedded quotation and balanced tentative phrasing?", o: ["Thomas repeats 'farther and farther', which could suggest the birdsong ripples outwards into a vast landscape.", "Quote, farther and farther, unquote proves beyond doubt that Thomas only cares about county geography.", "It could maybe perhaps possibly suggest that the blackbird might sort of be feeling quite lonely.", "Um, the whole final stanza is basically about lots of birds singing near Oxfordshire and Gloucestershire."], a: 0, e: "It embeds a short quotation smoothly and uses one balanced hedge ('could suggest') while staying confident with evidence." }
      ]
    },
    questions: {
      title: "Follow-up questions without panic",
      words: [["Follow-up questions", "Teacher questions rewarding flexible thinking on your feet, not traps."], ["PACE", "Q&A routine: Pause, Answer directly, Cite the poem, Extend or Evaluate."], ["Weighing alternatives", "Testing a rival reading fairly with text evidence before concluding."], ["Five mark-scheme pillars", "Understanding, Analysis, Terminology, Personal response, and Delivery."], ["Personal response", "A reasoned reaction naming a specific lingering line, not 'I liked it'."]],
      qs: [
        { q: "When answering a teacher's follow-up question, what does the PACE routine stand for?", o: ["Plan, Annotate, Compare, Explain", "Pace, Audience, Confidence, Eye contact", "Predict, Argue, Conclude, Emphasise", "Pause, Answer directly, Cite the poem, Extend or Evaluate"], a: 3, e: "PACE reminds you to Pause, Answer directly, Cite the poem with evidence, and then Extend or Evaluate." },
        { q: "Your teacher challenges your reading of Dunbar's 'Sympathy' by asking whether the ending is hopeful. What is the strongest response?", o: ["Say 'I don't know' quickly so the teacher moves on to an easier question", "Insist your first answer is the only valid reading and ignore any hopeful evidence", "Pause, revisit the last stanza, cite 'upward to Heaven' alongside the 'bruised' wing, and weigh both readings", "Abandon your original thesis completely and say you liked the poem because it was interesting"], a: 2, e: "Returning to the text to weigh counter-evidence ('upward to Heaven') against the 'bruised' wing shows flexible, top-band thinking." }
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
