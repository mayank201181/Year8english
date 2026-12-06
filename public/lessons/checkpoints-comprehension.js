/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Unseen comprehension", "Reading an unfamiliar extract closely under exam pressure."], ["Line reference", "The named lines to use; answers taken from outside them score zero."], ["In your own words", "Explaining ideas without copying the text word for word."]],
      qs: [
        { q: "What score does evidence taken from outside a question's named line reference earn?", o: ["Half marks if the quotation is strong", "Zero marks, even if the quotation is good", "One bonus mark for reading the whole passage", "Full marks as long as it is in your own words"], a: 1, e: "Evidence from outside the named line reference scores zero, no matter how strong the quotation looks." },
        { q: "A question asks: 'From lines 10 to 18, explain in your own words why the river changed.' Which student follows every instruction?", o: ["Using ideas from lines 10 to 18 and rewording them without copying the extract", "Copying a strong quotation word for word from line 14", "Rewriting an impressive detail from line 32 without copying any words", "Reading only the first four words of the question and copying paragraph 6"], a: 0, e: "You must stay strictly inside lines 10 to 18 and explain the ideas without copying the extract word for word." }
      ]
    },
    decode: {
      title: "Decode the question and beat the clock",
      words: [["Command word", "The instruction word in a question telling you which skill to use."], ["Seven question types", "Retrieval, Inference, Vocabulary, Language, Structure, Summary and Evaluation."], ["Skimming", "Reading title, opening, ending and first lines quickly to get the gist."], ["Scanning", "Sweeping your eyes in saccades to spot a specific date, name or number."], ["Close reading", "Reading the named lines slowly, pencil in hand, for detailed analysis."], ["A mark a minute", "After reading time, budget about one minute per mark across the paper."]],
      qs: [
        { q: "What is the difference between skimming and scanning an unseen passage?", o: ["Skimming looks for language techniques; scanning looks for structural shifts", "Skimming checks every word slowly; scanning skips the opening and ending", "Skimming gets the general gist quickly; scanning hunts for a specific target detail", "Skimming is for non-fiction extracts; scanning is only for fiction stories"], a: 2, e: "Skimming reads the title, opening, ending and first lines for the gist, whereas scanning sweeps the text to spot a specific name, date or number." },
        { q: "In a 60-minute exam worth 50 marks (with 10 minutes for reading), how should you tackle a 6-mark language analysis question?", o: ["Spend about 15 minutes listing six brief facts from across the whole extract", "Close-read the named lines and write about three developed points in roughly 6 minutes", "Skim only the title and final line for 2 minutes to save time", "Spend 20 minutes polishing six one-word quotations before moving on"], a: 1, e: "Marks map to points and time: close-read the named lines and write about three developed points in roughly six minutes." }
      ]
    },
    clues: {
      title: "On the lines and between them",
      words: [["Retrieval (explicit)", "Finding information written plainly on the lines while avoiding nearby trap details."], ["Paraphrase", "Rewriting the whole idea in fresh vocabulary without reusing the writer's key words."], ["Inference (implicit)", "Deducing what is suggested between the lines from clues, using Point, Evidence, Explain."], ["Understatement", "Deliberately presenting something serious in casual words so readers infer what is unsaid."], ["Denotation", "A word's literal dictionary meaning, often clarified by surrounding context clues."], ["Connotation", "The feelings and associations a word carries beyond its dictionary meaning."]],
      qs: [
        { q: "In Jack London's phrase 'an intangible pall over the face of things, a subtle gloom', what is the connotation of 'pall'?", o: ["A bright reflection cast by snow in winter", "A heavy rainstorm arriving over a crowded city", "A subtle mist that can be seen clearly but not touched", "Death and mourning, because a pall is a cloth draped over a coffin"], a: 3, e: "'Pall' denotes a dark covering, while its connotation of a coffin cloth hints at death and mourning." },
        { q: "An article calls the old Singapore River 'an open sewer'. If a question asks you to explain this in your own words, which answer is a valid paraphrase?", o: ["It was an uncovered sewer running through the city", "It was so polluted with waste that almost nothing could live in it", "The writer calls it 'an open sewer' to create a vivid image", "The river was an open waterway filled with sewer waste"], a: 1, e: "A valid paraphrase rewords the whole idea in fresh vocabulary without reusing key words like 'open' or 'sewer'." }
      ]
    },
    language: {
      title: "What, How, Why: analysing language",
      words: [["What, How, Why", "Analysis method: What (embedded quote), How (technique or word class), Why (precise effect)."], ["Feature-spotting", "Naming a technique without explaining its precise effect, which earns very few marks."], ["Zoom in", "Focusing closely on a single powerful word, like 'nipped', to explore its connotations."], ["Zoom out", "Tracking wider language patterns across a paragraph, such as piled-up present participles."], ["Extended metaphor", "A metaphor sustained across several lines or a whole paragraph, like Scrooge's cold."], ["Alternative interpretation", "Offering a second valid reading of an image, like the oyster's hidden pearl."]],
      qs: [
        { q: "In the 'What, How, Why' method for language analysis, where do most of your marks come from?", o: ["The 'Why' — explaining the precise effect of the words on the reader", "The 'How' — listing as many literary techniques as possible", "The 'What' — copying out the longest quotation you can find", "Adding the phrase 'makes the reader want to read on' at the end"], a: 0, e: "Marks live in the 'Why' (precise effect); merely naming techniques is feature-spotting, and generic phrases like 'want to read on' earn nothing." },
        { q: "Which response best analyses Dickens's simile 'solitary as an oyster' using What, How, Why?", o: ["Dickens uses a simile, 'solitary as an oyster', to create a vivid image and make the reader want to read on.", "The simile 'solitary as an oyster' is an extended metaphor showing that Scrooge lives near the sea.", "Dickens compares Scrooge to an oyster, which is a simile and also shows good punctuation in paragraph one.", "The simile 'solitary as an oyster' shows Scrooge clamped shut against human warmth, yet hints a precious pearl may still hide within him."], a: 3, e: "It embeds the short quote (What), names the simile (How), explains Scrooge's closed-off isolation (Why) and adds the alternative pearl interpretation." }
      ]
    },
    structure: {
      title: "Structure: follow the writer's camera",
      words: [["Structure", "The text's architecture: order, shifts in focus, pace, paragraphing, openings and endings."], ["Shift in focus", "Moving the writer's camera between subjects, such as from wide shot to close-up."], ["Foreshadowing", "Early hints of what will happen later, such as 'not until today'."], ["Pace", "Speed of a passage; short minor sentences and isolated lines accelerate it."], ["Cliffhanger", "An abrupt, unresolved ending like 'It was not Wei Jie.' creating suspense."], ["Cyclical structure", "When the ending echoes the opening, like the stubborn key in Number 47."]],
      qs: [
        { q: "What is a cyclical structure?", o: ["A text whose ending echoes its opening, such as the stubborn key in 'Number 47'", "A passage that repeats the same metaphor in every single sentence", "A story told entirely in short minor sentences to speed up the pace", "An opening line that bluntly announces a character's death to shock the reader"], a: 0, e: "A cyclical structure brings the ending back to echo the opening, like the stubborn key in 'Number 47'." },
        { q: "A question asks: 'How has the writer structured Monsoon to interest the reader?' Which point would earn marks for structure rather than language?", o: ["The writer uses the metaphor 'silver curtain' to create a dramatic image of the rain.", "The text uses paragraphs and full stops throughout so that the story is easy to follow.", "The focus zooms from the wide sky to one raindrop, then speeds up with the one-line paragraph 'Then another. Then a thousand.'", "The verb 'holding' personifies the sky to make the Toa Payoh weather feel tense."], a: 2, e: "Tracking the camera zoom from wide shot to close-up and explaining how a one-line paragraph speeds up pace analyses structure, not language." }
      ]
    },
    judge: {
      title: "Non-fiction, summary and evaluation",
      words: [["Form, audience, purpose, viewpoint", "Four key non-fiction features: text type, intended readers, goal and writer's attitude."], ["Fact", "A statement, like a date or event, that can be checked and proved."], ["Opinion", "A judgement someone could challenge, even if most people agree with it."], ["Summary", "Condensing relevant points in your own words, with no quotes or analysis."], ["Evaluation", "Judging how far you agree by weighing evidence on both sides."], ["Counter-view", "Weighing the opposing view fairly before turning back to your main verdict."]],
      qs: [
        { q: "Which rule applies to a comprehension summary question?", o: ["Include at least three short embedded quotations and name their language techniques", "Weigh up both sides of the writer's argument before giving a final verdict", "Copy the writer's best sentences in order and add your own personal opinion", "Select relevant points and condense them in your own words, with no quotes or language analysis"], a: 3, e: "A summary selects and condenses relevant points in your own words (one point per mark), with no quotations or language analysis." },
        { q: "Captain Scott writes of the South Pole: 'this is an awful place.' Using 'Check it or Challenge it', is this a fact or an opinion?", o: ["A fact, because almost everyone agrees the South Pole is freezing and dangerous", "A fact, because it appears inside a real historical journal from 1912", "An opinion, because 'awful' is a judgement someone could challenge even if most people agree", "Neither, because non-fiction journals contain only neutral survival facts"], a: 2, e: "Widespread agreement does not turn a judgement into a fact; 'awful' is an evaluative word, so it is an opinion." }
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
