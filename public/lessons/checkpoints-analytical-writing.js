/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Dropped quotation", "A quotation placed alone between full stops instead of woven into grammar."], ["Retelling the plot", "Stating only what happens in a text without explaining how or why."], ["Level 1 response", "Plot retelling, dropped quotations and vague 'this shows' comments with no word analysis."], ["How and why", "Explaining how a writer's words create meaning and why, rather than what happens."]],
      qs: [
        { q: "According to Quotey and Mr Hargreaves, what makes Mei's quotation in her draft a 'dropped quotation'?", o: ["It quotes Romeo without stating which act and scene the line comes from.", "It is dumped on its own between full stops instead of being woven into her own grammar.", "It uses double quotation marks instead of single quotation marks around Romeo's speech.", "It quotes a metaphor from Romeo and Juliet rather than a simile."], a: 1, e: "A dropped quotation sits alone between full stops rather than being woven smoothly into your own grammatical sentence." },
        { q: "Mei writes: 'Romeo climbs the wall. \"But, soft! what light through yonder window breaks? It is the east, and Juliet is the sun.\" This shows he loves her.' Which change best moves this past Level 1 retelling towards 'how' and 'why'?", o: ["Copy even more lines of Romeo's speech to prove you remember the scene accurately.", "Add more plot summary describing how Romeo climbed the wall to reach the window.", "Weave 'the sun' into her own sentence and explain how the metaphor makes Juliet central to Romeo's world.", "Keep the seventeen-word quotation between full stops and underline 'This shows he loves her'."], a: 2, e: "Moving past Level 1 means weaving a short quotation into your grammar and explaining how and why the words create meaning, rather than retelling plot." }
      ]
    },
    levels: {
      title: "Analysis, not retelling — and your thesis",
      words: [["Analysis", "Untying a text's knot (Greek analusis) by explaining how methods create meaning and why."], ["Levels of response", "Mark bands rising from retelling (L1), meaning (L2) and methods (L3) to perception (L4)."], ["Thesis", "An arguable one-sentence claim in your introduction that your whole essay proves."], ["Announcing", "Starting weakly with 'In this essay I will...' instead of an arguable thesis."], ["Nuanced 'although' thesis", "Using 'although' to hold two contrasting ideas in tension without sitting on the fence."]],
      qs: [
        { q: "Using Caliban's line 'This island's mine' from The Tempest, what moves an answer from Level 2 up to Level 3?", o: ["Simply retelling that Caliban says the island belongs to him.", "Explaining that Caliban thinks Prospero stole the island without naming any methods.", "Announcing at the start: 'In this essay I am going to write about Caliban'.", "Analysing a specific method and its effect, such as the blunt possessive pronoun 'mine' sounding fierce and defiant."], a: 3, e: "Level 2 explains meaning with no methods, whereas Level 3 analyses a writer's method (the possessive pronoun 'mine') and its effect." },
        { q: "You are answering 'How does Shakespeare present Prospero in The Tempest?' Which opening sentence is a strong, arguable thesis?", o: ["Although Prospero seems wise, Shakespeare exposes his cruelty towards Caliban in order to make the audience question power.", "In this essay I am going to write about how Prospero treats Caliban in The Tempest.", "Prospero is a character in The Tempest who lives on the island with Caliban.", "Shakespeare uses metaphors, similes and alliteration when writing about Prospero."], a: 0, e: "The 'Although...' sentence makes an arguable, nuanced claim about how and why, whereas the others announce, state plot fact, or merely list techniques." }
      ]
    },
    embed: {
      title: "PEEL, PETAL and embedding short quotes",
      words: [["PEEL / PETAL", "Point, Evidence, Explain (or Technique, Analysis), Link — with Explain the longest part."], ["What, How, Why", "Explanation checklist: what idea is shown, how the method works, and why."], ["Snip it, slip it, unzip it", "Cut quotes to 1–8 words, weave them into grammar, then analyse closely."], ["Embedded quotation", "A short exact quote woven into your sentence so it reads smoothly aloud."], ["Quotation punctuation (/, …, [ ])", "Slash marks verse line breaks; ellipsis shows cuts; square brackets adjust words for grammar."], ["Antithesis", "Opposites set in balanced phrases, like Juliet's 'My only love... my only hate'."]],
      qs: [
        { q: "In a PEEL paragraph, which section should be the longest, and what should it unpack?", o: ["Evidence — it should copy three or four lines to prove you know the text.", "Explain — it should milk one short quotation for sentences of What, How and Why.", "Point — it should summarise the entire plot of the scene before quoting.", "Link — it should list all the techniques used anywhere in the play."], a: 1, e: "The golden rule of PEEL is that Explain is the longest part, unpacking What, How and Why from one short embedded quotation." },
        { q: "Caliban tells Prospero, 'You taught me language'. Which sentence embeds this accurately using the scene's quotation punctuation rules?", o: ["Caliban says that Prospero taught '[him] language', showing his bitter resentment.", "Caliban says that Prospero taught '/him/ language', showing his bitter resentment.", "Caliban says that Prospero taught '…him… language', showing his bitter resentment.", "Caliban says that Prospero taught 'him language', showing his bitter resentment."], a: 0, e: "Keep quotations exact and use square brackets to adjust a word for grammar; a slash marks a verse line break and an ellipsis marks omitted words." }
      ]
    },
    zoom: {
      title: "Word-level zoom and analytical verbs",
      words: [["Denotation vs connotation", "Denotation is the dictionary meaning; connotation is the feelings and associations a word carries."], ["Word-level zoom", "Picking one word to explore its word class, connotations, sounds and specific effect."], ["Semantic field", "A group of words linked by a topic, like Dickens's cold words for Scrooge."], ["Feature spotting", "Naming a technique like alliteration without explaining its effect; earns almost nothing."], ["Analytical verbs", "Precise upgrades for 'shows' — suggests, implies, conveys, evokes, emphasises, exposes, challenges, foreshadows."], ["Banned generic effects", "Empty phrases like 'makes the reader want to read on' or 'creates imagery'."]],
      qs: [
        { q: "In Shelley's 'Ozymandias', how do the denotation and connotations of the word 'sneer' differ?", o: ["Denotation is the emotional impact of 'sneer'; connotation is its literal dictionary definition.", "Denotation is the hard 'c' alliteration; connotation is the word class of 'sneer'.", "Denotation is its literal dictionary meaning (a curling lip); connotations are its associated feelings of contempt, mockery and cruelty.", "Denotation is the semantic field of cold; connotation is a synonym like 'smile'."], a: 2, e: "Denotation is the literal dictionary meaning (a curling lip), whereas connotations are the associated feelings and ideas a word carries (contempt, mockery and cruelty)." },
        { q: "A student writes: 'There is alliteration in \"cold command\", which shows imagery and makes the reader want to read on.' Which revision fixes feature spotting, weak verbs and banned phrases?", o: ["The hard 'c' alliteration in 'cold command' conveys a harsh, barked tone, suggesting the tyrant's merciless authority.", "Shelley uses alliteration and a semantic field in 'cold command', painting a picture in the reader's head.", "There is alliteration in 'cold command', which proves Ozymandias was a cruel ruler.", "The phrase 'cold command' shows imagery and makes Shelley's sonnet much more interesting for the reader."], a: 0, e: "It explains the specific sound effect using precise analytical verbs ('conveys', 'suggesting') rather than feature spotting, 'proves', or banned generic phrases." }
      ]
    },
    alt: {
      title: "Alternative readings and integrated context",
      words: [["Alternative interpretations", "Exploring more than one text-rooted reading, then judging which is stronger."], ["Tentative language", "Words weighing possibilities — perhaps, may, might, could, arguably — plus 'alternatively'."], ["Purpose, audience and context", "Why the writer chose it, how audiences react, and background that shapes meaning."], ["Bolted-on biography", "Unconnected author facts (like Shakespeare's 1564 birth) that explain zero words in the text."], ["Integrated context", "Weaving historical or audience beliefs directly into the analysis of a specific quotation."]],
      qs: [
        { q: "Why does Mr Hargreaves tell Mei to cross out 'William Shakespeare was born in 1564 in Stratford-upon-Avon and married Anne Hathaway'?", o: ["Because Shakespeare was not born in 1564.", "Because author biography should only appear in the introduction of an essay.", "Because historical context should never appear in the Link section of PEEL.", "Because it is bolted-on biography that could be pasted into any essay and explains zero words."], a: 3, e: "Bolted-on biography tells us nothing about the quotation; strong context is integrated directly into the analysis of specific words like 'star-cross'd'." },
        { q: "A student has already explained that Hamlet's 'unweeded garden' perhaps blames his mother's hasty marriage. Which follow-up best adds a top-band alternative interpretation?", o: ["Actually, there can only be one correct meaning in Hamlet, so the mother reading must be wrong.", "Alternatively, 'unweeded' may point to King Claudius, suggesting corruption is choking Denmark — a stronger reading because it links to the whole state.", "Perhaps 'unweeded' hints that Hamlet secretly wants to become a gardener instead of a prince.", "William Shakespeare married Anne Hathaway, so the garden definitely refers to Stratford-upon-Avon."], a: 1, e: "Top-band analysis introduces a second text-rooted reading using 'Alternatively' and tentative language ('may'), then judges which interpretation is stronger." }
      ]
    },
    compare: {
      title: "Comparing two texts and the PEEL showpiece",
      words: [["Essay architecture", "Introduction with thesis, logically ordered body paragraphs, and a deeper final conclusion."], ["Integrated comparison", "Comparing both texts' methods within each paragraph instead of writing A then B."], ["Comparative connectives", "Linking words for similarity (similarly, likewise, both) and difference (whereas, in contrast, while)."], ["Conclusion", "Answers the question with greater depth, evaluates purpose, and adds no new quotations."], ["Level 4 PEEL paragraph", "Embedded quote, word-level connotations, tentative nuance ('perhaps') and a link foreshadowing wider tragedy."]],
      qs: [
        { q: "How should you structure a comparison essay and its conclusion according to Nib and Mr Hargreaves?", o: ["Write all of Poem A then all of Poem B, and introduce your strongest new quotation in the conclusion.", "Compare only what happens in both poems, then repeat your introduction word-for-word at the end.", "Write integrated paragraphs comparing both texts' methods, and end with a deeper conclusion containing no new quotations.", "Avoid comparative connectives in body paragraphs and save all comparison for the conclusion."], a: 2, e: "Integrated paragraphs compare both texts' methods side by side, and a strong conclusion answers the question with greater depth and no new quotations." },
        { q: "Which sentence best uses comparative connectives to make an integrated comparison of methods in Shelley's 'Ozymandias' and William Blake's 'London'?", o: ["Shelley wrote 'Ozymandias' about a statue in the sand. William Blake wrote 'London' about a city.", "Similarly, Shelley's 'sneer of cold command' describes a broken statue in the desert.", "In contrast, both Shelley and Blake are identical because they both write poems about kings.", "Both poets attack tyranny, yet whereas Shelley's 'sneer of cold command' mocks one broken statue, Blake's metaphor 'mind-forg'd manacles' condemns mental chains across all London."], a: 3, e: "It integrates both texts in one comparative point, pairs similarity ('Both') with difference ('whereas'), and compares specific language methods rather than just content." }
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
