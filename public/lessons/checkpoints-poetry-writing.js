/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Identity poem", "An original poem exploring who you are: languages, culture, family stories and belonging."], ["Commentary", "Analytical prose explaining the poetic craft choices you made in your own poem."], ["Cliché", "A phrase or comparison worn out by overuse, like 'a heart of gold'."]],
      qs: [
        { q: "In Mr Hargreaves's Term 2 portfolio task, what must you write alongside your original identity poem?", o: ["A biography of a famous anthology poet", "A commentary explaining your poetic craft choices", "A list of ten rhyming synonyms from a thesaurus", "A greeting-card summary of the poem's moral"], a: 1, e: "Mr Hargreaves asks for an original identity poem plus a commentary explaining the craft choices behind it." },
        { q: "A student wants to avoid the clichés Cliché recommends in the cold open. Which draft line should they cut as a cliché?", o: ["'A yellow bus braked hard outside the school gates.'", "'He folded the paper crane twice along the crease.'", "'She had a heart of gold and cried tears like rain.'", "'My brother lined his muddy boots beside the door.'"], a: 2, e: "'A heart of gold' and 'tears like rain' are worn-out clichés that have lost their freshness and power." }
      ]
    },
    ideas: {
      title: "Start with things, not themes",
      words: [["Abstract noun", "Names an idea or feeling you cannot touch or sense, like 'culture' or 'belonging'."], ["Concrete noun", "Names something you can perceive with your senses, such as a jade bangle."], ["Ladder of abstraction", "Climbing down from a big abstract theme to a specific detail you could photograph."], ["Show, don't tell", "Give the reader the physical thing causing the feeling instead of naming the feeling."], ["Old Photos Make Sounds", "Idea-generating sources: Objects, Places, Memories and Sounds of home, then narrow your focus."], ["SEE it, OWN it, PIN it", "Three image tests: sensory (see), uniquely yours (own), and precise (pin, like 'frangipani')."]],
      qs: [
        { q: "In Nib's mnemonic 'Old Photos Make Sounds', what four sources help you generate concrete poem ideas?", o: ["Objects, Places, Memories, and Sounds of home", "Openings, Paragraphs, Metaphors, and Stanzas", "Opinions, Passions, Morals, and Stories", "Outlines, Plots, Moods, and Similes"], a: 0, e: "Old Photos Make Sounds stands for Objects, Places, Memories, and Sounds of home as concrete starting points." },
        { q: "A student drafted: 'I love my culture and its flowers and languages.' Applying 'show, don't tell' and 'SEE it, OWN it, PIN it', which revision is strongest?", o: ["'My heritage is a rich tapestry of cultures, warm as toast.'", "'I feel deep belonging and pride in my amazing family traditions.'", "'A special flower blooms outside while someone speaks a nice language.'", "'White frangipani drops onto the porch while Ah Ma hums in Hokkien.'"], a: 3, e: "Specific sensory details like 'frangipani' and 'Hokkien' show the moment precisely instead of telling abstract feelings or using clichés." }
      ]
    },
    forms: {
      title: "Pick your shape on purpose",
      words: [["Form vs structure", "Form is a poem's shape and rules; structure is how ideas develop inside it."], ["Free verse", "No regular metre or rhyme scheme; purposeful line breaks carry the poem's shape."], ["Anaphora", "Repeating words at the start of successive lines, like 'I am from'."], ["Sonnet", "Fourteen iambic pentameter lines: three quatrains and couplet, or octave, volta and sestet."], ["Haiku", "One present moment in 5-7-5 syllables, using a season word (kigo) and cut (kireji)."], ["Pantoum", "From Malay pantun: lines 2 and 4 become lines 1 and 3 next."]],
      qs: [
        { q: "Beyond the 5-7-5 syllable count, what two traditional features does Mr Hargreaves say a real haiku includes?", o: ["A season word (kigo) and a cutting word (kireji)", "An octave of eight lines and a volta on line nine", "A repeated refrain (radif) and the poet's name (takhallus)", "A regular rhyme scheme and a moral explanation"], a: 0, e: "A traditional haiku captures one present moment using a season word (kigo) and a cutting word (kireji), without explaining." },
        { q: "Stanza 1 of a pantoum has lines A, B, C, D. Following 'two and four go forth', which lines must become lines 1 and 3 of stanza 2?", o: ["Lines A and C", "Lines B and D", "Lines C and D", "Lines A and D"], a: 1, e: "In a pantoum, lines 2 and 4 (B and D) of each quatrain become lines 1 and 3 of the next stanza." }
      ]
    },
    lines: {
      title: "Line breaks and rhyme crimes",
      words: [["End-stopped line", "A line ending with punctuation, feeling firm, complete, and controlled."], ["Enjambment", "When a sentence runs over a line break without punctuation, creating momentum or surprise."], ["Caesura", "A pause mid-line, usually marked by punctuation, creating stillness or hesitation."], ["Forced rhyme", "Rhyme driving the poem via twisted word order, filler words, or unnatural choices."], ["Sibilance", "Repeated 's', 'sh' or soft 'c' sounds, like Keats's 'Season of mists'."], ["Half-rhyme", "Ending sounds that nearly match, like 'kept' and 'slipped', avoiding sing-song rhyme."]],
      qs: [
        { q: "What is a caesura, as shown after 'Unwontedly.' in Edward Thomas's 'Adlestrop'?", o: ["A sentence running across a line break with no punctuation", "A pair of words whose ending sounds nearly match", "A pause in the middle of a line, usually marked by punctuation", "A group of lines separated by blank space"], a: 2, e: "A caesura is a mid-line pause (usually punctuated), creating stillness after 'Unwontedly.' in 'Adlestrop'." },
        { q: "Which student couplet shows forced rhyme, using twisted word order and filler purely to make a rhyme?", o: ["'We walked down the pier at dusk; / cold salt clung to our sleeves.'", "'She turned the brass key she had kept / until the rusty latch slipped.'", "'The silver kettle clicked off / and the kitchen went quiet.'", "'Home to my flat I did go, / where all my slippers sat in a row.'"], a: 3, e: "Twisted word order ('I did go') and dull filler ('in a row') show forced rhyme driving the poem instead of meaning." }
      ]
    },
    drafts: {
      title: "Kill the thesaurus",
      words: [["Redrafting", "Re-seeing a draft to cut filler, sharpen concrete words, and make deliberate improvements."], ["Redrafting loop", "Six revision stages: Generate, Shape, Cut, Sharpen, Listen aloud, and Rest before re-reading."], ["Purposeful title", "Names the form, echoes a key phrase, or adds context instead of 'Untitled'."], ["Moral summary", "A weak ending explaining the poem's lesson in abstract words instead of trusting readers."], ["Resonant image", "A concrete final picture that lingers and holds the feeling without preaching."], ["Keeping drafts", "Saving earlier versions so your commentary can quote before-and-after evidence of your craft."]],
      qs: [
        { q: "What is the correct order of Nib's six-step redrafting loop?", o: ["Generate, Shape, Cut, Sharpen, Listen, Rest", "Plan, Rhyme, Thesaurus, Decorate, Title, Submit", "Cut, Generate, Rest, Listen, Sharpen, Shape", "Inspire, Draft, Polish, Summarise, Moralise, Finish"], a: 0, e: "Nib's redrafting loop runs Generate, Shape, Cut, Sharpen, Listen, Rest — cutting and sharpening before listening aloud and resting." },
        { q: "A student finishes an identity poem about cooking with their grandfather. Which final line best follows Mr Hargreaves's rule to end on a resonant image rather than a moral summary?", o: ["'And that is why everyone should value their family heritage.'", "'He hands me the wooden spoon; my grip finally matches his.'", "'Therefore, I felt true belonging and proud cultural identity.'", "'This proves that grandfathers teach us important lessons in life.'"], a: 1, e: "Handing over the spoon shows heritage being passed on through a concrete image instead of preaching a moral summary." }
      ]
    },
    commentary: {
      title: "Be your own critic",
      words: [["I Invent Fresh Tunes, Rewrite, Evaluate", "Six commentary parts: Intentions, Influences, Form, Techniques, Rewrite (redrafting), and Evaluate."], ["First-person analysis", "Writing 'I chose' or 'I intended' to analyse craft choices, not summarise the poem."], ["Line-break slash (/)", "Placed inside self-quotations to show where one line of your poem breaks."], ["Tentative phrasing", "Cautious reader claims like 'I hoped this might suggest', never 'the reader will definitely'."], ["PEEL paragraph", "Point, self-quoted Evidence, Explain the exact effect, and Link back to your intention."], ["Honest evaluation", "Naming a strength plus a specific weakness and concrete fix for a future draft."]],
      qs: [
        { q: "What do the six parts of Mr Hargreaves's commentary mnemonic 'I Invent Fresh Tunes, Rewrite, Evaluate' stand for?", o: ["Imagery, Irony, Flow, Tone, Rhyme, Ending", "Introduction, Ideas, Feelings, Title, Rhythm, Effect", "Inspiration, Index, Footnotes, Theme, Reading, Editing", "Intentions, Influences, Form, Techniques, Rewrite, Evaluate"], a: 3, e: "'I Invent Fresh Tunes, Rewrite, Evaluate' stands for Intentions, Influences, Form, Techniques, Rewrite (redrafting), and Evaluate." },
        { q: "Which commentary sentence best follows all the rules taught in this scene (first person, slash for line breaks, precise effect, and tentative phrasing)?", o: ["The poem is about my suitcase and I used enjambment to make it flow really nicely.", "I wrote 'a suitcase that is never quite unpacked' and this will definitely make every reader cry.", "In 'a suitcase that is never / quite unpacked', I hoped the enjambment might suggest the speaker never feels fully settled.", "The poet uses a suitcase metaphor to prove that moving house is hard, and everything in the poem is perfect."], a: 2, e: "It uses first person, a slash for the line break, tentative phrasing ('I hoped... might suggest'), and explains the enjambment's exact effect." }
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
