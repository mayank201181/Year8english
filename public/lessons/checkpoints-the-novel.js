/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Novel", "A long work of constructed prose fiction written in sentences and paragraphs."], ["Constructed", "Characters and events are deliberate choices made by the writer, not real people."], ["WHAT, HOW, WHY", "What happens, how the writer shows it, and why; analysis needs HOW and WHY."], ["Omniscient narrator", "An all-knowing narrator who can see into every character's mind and thoughts."]],
      qs: [
        { q: "When analysing a novel extract, what do the three questions WHAT, HOW, and WHY ask about?", o: ["WHAT genre the book is, HOW many pages it has, and WHY it uses prose", "WHAT the characters want, HOW the plot ends, and WHY the reader likes it", "WHAT is happening, HOW the writer shows it, and WHY they chose it", "WHAT the author's life was like, HOW fast they wrote, and WHY they used verse"], a: 2, e: "WHAT covers content, HOW examines the writer's methods, and WHY explains the effect and purpose." },
        { q: "A student writes: 'Scrooge is mean because he just is.' Which revision best treats the novel as a constructed text?", o: ["Name the writer and explain how and why Dickens presents Scrooge as cold and mean", "Explain that Scrooge should have been friendlier to the people around him", "Summarise every event in the chapter without mentioning Dickens or his methods", "Rewrite the prose sentences in verse with iambs to make the scene sound more dramatic"], a: 0, e: "Because a novel is constructed, strong analysis names the writer ('Dickens presents...') and explains HOW and WHY rather than judging characters as real people." }
      ]
    },
    voice: {
      title: "Who's holding the camera?",
      words: [["Narrator vs author", "The author is the real writer; the narrator is the voice they create."], ["First person", "Uses 'I'; gives intimate access to one mind, yet is limited and possibly biased."], ["Third person limited", "Uses 'he' or 'she', staying close to one character's thoughts and knowledge."], ["Unreliable narrator", "A narrator we cannot fully trust: naïve, biased, deceptive, or remembering from long ago."], ["Dramatic irony", "When the reader understands danger or truth that the character or narrator misses."], ["Retrospective narrator", "An older narrator looking back on their younger self, creating a dual perspective."]],
      qs: [
        { q: "What is the key difference between third person limited and third person omniscient narration?", o: ["Third person limited uses 'I', whereas third person omniscient uses 'he' or 'she'", "Third person limited stays close to one character's mind, whereas omniscient sees every mind", "Third person limited is always unreliable, whereas omniscient is always a character inside the plot", "Third person limited uses past tense, whereas third person omniscient must use present tense"], a: 1, e: "Both use 'he' or 'she', but third person limited stays over one character's shoulder (like Bruno), while omniscient sees every mind and can comment openly." },
        { q: "In Great Expectations, Pip describes his younger self as 'the small bundle of shivers growing afraid of it all'. What narrative technique does this phrasing show?", o: ["Second person narration, because it points the camera straight at the reader", "Multiple narrators switching between Pip and another character in the same sentence", "Third person omniscient narration commenting on Pip from outside the story", "A retrospective narrator blending the child's terror with the older adult Pip's wry words"], a: 3, e: "A frightened child would not call himself a 'small bundle of shivers'; the wry phrasing shows adult Pip looking back, creating a dual perspective." }
      ]
    },
    steal: {
      title: "Building people out of words",
      words: [["Direct characterisation", "The writer or narrator tells us outright what a character is like."], ["Indirect characterisation (STEAL)", "Shows character for us to infer via Speech, Thoughts, Effect, Actions, and Looks."], ["Foil character", "A contrasting character who makes the protagonist's traits stand out even more sharply."], ["Dynamic vs static", "A dynamic character changes significantly across the story; a static character stays the same."], ["Character arc", "The shape of a character's change: starting point, catalyst (turning point), and end point."], ["Flat vs round", "One-note characters (flat) contrasted with complex characters capable of surprising us (round)."]],
      qs: [
        { q: "In the STEAL mnemonic for indirect characterisation, what do the five letters stand for?", o: ["Setting, Tension, Events, Atmosphere, Language", "Style, Tone, Empathy, Action, Logic", "Speech, Thoughts, Effect on others, Actions, Looks", "Simile, Theme, Exposition, Arc, Length"], a: 2, e: "STEAL stands for Speech, Thoughts, Effect on others, Actions, and Looks — the five channels writers use to show character indirectly." },
        { q: "In Jekyll and Hyde, Stevenson writes that 'the man trampled calmly over the child's body'. Which method is used, and what is the effect of 'calmly'?", o: ["Direct characterisation: it tells the reader outright that Hyde is polite and careful", "Indirect characterisation through Actions: the contrast between violence and zero emotion shows Hyde is inhuman", "A foil character: the child makes Hyde's cheerful personality stand out more sharply", "A character arc: it marks the catalyst that turns Hyde into a gentle, warm man"], a: 1, e: "Showing Hyde's brutal action ('trampled') paired with 'calmly' uses indirect characterisation (Actions in STEAL), contrasting violence with zero emotion to present him as inhuman." }
      ]
    },
    setting: {
      title: "Weather with an attitude",
      words: [["Setting", "Where and when a story takes place: physical place, time, and social world."], ["Atmosphere", "The mood or feeling a setting creates for the reader."], ["Pathetic fallacy", "Using weather or nature to reflect human emotions or mood."], ["Connotation", "Ideas or feelings suggested by a word, such as red suggesting anger and danger."], ["Personification", "Giving human traits to a place or object, like a 'blind forehead' of wall."], ["Setting as symbol", "When a place represents an abstract idea, like secrecy, judgement, or imprisonment."]],
      qs: [
        { q: "What is pathetic fallacy?", o: ["Using weather or nature to reflect or mirror human emotions and mood", "Comparing a character's personality to the wind using a phrase like 'bitterer than'", "Listing every object in a room to explain the historical time period", "Describing a building's wall as if it has a human forehead"], a: 0, e: "Pathetic fallacy uses weather or nature to mirror human feelings (like mournful rain for grief), whereas comparing Scrooge to wind is a comparison, not pathetic fallacy." },
        { q: "A student writes about Jane Eyre's red-room: 'The room is scary because it is red and has a white chair.' Which upgrade best analyses setting?", o: ["The room has deep red damask, a red carpet, crimson cloth, and a white chair.", "Charlotte Brontë must have been frightened of red bedrooms when she was ten years old.", "The red-room uses pathetic fallacy because the carpet is red and the bed is huge.", "Red connotes anger and danger, and the chair 'like a pale throne' makes the room sit in judgement on Jane."], a: 3, e: "Strong setting analysis moves beyond 'it is scary' by linking connotations and imagery to character, tension, or symbolism." }
      ]
    },
    plot: {
      title: "Every rocket climbs, falls, returns",
      words: [["Plot vs structure", "Plot is what happens; structure is how the writer arranges order, pacing, and shifts."], ["Freytag's pyramid", "Five plot stages: Exposition, Rising action, Climax, Falling action, and Resolution (dénouement)."], ["In medias res", "Starting a story right in the middle of the action."], ["Foreshadowing", "Planting hints or warnings about events that will happen later in the story."], ["Circular structure", "A structural shape that ends in the same place or situation where it began."], ["Cliffhanger", "Ending a chapter or instalment on unresolved suspense to make readers keep reading."]],
      qs: [
        { q: "Using the mnemonic 'Every Rocket Climbs, Falls, Returns', what are the five stages of Freytag's pyramid in the correct order?", o: ["Exposition, Climax, Rising action, Falling action, Resolution", "Exposition, Rising action, Climax, Falling action, Resolution", "Exposition, Rising action, Falling action, Resolution, Climax", "Exposition, Cliffhanger, Climax, Flashback, Resolution"], a: 1, e: "Freytag's pyramid runs Exposition, Rising action, Climax (highest tension), Falling action, and Resolution (dénouement) — the climax peaks before the very end." },
        { q: "In Chapter 1 of Great Expectations, Dickens follows a long, calm sentence across the churchyard with the sudden shout 'Hold your noise!' What structural effect does this shift create?", o: ["It abruptly interrupts the slow pacing with a short, violent imperative to shock both Pip and the reader", "It creates a circular structure by returning to the exact place where the novel ended", "It uses a flashback to jump back in time and explain how the convict escaped", "It lowers the tension to create a calm resolution and tie up loose ends"], a: 0, e: "Switching from a long reflective sentence to a short, violent imperative ('Hold your noise!') shifts the pacing and interrupts the stillness to create shock." }
      ]
    },
    themes: {
      title: "Across the whole novel",
      words: [["Theme vs subject", "A subject is one word ('loneliness'); a theme is the novel's idea about it."], ["Motif", "An image, object, or idea that recurs across a novel, like cold and fire."], ["Symbol", "Something concrete that stands for an abstract idea, like the locked garden."], ["Context & purpose", "Historical or social background woven in only when it sharpens the writer's purpose."], ["Then, Turn, The End", "Whole-novel essay plan: choose evidence from the beginning, turning point, and end."], ["PEEL paragraph", "Point, Evidence, Explain by zooming on language, and Link to the whole novel."]],
      qs: [
        { q: "What is the difference between a motif and a symbol in a novel?", o: ["A motif is a one-word topic, whereas a symbol is a full-sentence idea about life", "A motif appears only in Chapter 1, whereas a symbol appears only in the resolution", "A motif is historical context, whereas a symbol is the writer's message", "A motif recurs across the novel to build meaning, whereas a symbol is something concrete standing for an abstract idea"], a: 3, e: "A motif is an image, object, or idea that recurs across a novel (like cold and fire), while a symbol is something concrete standing for an abstract idea (like the locked garden)." },
        { q: "You are planning an essay on 'How does Burnett present loneliness across The Secret Garden?' Which plan best follows the rules for a whole-novel essay?", o: ["State the theme as 'loneliness' and analyse three quotations from Chapter 1 only", "Begin with a separate paragraph of historical background before mentioning any characters", "Phrase the theme as an idea — that being needed cures loneliness — and use evidence from the beginning, turning point, and end", "Retell the whole plot in order without naming Burnett or zooming in on specific words"], a: 2, e: "A theme should be expressed as an idea rather than a one-word subject, and a whole-novel essay needs Then, Turn, The End evidence from across the book." }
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
