/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["'Discuss'", "Essay task word asking you to weigh both sides of an issue."], ["'On the one hand' / 'On the other hand'", "Paired phrases used to present contrasting arguments for and against an issue."], ["Arguing fairly", "Weighing opposing views calmly without all-caps shouting, personal insults, or exclamation marks."]],
      qs: [
        { q: "In the timed essay prompt 'Mobile phones should be banned in schools. Discuss.', what does the task word 'Discuss' require?", o: ["Writing in all caps with exclamation marks to show strong passion", "Weighing arguments on both sides of the issue fairly and calmly", "Insulting anyone who holds the opposite viewpoint to prove your case", "Listing only reasons why mobile phones are useful on the journey home"], a: 1, e: "The task word 'Discuss' requires you to weigh arguments on both sides fairly rather than shouting a single one-sided opinion." },
        { q: "Mei wants to replace her shouted opening line with a balanced start on school phone bans. Which opening applies the lesson from One Hand and Other Hand?", o: ["\"BANNING PHONES IS RIDICULOUS AND ANYONE WHO SUPPORTS IT IS CLUELESS!\"", "\"Phones should never be banned because every pupil needs a pocket dictionary!\"", "\"On the one hand, phones can distract pupils; on the other hand, they help parents stay in touch.\"", "\"Phones distract pupils and cause lunchtime cyberbullying, so no other view matters.\""], a: 2, e: "Using 'On the one hand' and 'on the other hand' introduces opposing viewpoints calmly and fairly." }
      ]
    },
    spectrum: {
      title: "Think before you shout",
      words: [["Discursive writing", "Explores both sides fairly in a calm tone, holding your verdict until the conclusion."], ["Persuasive writing", "Pushes one view using emotive language and rhetorical questions to win readers over."], ["Argumentative writing", "Picks one side from paragraph one and defends it mainly with logic."], ["CID introduction", "Context, Issue naming both sides, Direction signposting weighing; keep your final verdict secret."], ["Fairness test", "A disagreeing reader finishes your essay thinking it was fair to their side."], ["Task command words", "Prompts like 'Discuss', 'Consider both sides', and 'To what extent' signalling discursive writing."]],
      qs: [
        { q: "What do the three letters in the CID introduction checklist stand for, and what must stay secret?", o: ["Context, Issue, and Direction — while keeping your final verdict secret until the conclusion", "Claim, Insult, and Debate — while keeping the opposing side secret until paragraph three", "Contrast, Idea, and Definition — while keeping your dictionary definition secret until the end", "Conclusion, Issue, and Data — while announcing your final verdict in the opening sentence"], a: 0, e: "CID stands for Context (why it matters now), Issue (naming both sides), and Direction (signposting the weighing), while keeping your final verdict secret." },
        { q: "Which opening sentence best fits a discursive essay on 'Should zoos still exist? Discuss.'?", o: ["\"Since the dawn of time, humans have kept animals, and in this essay I will talk about zoos.\"", "\"The dictionary defines a zoo as a park with animals, and I think zoos are cruel prisons.\"", "\"Zoos are barbaric cages — don't you think innocent creatures deserve freedom right now?!\"", "\"Some see modern zoos as vital arks for endangered species, while others view them as prisons with gift shops; both views merit weighing.\""], a: 3, e: "Contrasting 'arks' and 'prisons' while promising to weigh both views follows CID without revealing a verdict, using emotive rhetoric, or relying on tired clichés." }
      ]
    },
    structure: {
      title: "Block versus point-counterpoint",
      words: [["T-chart plan", "Quick For and Against plan starring three best points per side."], ["Block structure", "All arguments for, a turning-point sentence, then all arguments against; safe and clear."], ["Alternating structure", "Point and counterpoint clash inside each paragraph grouped by aspect, like cost or wellbeing."], ["Balance", "Treating both sides fairly, rather than giving each side an identical word count."], ["Supported side second", "Placing the side you agree with last so it leads naturally into your conclusion."], ["Timed-essay pacing", "Spend 5–8 minutes planning, 30 writing, and 5 checking markers and punctuation."]],
      qs: [
        { q: "According to Nib's top-band tip, which side of the argument should you place second (last) in your body paragraphs?", o: ["The weaker side, so the reader forgets it before reaching the conclusion", "Whichever side has fewer words, to keep both halves identical in length", "The side you finally agree with, so it leads naturally into your conclusion", "Always the 'against' side, regardless of your planned final judgement"], a: 2, e: "Putting the side you finally agree with second leaves it freshest in the reader's mind and leads smoothly into your conclusion." },
        { q: "In an essay on a four-day school week, paragraph one weighs rested pupils against tired younger children, and paragraph two weighs lower school heating bills against parents' childcare costs. Which structure is this?", o: ["Alternating structure, because each paragraph pits point against counterpoint on one shared aspect", "Block structure, because every argument for the four-day week comes before every argument against", "Persuasive structure, because it lists only one viewpoint throughout the body paragraphs", "Unbalanced structure, because it fails to count an identical number of words per side"], a: 0, e: "Pairing point and counterpoint within each paragraph by aspect (wellbeing, then cost) is the alternating (point-counterpoint) structure." }
      ]
    },
    tone: {
      title: "Keep your claims light",
      words: [["Formal register", "Serious, objective style with no slang, no contractions, and no loaded words like 'ridiculous'."], ["Impersonal constructions", "Objective phrases like 'It could be argued that…' and passive voice showing detachment."], ["Reporting verbs", "Precise verbs like 'suggest', 'insist', and 'concede' showing how strongly each side argues."], ["Hedging", "Cautious language (could, may, might, many) matching claim strength to your available proof."], ["Discourse markers", "Signposts showing logic: 'furthermore' (add), 'conversely' (opposite), 'nevertheless' (despite that), 'consequently' (result)."], ["Comma splice (with 'however')", "Wrongly joining two full sentences with only a comma; use '; however,' instead."]],
      qs: [
        { q: "Which discourse marker specifically signals 'despite what was just said'?", o: ["'Furthermore'", "'Consequently'", "'Conversely'", "'Nevertheless'"], a: 3, e: "'Nevertheless' means 'despite that', whereas 'furthermore' adds a point, 'conversely' introduces the opposite view, and 'consequently' shows a result." },
        { q: "Which sentence avoids a comma splice, maintains a formal register, and hedges its claim appropriately?", o: ["\"All kids are addicted to phones, however, they don't care about schoolwork.\"", "\"Many teenagers report that they may find phones distracting; however, the devices can aid research.\"", "\"It's ridiculous to claim loads of teenagers need phones, however, some might use them.\"", "\"Phones completely destroy concentration; consequently, it is proven that every single pupil fails.\""], a: 1, e: "This sentence uses hedging ('Many', 'may', 'can'), avoids slang, contractions, and loaded words, and punctuates 'however' with a semicolon before and a comma after." }
      ]
    },
    rebuttal: {
      title: "Steelman, don't straw-man",
      words: [["Evidence hierarchy", "Strongest to weakest: large studies, expert opinion, real-world examples, and a lone anecdote."], ["Hypothetical evidence", "Invented practice examples clearly labelled ('Imagine a survey…'), never pinned on real organisations."], ["Straw man", "Exaggerating or weakening the opposing argument so it becomes unfairly easy to knock over."], ["Steelmanning", "Presenting the opposing side's argument at its strongest and fairest before replying to it."], ["Concede-then-counter rebuttal", "Answering an opposing point with 'Admittedly… However… Therefore…' to show why it weighs less."], ["PEER paragraph", "Point, Evidence, Explain ('This suggests that…'), and Reply to the opposing view."]],
      qs: [
        { q: "What is the order of the four kinds of evidence from strongest to weakest, as taught by Mr Hargreaves?", o: ["Large studies, expert opinion, real-world examples, lone anecdote", "Lone anecdote, real-world examples, expert opinion, large studies", "Expert opinion, lone anecdote, large studies, real-world examples", "Real-world examples, large studies, lone anecdote, expert opinion"], a: 0, e: "Mr Hargreaves ranks evidence from strongest to weakest as large studies, expert opinion, real-world examples, and a lone anecdote." },
        { q: "Will writes: 'People who question homework hate all human knowledge.' Which revision replaces this straw man with steelmanning and a concede-then-counter rebuttal?", o: ["\"Opponents of homework are simply lazy and never want children to read a single book.\"", "\"According to a real Oxford study I just made up, 99% of pupils love homework every night.\"", "\"Admittedly, opponents fairly argue that homework can widen gaps for pupils without quiet study space; however, supervised school homework clubs can reduce this unfairness.\"", "\"My cousin forgot his homework once and said he felt fine, so homework is useless.\""], a: 2, e: "Presenting the strongest opposing point (quiet study space) and answering with 'Admittedly… however…' replaces the straw man with steelmanning and a reasoned rebuttal." }
      ]
    },
    verdict: {
      title: "Weigh it, judge it, finish it",
      words: [["WJF conclusion", "Weigh strongest points, Judge ('On balance…'), Finish with a closing thought; zero new arguments."], ["Fence-sitting", "Refusing to judge ('up to the reader to decide'), which fails a 'Discuss' task."], ["Qualified judgement", "A nuanced conditional verdict ('yes, provided that…') rather than an all-or-nothing answer."], ["'On balance'", "Concluding phrase signalling you have weighed both sides to reach a reasoned judgement."], ["Novel discursive essay", "Uses textual quotations, events, and genre (like moral fable) to judge questions on literature."]],
      qs: [
        { q: "In the WJF conclusion structure, what are the three steps and what must you avoid?", o: ["Write a brand-new argument, Justify one side only, and Finish by copying your introduction", "Weigh the strongest points, Judge with a reason ('On balance…'), and Finish with a final thought — avoiding new arguments", "Weigh every minor point, Judge by saying it is up to the reader, and Finish with a dictionary definition", "Weigh only the opposing view, Judge without evidence, and Finish with a rhetorical question"], a: 1, e: "WJF stands for Weigh, Judge (often starting 'On balance…'), and Finish with a closing thought, introducing zero new arguments and avoiding fence-sitting." },
        { q: "Which conclusion best applies WJF and a qualified judgement to 'Is Scrooge's change in A Christmas Carol believable?'?", o: ["\"There are good points on both sides about Scrooge's change, so it is completely up to the reader to decide.\"", "\"Scrooge changes overnight, which is impossible; also, I have not yet mentioned Bob Cratchit's wages, which is another huge issue.\"", "\"Scrooge's change is 100% realistic because people often reverse a lifetime of greed in a single night.\"", "\"Although reversing a lifetime of greed in one night strains realism, Dickens plants clues like the lonely Stave Two schoolboy and the 'solitary as an oyster' simile; on balance, within a moral fable, Scrooge's transformation feels earned.\""], a: 3, e: "It weighs both sides with accurate textual evidence, uses 'on balance' for a qualified judgement that considers the moral-fable genre, and adds no new arguments." }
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
