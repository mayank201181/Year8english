/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["William Shakespeare", "Playwright from about 400 years ago who wrote Romeo and Juliet and Hamlet."], ["Thou", "Older form of 'you', used by Will in 'thou shalt' ('you shall')."]],
      qs: [
        { q: "Roughly how long ago did William Shakespeare write plays such as Romeo and Juliet and Hamlet?", o: ["About 100 years ago", "About 400 years ago", "About 1,000 years ago", "About 50 years ago"], a: 1, e: "Mei notes Shakespeare is about 400 years old, and Will names Romeo and Juliet and Hamlet as two of his plays." },
        { q: "Will tells Mei, 'By Friday, thou shalt give me five stars.' Which modern English sentence accurately paraphrases this?", o: ["By Friday, you shall give me five stars.", "By Friday, they must give me five stars.", "By Friday, I will give you five stars.", "By Friday, we should give him five stars."], a: 0, e: "'Thou' means 'you' and 'shalt' means 'shall', so Will is predicting that Mei will give him five stars by Friday." }
      ]
    },
    world: {
      title: "Who's Will?",
      words: [["Patron", "Powerful noble or monarch protecting an acting company, such as James I."], ["Master of the Revels", "Official censor who checked every play and could cut dangerous material."], ["First Folio", "1623 collection of 36 plays printed by friends, saving Macbeth and The Tempest."], ["Comedy", "Genre of confusion and disguise ending in harmony, usually a marriage."], ["Tragedy", "Genre where a high-status hero is destroyed by a fatal flaw (hamartia)."], ["Romance", "Late plays like The Tempest that end in forgiveness and reunion."]],
      qs: [
        { q: "Why was the 1623 First Folio so important to Shakespeare's legacy?", o: ["It was the first book of plays Shakespeare published in Stratford-upon-Avon.", "It granted Shakespeare's acting company royal protection under Queen Elizabeth I.", "It printed 36 of his plays after his death, saving plays like Macbeth and The Tempest.", "It recorded every political cut ordered by the Master of the Revels."], a: 2, e: "Printed by fellow actors in 1623, the First Folio preserved 36 plays, including Macbeth and The Tempest, which might otherwise have been lost." },
        { q: "A Shakespeare play involves confusion and disguise, isn't purely jokes, and ends with the mess resolved in harmony through a marriage. Which genre is it?", o: ["Tragedy", "History", "Romance", "Comedy"], a: 3, e: "Shakespearean comedy does not simply mean funny; it resolves confusion and disguise into harmony, usually ending in marriage." }
      ]
    },
    globe: {
      title: "This wooden O",
      words: [["The Globe", "Open-air Bankside playhouse (1599) holding around 3,000; called 'this wooden O'."], ["Groundlings", "Audience members who paid one penny to stand in the open yard."], ["Thrust stage", "Stage extending into the yard, surrounded by the audience on three sides."], ["Word scenery", "Using spoken language to paint time, place and mood in daylight."], ["Boy actors", "Young male apprentices who played all female roles until 1660."]],
      qs: [
        { q: "Who were the groundlings at the Globe?", o: ["Spectators who paid one penny to stand in the open-air yard", "Wealthy spectators who paid extra for cushioned seats in the galleries", "Boy apprentices who played all the female roles until 1660", "Actors who spoke directly to the audience from the thrust stage"], a: 0, e: "Groundlings paid one penny to stand in the Globe's open-air yard around the thrust stage, often eating, drinking and heckling." },
        { q: "A Globe performance takes place outdoors in afternoon daylight, yet the scene is a terrifying midnight murder. How does Shakespeare create the dark setting?", o: ["By dimming stage lights and lowering a painted night backdrop", "By waiting until sunset before raising a flag on the roof", "Through word scenery, having actors describe the darkness and mood aloud", "By moving the actors off the thrust stage into the yard"], a: 2, e: "Because Globe plays ran in daylight with almost no scenery or lights, Shakespeare used word scenery—spoken language—to paint time, place and mood." }
      ]
    },
    verse: {
      title: "Verse, prose and couplets",
      words: [["Blank verse", "Unrhymed iambic pentameter used for nobles, serious matters, love and strong emotion."], ["Prose", "Ordinary speech with no fixed rhythm, used for servants, comedy, letters and madness."], ["Rhyming couplet", "Two rhyming lines signalling a scene ending, a spell, or lovers in harmony."], ["Switching modes", "Shifting between verse, prose or rhyme; always ask why here, why now."]],
      qs: [
        { q: "What is blank verse, and how can you recognise it on the page?", o: ["Rhyming pairs of lines printed right across the page to end a scene", "Ordinary speech with no fixed rhythm running across the full page width", "Unrhymed lines spoken only by servants, letters and mad characters", "Unrhymed iambic pentameter, with each line starting with a capital and stopping before the margin"], a: 3, e: "Blank verse is unrhymed iambic pentameter; on the page, each line begins with a capital letter and ends before the right-hand margin." },
        { q: "In The Tempest, Caliban (a servant called a 'monster') speaks lyrical blank verse while the drunken European butler replies in prose. What is the best analytical conclusion?", o: ["Shakespeare broke his own strict rule by mistake, since servants cannot speak verse", "Overturning the usual status pattern challenges the audience to ask who the real 'monster' is", "Caliban is speaking in prose because his controlled mind has completely collapsed", "The butler speaks prose to click the scene shut because the Globe had no curtain"], a: 1, e: "Status is only a rule of thumb: giving Caliban lyrical verse and the drunken butler flat prose makes the audience question who is truly civilised." }
      ]
    },
    heartbeat: {
      title: "The heartbeat",
      words: [["Iamb", "Metrical foot of two syllables: unstressed then stressed (da-DUM)."], ["Iambic pentameter", "Five iambs per line (ten syllables), creating a heartbeat rhythm spotlighting key words."], ["Feminine ending", "Extra unstressed eleventh syllable making a line trail away, sounding unresolved."], ["Caesura", "Strong pause in the middle of a line, marked by punctuation."], ["Trochaic inversion", "Flipping the first foot to DUM-da to hit the opening word hard."], ["Trochee", "Stressed then unstressed beat (DUM-da), used in the witches' spell chants."]],
      qs: [
        { q: "What makes up a regular line of iambic pentameter?", o: ["Five pairs of unstressed-then-stressed syllables (ten syllables, da-DUM)", "Four pairs of stressed-then-unstressed syllables (eight syllables, DUM-da)", "Eleven syllables always ending on an extra unstressed beat", "Ten syllables with no fixed pattern of stresses"], a: 0, e: "An iamb is unstressed then stressed (da-DUM), and 'penta' means five, giving five iambs and ten syllables per line." },
        { q: "In 'Now is the winter of our discontent', the stress falls on the very first syllable ('NOW is...') instead of the second. What technique is this, and what effect does it have?", o: ["Feminine ending; it makes the line trail away weakly and sound unresolved", "Caesura; it breaks the middle of the line with a quiet pause", "Trochaic inversion; it hits the opening word hard to seize attention", "Regular iambic pentameter; it creates a hypnotic four-beat spell chant"], a: 2, e: "Flipping the first foot from da-DUM to DUM-da is a trochaic inversion, hitting 'Now' hard for emphasis and grabbing the audience's attention." }
      ]
    },
    thou: {
      title: "Thou, thee and wherefore",
      words: [["Early Modern English", "Shakespeare's form of English, not Old English (the language of Beowulf)."], ["Thou / thee / thy / thine", "Familiar or insulting singular pronouns, working just like I, me, my, mine."], ["You", "Polite, formal pronoun for superiors, or for more than one person."], ["Pronoun switch", "Changing between 'thou' and 'you' to signal a shift in relationship."], ["Wherefore", "Means 'why', not 'where'; Juliet asks why Romeo must be a Montague."], ["Earliest recorded user", "Careful phrase for Shakespeare's words ('lonely', 'eyeball'); people likely spoke them earlier."]],
      qs: [
        { q: "What does Juliet actually mean when she asks, 'O Romeo, Romeo, wherefore art thou Romeo?'", o: ["Where are you hiding right now, Romeo?", "Why must you be Romeo, a Montague and my family's enemy?", "When will you climb up to my balcony, Romeo?", "Who gave you the name Romeo?"], a: 1, e: "'Wherefore' means 'why', not 'where'; Juliet is asking why Romeo has to be a Montague, her family's enemy." },
        { q: "Queen Gertrude says, 'Hamlet, thou hast thy father much offended,' and Hamlet replies, 'Mother, you have my father much offended.' What does Hamlet's pronoun switch to 'you' signal?", o: ["Playful affection, because 'you' was the most intimate family pronoun", "A grammatical mistake, because 'you' could only be used for plural crowds", "An insult using the pronoun normally reserved for servants", "Cold, formal distance, pushing his mother away in anger"], a: 3, e: "Gertrude uses the warm, parental 'thou', while Hamlet switches to a cold, formal 'you' to create distance and reject her rebuke." }
      ]
    },
    devices: {
      title: "Alone on stage",
      words: [["Soliloquy", "Speech where a character alone on stage speaks private thoughts aloud."], ["Aside", "Short remark spoken to the audience, unheard by other characters onstage."], ["Monologue", "Long speech delivered by one character to other listening characters."], ["Dramatic irony", "When the audience knows something crucial that a character does not."], ["Foreshadowing", "Hints early in a play about events that will happen later."], ["Paraphrase first", "Put an extract into modern words before analysing what techniques do."]],
      qs: [
        { q: "Why is Jaques' speech 'All the world's a stage' classified as a monologue rather than a soliloquy?", o: ["Because it is a brief whisper that the other characters onstage cannot hear", "Because it hints at the tragic ending of the play before the action begins", "Because it is a long speech delivered to other characters who are listening", "Because Jaques believes he is completely alone onstage sharing private thoughts"], a: 2, e: "A monologue is a long speech to listening characters, whereas a soliloquy is spoken by a character who believes they are alone onstage." },
        { q: "A student is analysing Jaques' line about a soldier 'seeking the bubble reputation'. Which sentence best follows the 'paraphrase first, then analyse' method instead of feature-spotting?", o: ["The metaphor 'bubble' suggests fame is shiny yet fragile and empty, making the soldier's ambition look hollow.", "Shakespeare uses a metaphor in 'bubble reputation', which shows he is a skilled writer who uses poetic devices.", "This extract contains a metaphor, showing that Jaques praises young soldiers who fight bravely for lasting glory.", "First, Shakespeare uses a metaphor; next, the soldier runs toward a cannon because he is in a comedy."], a: 0, e: "Strong analysis explains what a technique does—showing that 'bubble' makes fame seem fragile and hollow—rather than merely feature-spotting or misreading the extract." }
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
