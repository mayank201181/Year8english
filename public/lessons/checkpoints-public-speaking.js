/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Rhetoric", "The ancient art of using language to persuade, inform, or inspire people."], ["Aristotle's Triad", "Three persuasive appeals developed by Aristotle in ancient Greece, 4th century BC."]],
      qs: [
        { q: "What is rhetoric?", o: ["Reading a six-page essay aloud word for word in a competition", "The ancient art of using language to persuade, inform, or inspire people", "A dramatic soliloquy delivered alone on stage by one character", "A fixed rule for stating your name and topic at the start of a speech"], a: 1, e: "Rhetoric is the ancient art of persuasion, studied since Aristotle developed his Triad in 4th-century BC Greece." },
        { q: "A Year 8 student begins a competition speech with 'Hello, my name is Sam, and today I am going to talk to you about school uniforms' while hiding behind six pages of A4 paper. Why is this a weak rhetorical start?", o: ["It uses Aristotle's Triad before naming the speaker's topic", "Persuasive speakers should never tell listeners what their speech is about", "It wastes the vital opening seconds and hides behind a full script instead of engaging listeners", "Competition speeches need to be longer than six pages to win over judges"], a: 2, e: "Announcing 'today I am going to talk about...' and hiding behind A4 paper loses the judges' attention in seconds." }
      ]
    },
    triad: {
      title: "Writing for the ear & Aristotle's triad",
      words: [["Writing for the ear", "Listeners hear sentences once, so mix short sentences, repetition, 'you', and 'we'."], ["GAP", "Genre, Audience, and Purpose: three things to pin down before writing a speech."], ["Ethos", "Persuasion through speaker character and credibility: why the audience should trust you."], ["Pathos", "Persuasion through audience emotions like pity, pride, or hope using emotive language."], ["Logos", "Persuasion through logic and evidence: facts, statistics, clear examples, and cause and effect."], ["Kairos", "Choosing the right words for the right moment, audience, and occasion."]],
      qs: [
        { q: "In Aristotle's rhetorical framework, what does kairos mean?", o: ["Choosing the right words for the right moment, audience, and occasion", "Appealing to the audience's emotions such as pity, pride, or outrage", "Using facts, statistics, and step-by-step cause and effect", "Establishing Genre, Audience, and Purpose before drafting"], a: 0, e: "Kairos means choosing the right words for the right moment and occasion, holding ethos, pathos, and logos together." },
        { q: "A student speaker says: 'As captain of the eco-committee for two years, I have listened fairly to both students and staff before making this proposal.' Which appeal is she primarily building?", o: ["Pathos, by using vivid emotive language to stir outrage", "Logos, by presenting statistical evidence and cause and effect", "Kairos, by making a joke suited to a formal assembly", "Ethos, by establishing credibility through experience and fairness"], a: 3, e: "Ethos persuades through the speaker's character and credibility, built through experience, fairness, and honesty." }
      ]
    },
    structure: {
      title: "Structuring a speech that holds a room",
      words: [["Hook", "Opening lines grabbing attention with a rhetorical question, statistic, bold claim, or anecdote."], ["Signposting", "Telling listeners where your speech is going, using a roadmap and discourse markers."], ["Rule of three (tricolon)", "Three words, phrases, or points in a row that feel complete and balanced."], ["Counter-argument & rebuttal", "Raising the audience's objection and answering it fairly to strengthen your case."], ["Call to action", "A specific closing instruction telling listeners what to do next, often using imperatives."], ["Cyclical structure", "Echoing your opening hook in the close so the speech feels complete."]],
      qs: [
        { q: "In the speech structure mnemonic 'Happy Speakers Thrill Crowds', what are the four stages in order?", o: ["Hook, Summary, Transition, Conclusion", "Hook, Signpost, Three points, Close", "Headline, Statistics, Tricolon, Counter-argument", "Hook, Story, Triad, Call to action"], a: 1, e: "'Happy Speakers Thrill Crowds' stands for Hook, Signpost, Three points, and Close." },
        { q: "A speech opens with 'Picture your break time without a warm curry puff' and closes with 'Sign the petition today, vote tomorrow, and keep that warm curry puff on your Tuesday tray.' Which two closing techniques are used?", o: ["A call to action using imperatives, and a cyclical structure echoing the opening hook", "A counter-argument raising an objection, and signposting with discourse markers", "A startling statistic, and a short personal anecdote introducing the speaker", "A rhetorical question opening, and a rebuttal answering an opposing claim"], a: 0, e: "'Sign' and 'vote' are imperatives giving a call to action, while echoing the curry puff hook creates a cyclical structure." }
      ]
    },
    devices: {
      title: "DAFOREST, Lincoln & power devices",
      words: [["DAFOREST", "Direct address, Anecdote, Facts, Opinions, Rhetorical questions, Emotive language, Statistics, Triplets."], ["Anaphora", "Repeating a word or phrase at the start of successive clauses."], ["Epistrophe", "Repeating a word or phrase at the end of successive clauses."], ["Antithesis", "Placing opposites side by side in a balanced structure for contrast."], ["Hypophora", "Asking a question and immediately answering it yourself."], ["Hyperbole", "Deliberate exaggeration used for persuasive or dramatic effect."]],
      qs: [
        { q: "What is the difference between anaphora and epistrophe?", o: ["Anaphora balances opposites side by side; epistrophe exaggerates for effect", "Anaphora repeats words at the end of clauses; epistrophe repeats words at the start", "Anaphora repeats words at the start of clauses; epistrophe repeats words at the end", "Anaphora asks a question for effect; epistrophe answers its own question immediately"], a: 2, e: "Anaphora repeats words at the start of clauses (like 'I have a dream'), while epistrophe repeats them at the end (like '...of the people, by the people, for the people')." },
        { q: "Following the rule 'Device + Quotation + Effect on the listener', which sentence best analyses Abraham Lincoln's line 'The world will little note, nor long remember what we say here, but it can never forget what they did here'?", o: ["Lincoln uses antithesis in the Gettysburg Address, which makes his speech effective.", "Lincoln uses anaphora in 'what we say here' to exaggerate how long the war lasted.", "Lincoln's hypophora asks and answers why the main speaker talked for two hours.", "Lincoln's antithesis contrasts 'what we say' with 'what they did', humbling the living and honouring the soldiers' deeds."], a: 3, e: "Effective analysis names the device (antithesis), embeds quotations ('what we say' / 'what they did'), and explains the effect on listeners." }
      ]
    },
    antony: {
      title: "Mark Antony & rallying the troops",
      words: [["Blank verse", "Unrhymed iambic pentameter used by Mark Antony, contrasting with Brutus's logical prose."], ["Verbal irony", "Saying one thing while meaning the opposite, turning Antony's repeated 'honourable' into sarcasm."], ["Imperatives", "Urgent command verbs like Henry V's 'Stiffen the sinews' driving soldiers to act."], ["Concession", "Admitting a prejudice before overturning it, like Elizabeth I's 'weak and feeble woman'."], ["PEEL", "Point, Evidence, Explain, Link: paragraph structure for analysing how a speaker persuades."]],
      qs: [
        { q: "In Julius Caesar (Act 3 Scene 2), how does Mark Antony turn the crowd against Brutus without breaking his promise not to blame the conspirators?", o: ["By speaking in calm, logical prose and then leaving the forum immediately", "By repeating 'For Brutus is an honourable man' beside contradicting evidence to create verbal irony", "By using animal imagery and urgent imperatives such as 'Stiffen the sinews'", "By making a concession about having a weak body before promising to fight beside them"], a: 1, e: "Setting repeated praise ('honourable') beside proof of Caesar's care turns Antony's words into verbal irony and sarcasm without open accusation." },
        { q: "Inspired by Elizabeth I at Tilbury (1588), a Year 8 student wants to use a concession and antithesis to win over listeners who think she is too young to lead the eco-club. Which line best does this?", o: ["I may only be twelve years old, but I have the energy and determination of a seasoned leader.", "Join the club today, pick up a litter-picker, and guard our playground like fierce tigers!", "Of course, our critics are honourable people who surely never meant to ignore recycling.", "I come to recycle plastic bottles, not to praise them."], a: 0, e: "It admits a perceived weakness ('only twelve') as a concession, then overturns it with antithesis, echoing Elizabeth I's 'weak and feeble woman' versus 'heart and stomach of a king'." }
      ]
    },
    delivery: {
      title: "Voice, body & competition nerves",
      words: [["The four Ps", "Vocal delivery tools: Pace, Pause, Projection, and Pitch (varied intonation, not monotone)."], ["Uptalk", "A rising pitch at the end of statements, making claims sound like questions."], ["Stress", "Emphasising different words in a sentence to change its spoken meaning."], ["Keyword cue cards", "Small prompt cards supporting eye contact, open gestures, and grounded posture, not scripts."], ["Illusion of transparency", "Thinking your nerves look obvious when you actually appear calmer than you feel."], ["Competition timing", "Speaking at 130 to 150 words per minute; cut lines instead of rushing."]],
      qs: [
        { q: "What are the 'four Ps' of vocal delivery?", o: ["Posture, Pitch, Persuasion, and Preparation", "Pathos, Pause, Pronunciation, and Power", "Pace, Poise, Planning, and Projection", "Pace, Pause, Projection, and Pitch"], a: 3, e: "The four Ps of vocal delivery are Pace, Pause, Projection, and Pitch (varying intonation without monotone or uptalk)." },
        { q: "In rehearsal, a student's three-minute competition speech runs forty seconds over time, and she worries judges will notice her shaking hands. What is the best advice?", o: ["Speak much faster to keep every sentence, and read directly from a full A4 script", "Delete every pause around key lines and deliver the speech in a flat monotone", "Cut lines instead of rushing, use keyword cue cards, and remember the illusion of transparency", "Use rising uptalk at the end of every claim so she sounds calm and polite"], a: 2, e: "If over time, cut lines rather than rushing; use keyword cue cards for eye contact, and remember the illusion of transparency means you look calmer than you feel." }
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
