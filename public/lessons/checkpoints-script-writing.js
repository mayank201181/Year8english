/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Playscript", "Written text of a play, film or broadcast built for performance, not narration."], ["Stage direction", "Unspoken instruction in a script that actors perform rather than say aloud."], ["Cue script", "Script in Shakespeare's theatre giving actors only their own lines and cue words."]],
      qs: [
        { q: "In a playscript, what is a stage direction?", o: ["An unspoken written instruction that actors perform rather than read aloud.", "A spoken line read aloud by a narrator to explain a character's thoughts.", "A short cue word telling the audience when a scene is about to end.", "A summary paragraph explaining why the writer chose a particular character."], a: 0, e: "Stage directions are unspoken instructions in a playscript that actors do rather than say aloud." },
        { q: "A pupil drafts this direction for a playscript: (Mia sits down, thinking about last summer.) Which revision makes it stageable?", o: ["Have the actor read the stage direction aloud before speaking her dialogue.", "Keep it unchanged, because audiences can directly see a character's silent thoughts.", "Replace the private thought with a visible action the actor can perform, like staring at a calendar.", "Hide the thought inside a cue script so only Mia's actor reads it."], a: 2, e: "Actors cannot perform invisible private thoughts on stage, so replace them with a visible action or cut them." }
      ]
    },
    layout: {
      title: "Page layout & stage directions",
      words: [["SCRIPT layout", "Scene heading, CAPITALS, no speech marks, and present-tense directions in italics or brackets."], ["Dramatis personae", "Latin for 'the persons of the drama': a script's optional character list."], ["Exeunt", "Latin for 'they go out': stage direction used when several characters leave together."], ["Parenthetical", "Brief bracketed delivery direction like '(whispering)', used sparingly when tone is not obvious."], ["Embedded stage direction", "Stage direction built into dialogue, such as Juliet's 'it is not yet near day'."], ["See it? Hear it? Or cut it.", "Golden rule for stage directions: cut invisible narration and show visible action instead."]],
      qs: [
        { q: "What is an embedded stage direction, such as Juliet's 'Wilt thou be gone? it is not yet near day'?", o: ["A short bracketed direction like '(whispering)' placed before every spoken line.", "A stage direction built directly into the dialogue to signal time, setting or action.", "A Latin instruction showing that several characters are leaving the stage together.", "A scene heading at the top of the page listing the place, time and character list."], a: 1, e: "An embedded stage direction builds cues such as time or movement inside the speech itself, as Juliet signals dawn." },
        { q: "Which line correctly follows SCRIPT layout conventions and the 'See it? Hear it? Or cut it' rule?", o: ["Mia: \"It wasn't me,\" she shouted, hiding the broken china.", "MIA: (feeling guilty about the broken china) It wasn't me.", "MIA: (hid the broken china) \"It wasn't me.\"", "MIA: (hiding the broken china) It wasn't me."], a: 3, e: "Correct script layout uses CAPITALS with a colon, no speech marks, and a brief present-tense direction showing visible action." }
      ]
    },
    voices: {
      title: "Distinct voices & speech forms",
      words: [["Idiolect", "An individual character's distinct voice, built through vocabulary, sentence length, habits and silences."], ["Exposition dump", "Unnatural dialogue where characters tell each other known facts just to inform the audience."], ["Monologue", "A long, uninterrupted speech by one character, often addressed to others listening on stage."], ["Soliloquy", "Speech by a character alone on stage, revealing honest private thoughts to the audience."], ["Aside", "Brief remark to the audience that other characters on stage do not hear."], ["Stichomythia", "Rapid alternating single-line exchanges that speed pace and feel like fencing with words."]],
      qs: [
        { q: "What is the key difference between a soliloquy and a monologue?", o: ["A soliloquy is spoken alone on stage to reveal private truth, whereas a monologue is a long speech with others listening.", "A soliloquy is a brief remark unheard by others on stage, whereas a monologue uses alternating single lines.", "A soliloquy is any speech longer than five lines, whereas a monologue is always one interrupted sentence.", "A soliloquy explains background facts to another character, whereas a monologue has no audience."], a: 0, e: "A soliloquy is spoken alone on stage to reveal honest private thoughts, while a monologue is a long speech when others are listening." },
        { q: "A pupil writes: 'MARA: As you know, Mum, Dad took the ferry to France last Tuesday after losing his job.' Which mistake is this, and how should it be fixed?", o: ["It is an aside; add brackets so the mother cannot hear Mara speaking.", "It is stichomythia; split the line into four rapid alternating half-lines.", "It is an exposition dump; let the facts slip out naturally through conflict instead.", "It is an idiolect; make Mara and her mother use identical formal vocabulary."], a: 2, e: "Having characters tell each other known facts just to inform the audience is an exposition dump; reveal information through conflict." }
      ]
    },
    subtext: {
      title: "Conflict, subtext & shaping pace",
      words: [["Conflict", "Engine of drama: a character's want meeting an external or internal obstacle."], ["Subtext", "Hidden meaning beneath the spoken words: what a character really thinks or feels."], ["Dramatic irony", "When the audience knows something crucial that a character on stage does not."], ["Cliffhanger", "Scene ending on unresolved tension or a chilling line that hooks the audience."], ["Pace", "Scene speed, quickened by short lines or slowed by a pause or beat."], ["Juxtaposition", "Placing contrasting moods side by side, such as light chatter right before tragedy."]],
      qs: [
        { q: "In Act 3 Scene 5 of Romeo and Juliet, Juliet answers the Nurse's 'else beshrew them both' with 'Amen!'. What technique is shown by this polite word hiding a secret curse?", o: ["Juxtaposition", "Cliffhanger", "Internal conflict", "Subtext"], a: 3, e: "Subtext is the hidden meaning beneath the words: 'Amen!' sounds polite on top but secretly agrees with the curse underneath." },
        { q: "A writer wants to improve a flat scene where two friends chat politely about breakfast before saying goodnight. Which edit best applies the rules for conflict, pace and ending a scene?", o: ["Cut the polite small talk to start near their argument, add a tense (Beat.), and end on an unanswered question.", "Keep the full breakfast chat so every detail is explained, then end once both friends agree.", "Have one friend say, 'I am deeply hurt by your betrayal,' then calmly walk off stage.", "Remove every obstacle and pause so the conversation stays polite with no turning point."], a: 0, e: "Strong scenes 'arrive late, leave early' around conflict, control pace with a pause or (Beat.), and close on a cliffhanger." }
      ]
    },
    stage: {
      title: "Stagecraft & adapting Shakespeare",
      words: [["Stagecraft", "Visual and sound tools telling the story: Set, Props, Costume, Lighting, Sound, Blocking."], ["Proxemics", "Distance between actors on stage used to show closeness, threat or rejection."], ["Levels", "Use of height on stage to signal a character's power or status."], ["Stage left", "The actor's left when facing the audience, which is the audience's right."], ["Downstage / upstage", "Downstage is nearest the audience (power spot at centre); upstage is furthest away."], ["Shakespeare adaptation", "Modernising, writing a missing scene or flipping viewpoint while staying consistent with the play."]],
      qs: [
        { q: "In stagecraft, what do 'stage left' and 'downstage' mean?", o: ["Stage left is the audience's left, and downstage is furthest from the audience.", "Stage left is the actor's right, and downstage is the back of the stage.", "Stage left is the actor's left facing the audience, and downstage is nearest the audience.", "Stage left is the centre spotlight area, and downstage is offstage behind the curtain."], a: 2, e: "Stage directions use the actor's view facing the audience: stage left is the audience's right, and downstage is nearest the audience." },
        { q: "Which idea for a Romeo and Juliet adaptation breaks a key rule for adapting Shakespeare?", o: ["Setting Juliet and the Nurse's clash in a modern kitchen while keeping the dramatic core.", "Having Juliet tell the Nurse all about the Friar's sleeping potion so they plan an escape together.", "Using proxemics by having Juliet step sharply back from the Nurse to signal broken trust.", "Placing Juliet downstage centre in a spotlight for a short soliloquy before a blackout."], a: 1, e: "An adaptation must stay consistent with the original play's facts: in Romeo and Juliet, the Nurse never learns about the potion." }
      ]
    },
    commentary: {
      title: "Writing the reflective commentary",
      words: [["Reflective commentary", "First-person analysis of purpose, audience, effects and links: explain why, never retell plot."], ["CQTEL", "Commentary paragraph ladder: Choice, Quote your own script, Term, Effect, Link to Shakespeare."], ["Self-quotation", "Embedding short quotations from your own script as evidence for your deliberate choices."], ["Intended effect", "How you wanted the audience to think or feel at key dramatic moments."], ["Evaluation", "Honest final reflection on what worked and what you would sharpen in a redraft."]],
      qs: [
        { q: "In the commentary mnemonic CQTEL ('Can Quiet Teens Explain Lines?'), what do the five letters stand for?", o: ["Character, Question, Tension, Ending, Lighting", "Context, Quotation, Theme, Evaluation, Language", "Conflict, Quietness, Tone, Escalation, Levels", "Choice, Quote your own script, Term, Effect, Link"], a: 3, e: "CQTEL structures each commentary paragraph: Choice, Quote your own script, Term, Effect, and Link to Shakespeare." },
        { q: "Which sentence would score highest in a reflective commentary on a Romeo and Juliet missing scene?", o: ["In my scene, Juliet comes home from the Friar, hides the sleeping potion in her sleeve, and asks the Nurse to leave.", "I used dramatic irony when the Nurse says 'Your mother will weep', turning wedding joy into grief and foreshadowing Act 4 Scene 5.", "The writer includes a veil and flowers to show the wedding is soon, which makes the scene sound very dramatic.", "My scene happens after Act 4 Scene 1, and every line works well so nothing would need sharpening in a redraft."], a: 1, e: "It uses first person, names dramatic irony, quotes the student's own script, explains the intended effect, and links to Shakespeare." }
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
