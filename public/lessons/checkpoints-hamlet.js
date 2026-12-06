/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["The Ghost", "Appears as Hamlet's dead father's spirit, doomed to walk the night."], ["c.1600 at the Globe", "Hamlet was written around 1600 and performed at the Globe."], ["Hamlet's delay", "Hamlet's famous hesitation, debating simple choices endlessly instead of acting quickly."], ["Polonius", "Spying counsellor who blames Hamlet's madness on love and dies in Act 3."]],
      qs: [
        { q: "According to the cold open, which character spies behind curtains, deduces Hamlet is 'mad with love', and meets a bad end in Act 3?", o: ["Claudius", "Polonius", "Horatio", "Laertes"], a: 1, e: "Polonius spies behind curtains, believes Hamlet is mad with love, and meets a bad end in Act 3." },
        { q: "A classmate says Hamlet was first staged in the 1700s and stars a decisive prince who acts instantly. Which correction matches the cold open?", o: ["It was staged at the Globe around 1600, and Hamlet famously delays over choices.", "It was staged at the Globe around 1600, and Polonius delays until Act 3.", "It was staged in 1500, and the Ghost forbids Hamlet from making any choices.", "It was staged at the Globe around 1600, and Hamlet rushes through every decision."], a: 0, e: "Will dates Hamlet at the Globe to c.1600, and Hamlet's twenty-minute drink debate parodies his famous hesitation." }
      ]
    },
    elsinore: {
      title: "Revenge tragedy & a rotten state",
      words: [["Revenge tragedy", "Play with a ghost, delay, feigned madness, play-within-a-play and bloody ending."], ["Elsinore", "The royal castle of Denmark, where Hamlet is set."], ["'Something is rotten...'", "Spoken by guard Marcellus (not Hamlet); starts decay imagery and puns on 'state'."], ["Decay & poison imagery", "Image pattern of rot, disease, weeds and poison showing Claudius's crime infecting Denmark."], ["Purgatory & Protestant fear", "Catholic belief described by the Ghost; Protestants feared ghosts 'May be the devil'."], ["Divine right & regicide", "Belief kings are appointed by God, making regicide (killing a king) a sin."]],
      qs: [
        { q: "Who speaks the famous line 'Something is rotten in the state of Denmark', and what double meaning does 'state' have?", o: ["Hamlet; it means both the castle walls and the king's crown.", "Claudius; it means both the royal wedding and his hidden guilt.", "Marcellus; it puns on both the nation of Denmark and its condition.", "The Ghost; it puns on both purgatory and the afterlife."], a: 2, e: "The guard Marcellus—not Hamlet—speaks the line, punning on 'state' as both the nation and its diseased condition." },
        { q: "A student writes: 'Hamlet should simply have killed Claudius straight after meeting the Ghost.' Which contextual point from this scene best challenges that view?", o: ["Elizabethan revenge tragedies required the hero to forgive the murderer before Act 3.", "Marcellus and the guards had already proved Claudius's guilt, so killing him was unnecessary.", "Elizabethan audiences saw all ghosts as harmless angels sent directly from heaven.", "Protestants feared a ghost from purgatory 'May be the devil', and regicide violated the divine right of kings."], a: 3, e: "Because the Ghost describes Catholic purgatory, Protestants feared it 'May be the devil', and regicide broke the divine right of kings—so Hamlet needs proof." }
      ]
    },
    seems: {
      title: "I know not 'seems'",
      words: [["Appearance vs reality", "Central theme: characters hide secret motives behind friendly faces, performances and spying."], ["Antic disposition", "Hamlet's deliberate act of pretending to be mad to disguise what he knows."], ["Polonius's irony", "He preaches 'to thine own self be true' while constantly spying and scheming."], ["'Method in't'", "Polonius notices Hamlet's 'mad' replies are sharp and purposeful, hinting madness is feigned."], ["Horatio vs R&G", "Horatio stays truly loyal; school friends Rosencrantz and Guildenstern spy for Claudius."], ["Metatheatre (The Mousetrap)", "Theatre drawing attention to itself: Hamlet stages a murder play to expose Claudius."]],
      qs: [
        { q: "What is 'metatheatre', as illustrated when Hamlet stages The Mousetrap?", o: ["Theatre that draws attention to itself as theatre, here using a staged play to expose Claudius's guilt.", "A private speech spoken alone on stage to reveal a character's hidden thoughts.", "A warning from a ghost demanding blood revenge against a usurping monarch.", "A disguise worn by spies who hide behind castle curtains to eavesdrop."], a: 0, e: "Metatheatre is theatre drawing attention to itself—Hamlet uses a fictional play ('The Mousetrap') to catch Claudius's conscience." },
        { q: "Which example from this scene best illustrates irony linked to the theme of appearance versus reality?", o: ["Horatio remains calmly loyal to Hamlet throughout the court's schemes.", "Hamlet wears black mourning clothes to match his genuine grief for his father.", "Polonius tells Laertes 'to thine own self be true', yet spies on his own children and others.", "Travelling actors arrive at Elsinore and perform a play before the royal court."], a: 2, e: "Polonius's advice to be honest is sharply ironic because he secretly spies and schemes—highlighting appearance versus reality." }
      ]
    },
    tobe: {
      title: "To be, or not to be — and why wait?",
      words: [["Antithesis", "Setting opposites side by side, such as 'to be' versus 'not to be'."], ["Caesura", "Mid-line pause that slows Hamlet down as his thoughts turn back on themselves."], ["Impersonal pronouns ('we'/'us')", "Hamlet avoids 'I', making fear of 'The undiscover'd country' and hesitation universal."], ["Dramatic irony (Act 3.3)", "Audience knows more than a character: Hamlet thinks Claudius prayed; Claudius failed."], ["Foils (Laertes & Fortinbras)", "Contrasting grieving sons whose swift action highlights Hamlet's delay; Laertes gets manipulated."], ["No skull in Act 3.1", "'To be, or not to be' has no skull; that is Act 5."]],
      qs: [
        { q: "Why is Hamlet sparing the kneeling Claudius in Act 3 Scene 3 an example of dramatic irony?", o: ["Claudius believes Hamlet is holding a skull, but the audience knows that happens in Act 5.", "Hamlet believes Polonius is kneeling at prayer, but the audience can see it is Claudius.", "Claudius believes Fortinbras has already invaded Denmark, but the audience knows Laertes is in Paris.", "Hamlet thinks Claudius's prayer will send him to heaven, but the audience hears Claudius admit he could not repent."], a: 3, e: "Dramatic irony occurs when the audience knows more than a character: Hamlet spares Claudius, who then admits 'My words fly up, my thoughts remain below'." },
        { q: "A student quotes 'To be, or not to be: that is the question' and notes Hamlet never says 'I', only 'we' and 'us'. Which pair of techniques and effects best analyses this?", o: ["Metatheatre (staging a murder play) and dramatic irony (hiding Claudius's guilt from Hamlet).", "Antithesis (opposites side by side) and impersonal pronouns (making fear of death and hesitation universal).", "Decay imagery (comparing Denmark to weeds) and regicide (justifying murder as a sinless duty).", "Foil contrast (comparing Hamlet to Laertes) and fast rhythm (showing Hamlet rushing into instant action)."], a: 1, e: "'To be, or not to be' uses antithesis (opposites side by side), while 'we'/'us' instead of 'I' widens Hamlet's hesitation into a universal human fear." }
      ]
    },
    ophelia: {
      title: "Rosemary, Yorick and the poisoned cup",
      words: [["Women and power", "Ophelia obeys Polonius and Laertes ('I shall obey, my lord'), controlled by men."], ["Ophelia's real madness", "Act 4 breakdown in prose and song ('rosemary' for remembrance), contrasting Hamlet's act."], ["'Alas, poor Yorick!'", "Act 5 graveyard line: 'I knew him, Horatio' (not 'well'), holding Yorick's skull."], ["Mortality (great leveller)", "Theme that everyone dies: jester Yorick and Alexander the Great both return to dust."], ["'The readiness is all.'", "Act 5 shift showing Hamlet's calm acceptance of fate before the rigged duel."], ["'The rest is silence.'", "Hamlet's final words as Horatio lives to tell his story and Fortinbras takes Denmark."]],
      qs: [
        { q: "In Act 5 Scene 1, what is Hamlet's exact line while holding the court jester's skull, and what theme does it highlight?", o: ["'Alas, poor Yorick! I knew him well' — highlighting revenge and regicide.", "'To be, or not to be' — highlighting Ophelia's breakdown in prose and song.", "'Alas, poor Yorick! I knew him, Horatio' — highlighting mortality, with death as the great leveller.", "'The rest is silence' — highlighting Claudius's rigged fencing match with Laertes."], a: 2, e: "The exact quote is 'Alas, poor Yorick! I knew him, Horatio' (never 'well'), showing mortality—jester and emperor alike return to dust." },
        { q: "An essay asks how Ophelia acts as a foil to Hamlet. Which analytical point best uses evidence from this scene?", o: ["Ophelia fakes madness in Act 4 to spy on Polonius, whereas Hamlet goes genuinely mad in Act 1.", "Ophelia obeys Claudius during the duel and survives to tell Hamlet's story to Fortinbras.", "Ophelia refuses her father's orders to reject Hamlet, whereas Hamlet always obeys his elders.", "Ophelia's helpless Act 4 madness in prose and song contrasts with Hamlet's chosen act of madness."], a: 3, e: "Ophelia's genuine, helpless Act 4 breakdown into prose and song ('rosemary, that's for remembrance') acts as a tragic foil to Hamlet's chosen act." }
      ]
    },
    peel: {
      title: "Climbing the Hamlet PEEL ladder",
      words: [["Some Real Thinkers Never Act", "Five soliloquies in order: Solid flesh, Rogue, To be, Now might I, All occasions."], ["WARM CAM", "Seven themes: Women, Action vs thought, Revenge, Madness, Corruption, Appearance vs reality, Mortality."], ["Point (PEEL)", "Answers the question with a clear argument rather than retelling the plot."], ["Evidence (PEEL)", "Short quotations smoothly embedded inside your own sentences to prove your point."], ["Explain & Zoom (PEEL)", "Name techniques (military metaphor, pronoun 'us') and zoom into single words like 'sea'."], ["Link (PEEL)", "Connect language back to a theme (thought versus action) and Shakespeare's wider purpose."]],
      qs: [
        { q: "In the mnemonic 'Some Real Thinkers Never Act' for Hamlet's five major soliloquies in order, what does 'S, R, T, N, A' stand for?", o: ["Silence, Revenge, Tragedy, Norway, Act", "Solid flesh, Rogue, To be, Now might I, All occasions", "Seems, Rotten, Trap, Nunnery, Alas", "Serpent, Regicide, Tapestry, Night, Armour"], a: 1, e: "'Some Real Thinkers Never Act' lists Hamlet's five big soliloquies in order: Solid flesh, Rogue, To be, Now might I, All occasions." },
        { q: "A student answers 'How does Shakespeare present Hamlet's mind in To be, or not to be?' Which sentence best demonstrates the 'Explain' step of PEEL taught in this scene?", o: ["The military metaphor 'slings and arrows' feels relentless, 'sea' makes problems impossibly vast, and 'us' turns delay into a universal law.", "Then Hamlet talks about slings and arrows and afterwards rejects Ophelia while Polonius and Claudius hide nearby.", "Shakespeare uses a metaphor in the speech, which makes the audience want to read on and feel sorry for Hamlet.", "Hamlet's five soliloquies appear across Acts 1 to 4, and the seven themes of the play spell WARM CAM."], a: 0, e: "Strong PEEL explanation names techniques, zooms in on single words ('sea') and pronouns ('us'), and explains their effect rather than retelling plot." }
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
