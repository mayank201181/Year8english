/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["The Tempest (c.1611)", "Shakespeare's last solo play, exploring revenge, magic, and colonial tensions."], ["'Not a hair perish'd'", "Ariel's report that the magical storm drowned nobody and the ship is safe."], ["Prospero", "The wizard who creates the magical shipwreck and controls Ariel and Caliban."], ["Caliban", "The islander who showed Prospero his island's fresh springs before being locked away."]],
      qs: [
        { q: "According to Will in the cold open, what is distinctive about The Tempest (written around 1611)?", o: ["It was the first play Shakespeare ever wrote for the London stage.", "It was the last play Shakespeare wrote entirely on his own.", "It was the only play Shakespeare co-wrote with a fellow dramatist.", "It was Shakespeare's only tragedy ending in a deadly shipwreck."], a: 1, e: "Written around 1611, The Tempest is the last play Shakespeare wrote entirely on his own." },
        { q: "A classmate writes: 'Prospero's Act 1 storm is a deadly tragedy that kills the passengers.' How should you correct them using evidence from this scene?", o: ["Correct them: the storm drowns only the sailors while the royal passengers swim to safety.", "Agree with them: Prospero conjures the shipwreck to kill his enemies before they land.", "Correct them: Ariel reports 'Not a hair perish'd', showing everyone survived and the ship is safe.", "Correct them: Prospero cancels the storm early, so the ship never even enters the harbour."], a: 2, e: "The storm is a controlled magical illusion: Ariel reports 'Not a hair perish'd', proving all passengers survive and the ship is safe." }
      ]
    },
    context: {
      title: "Shipwrecks, new worlds and a farewell",
      words: [["Romance (tragicomedy)", "Genre beginning like a tragedy, with betrayal, but ending in forgiveness and reunion."], ["1609 Sea Venture", "Ship wrecked off Bermuda whose passengers survived, echoed by 'the still-vex'd Bermoothes'."], ["Colonialism", "Taking control of another people's land; shapes modern readings of Prospero and Caliban."], ["Montaigne's 'Of Cannibals'", "Essay questioning who is truly 'savage'; Caliban is nearly an anagram of 'cannibal'."], ["1623 First Folio", "Printed collection of Shakespeare's plays placing The Tempest first."], ["Interpretation vs fact", "Frame Prospero as Shakespeare's farewell cautiously, writing 'some critics argue'."]],
      qs: [
        { q: "Which real 1609 event inspired parts of The Tempest and is echoed in Ariel's phrase 'the still-vex'd Bermoothes'?", o: ["The sinking of a Spanish warship off the coast of Naples with no survivors.", "The printing of the 1623 First Folio in London during a winter storm.", "Michel de Montaigne's voyage to Virginia to write his essay 'Of Cannibals'.", "The wreck of the English ship Sea Venture off Bermuda, where every passenger survived."], a: 3, e: "The Sea Venture wrecked off Bermuda in 1609 en route to Jamestown, Virginia, yet every passenger survived — echoed in 'the still-vex'd Bermoothes'." },
        { q: "You want to mention in an exam essay that Prospero breaking his staff represents Shakespeare retiring from the theatre. Which sentence follows Mr H's exam rule?", o: ["Some critics argue that Prospero breaking his staff symbolises Shakespeare saying farewell to the stage.", "Shakespeare stated in the 1623 First Folio that Prospero breaking his staff was his real retirement.", "Prospero is proven to be Shakespeare himself, which is why the play ends in tragic betrayal.", "Because The Tempest was performed for King James I, Prospero's farewell is a historical fact."], a: 0, e: "Prospero as Shakespeare's farewell is a critical interpretation, not a proven fact, so frame it cautiously with 'some critics argue'." }
      ]
    },
    plot: {
      title: "Four hours and three plots",
      words: [["Unities of time and place", "Classical rule: about four hours in real time, on one island after Scene 1."], ["Prospero's backstory", "Twelve years earlier, Antonio and Alonso usurped Milan while Gonzalo helped Prospero survive."], ["Five-act arc", "Storm, Schemes, Spells, Show, Set free: the five acts from tempest to freedom."], ["Three plot strands", "The lovers, the noble murder plot, and Caliban's drunken comic parody plot."], ["Foils", "Contrasting characters placed side by side, like airy Ariel and earthy Caliban."], ["SAGA-F", "Mnemonic for the shipwrecked nobles: Sebastian, Alonso, Gonzalo, Antonio, and Ferdinand."]],
      qs: [
        { q: "Twelve years before the play begins, who helped Prospero and three-year-old Miranda survive after Antonio and King Alonso cast them adrift?", o: ["Sebastian, who secretly steered their rotten boat towards the island.", "Gonzalo, who packed them food, clothes, and Prospero's books.", "Ferdinand, who convinced King Alonso to let Prospero keep his library.", "Trinculo, who hid fresh supplies and fine clothes inside the rotten boat."], a: 1, e: "Antonio and King Alonso usurped Prospero's dukedom of Milan, while kind old Gonzalo secretly supplied food, clothes, and Prospero's books." },
        { q: "Both Ferdinand and Caliban carry logs for Prospero, yet Ferdinand works gladly for Miranda's love while Caliban curses every load. Which dramatic device is Shakespeare using here?", o: ["Unities of time and place — showing both servants work during the same four hours.", "Backstory — reminding the audience how Prospero lost his dukedom in Milan.", "Tragicomedy — turning a royal wedding ceremony into a sudden shipwreck.", "Foils — contrasting two characters doing the same task to highlight their differences."], a: 3, e: "Ferdinand and Caliban act as foils: placing their reactions to carrying logs side by side highlights love and obedience versus resentment." }
      ]
    },
    magic: {
      title: "Power, magic and 'My liberty'",
      words: [["Symbols of power", "Prospero's cloak, staff, and books physically represent his magical authority on the island."], ["Enjambment", "A sentence running over a line break, isolating 'A prince of power' for emphasis."], ["Plosive alliteration", "Repeated 'p' sounds in 'prince of power', making Prospero sound proud and forceful."], ["Dashes and interruptions", "Broken sentences like 'I pray thee, mark me' reveal Prospero's lingering fury."], ["Short line ('My liberty.')", "Ariel's bold four-syllable demand standing out dramatically against Prospero's longer speeches."], ["Tyrant vs wise ruler", "Top-band debate: argue both Prospero's guiding care and his controlling rule by fear."]],
      qs: [
        { q: "In 'Thy father was the Duke of Milan and / A prince of power' (Act 1 Scene 2), which two techniques make Prospero sound proud and forceful?", o: ["Enjambment isolating 'A prince of power', plus plosive 'p' alliteration.", "A four-syllable short line, plus dashes interrupting his own sentence.", "Repetition of royal titles for comedy, plus contrasting character foils.", "Soft imagery of his magic cloak, plus a calm, unbroken sentence."], a: 0, e: "Enjambment pushes 'A prince of power' onto its own line, and the plosive 'p' alliteration makes Prospero sound proud and forceful." },
        { q: "In an essay asking 'Is Prospero a controlling tyrant?', how should you use Ariel's demand 'My liberty.' and Prospero's threat to 'rend an oak' for a top-band answer?", o: ["Argue one-sidedly that Prospero is a cruel tyrant and leave out any evidence of him guiding others.", "Dismiss the oak threat as harmless teasing because Prospero once rescued Ariel from Sycorax's pine tree.", "Analyse his violent threat after Ariel's short line as rule by fear, then balance it against the wise father-ruler view.", "Summarise Sycorax's twelve-year imprisonment of Ariel in detail instead of zooming in on Prospero's words."], a: 2, e: "Top-band essays analyse language — here Ariel's bold short line and Prospero's threatening imagery — and weigh both sides of the tyrant-versus-wise-ruler debate." }
      ]
    },
    caliban: {
      title: "Caliban: monster or rightful heir?",
      words: [["Blunt declaration & present tense", "'This island's mine' is blunt and certain; 'tak'st' presents the theft as ongoing."], ["Verb 'sty'", "Compares Caliban's rock prison to a pig pen, showing Prospero degrades him."], ["Bitter irony ('profit')", "Caliban twists his masters' 'gift' of language into a weapon for cursing."], ["Nature vs nurture", "Debate over whether Caliban is born evil or shaped by cruel treatment."], ["Blank verse vs prose", "Caliban speaks poetic blank verse while greedy Stephano answers in ordinary prose."], ["Sibilance", "Soft 's' sounds in 'Sounds and sweet airs' imitate the island's gentle music."]],
      qs: [
        { q: "When Caliban tells Prospero, 'Here you sty me / In this hard rock', what does zooming in on the verb 'sty' reveal?", o: ["It uses soft sibilance to make the island's caves sound peaceful and musical.", "It compares Caliban's prison to a pig pen, showing Prospero degrades him like an animal.", "It uses present tense to prove Sycorax originally built the rock shelter for Ariel.", "It shows Caliban proudly claiming that he chose the hard rock as his fortress."], a: 1, e: "A 'sty' is a pig pen, so the verb shows Prospero pens Caliban up and degrades him like an animal rather than treating him as human." },
        { q: "How does Caliban's Act 3 Scene 2 speech ('Be not afeard; the isle is full of noises, / Sounds and sweet airs...') challenge Prospero's claim that Caliban is 'a born devil'?", o: ["His poetic blank verse and soft sibilance ('Sounds and sweet airs') reveal sensitivity and beauty, contrasting with Stephano's greedy prose.", "His blunt declarations and bitter curses prove that he has forgotten the language Prospero and Miranda taught him.", "His apology to Miranda proves that he never plotted Prospero's murder or tried to harm anyone on the island.", "His comic prose speech shows he is too foolish and frightened to understand the island's magical music."], a: 0, e: "Shakespeare gives Caliban delicate blank verse and soft sibilance while the 'civilised' Stephano speaks greedy prose, complicating Prospero's view of him as a pure monster." }
      ]
    },
    mercy: {
      title: "Dreams, mercy and the PEEL ladder",
      words: [["Metatheatre & pun", "'The great globe itself' puns on Earth and Shakespeare's Globe, making magic metatheatre."], ["Virtue over vengeance", "Taught pity by Ariel, Prospero chooses mercy and abjures his 'rough magic'."], ["Dramatic irony", "Audience knows Antonio is a traitor when Miranda marvels at 'brave' (splendid) courtiers."], ["Uneasy ending", "Alonso repents, yet Antonio stays silent, leaving reconciliation hopeful rather than tidy."], ["Epilogue (rhyming couplets)", "Magic gone, Prospero uses short couplets to ask the audience's applause for freedom."], ["PEEL paragraph", "Point, embedded Evidence, single-word Explain zoom, Link to context and an alternative view."]],
      qs: [
        { q: "When Miranda sees the courtiers and exclaims 'O brave new world, / That has such people in't!', what does 'brave' mean, and what effect does Prospero's reply ''Tis new to thee' create?", o: ["'Brave' means fearless, creating bitter irony because Miranda is secretly planning to fight Alonso.", "'Brave' means newly discovered, creating a pun on the Globe Theatre dissolving into thin air.", "'Brave' means splendid, creating dramatic irony because the audience knows Antonio is an unrepentant traitor.", "'Brave' means courageous, creating metatheatre that tells the audience to applaud her wedding masque."], a: 2, e: "In Shakespeare's English 'brave' means splendid, and Prospero's dry reply ''Tis new to thee' highlights dramatic irony since the audience knows Antonio is a traitor." },
        { q: "Which student sentence best demonstrates the top-band PEEL method that Mei and Mr H model in this scene?", o: ["Caliban gives a long speech about rocks and berries, proving completely that Prospero is evil and Caliban never does anything wrong in the play.", "Shakespeare uses a verb in the quotation 'here you sty me', which is a strong technique that makes the reader feel sorry for Caliban.", "The Tempest was written during early colonialism in 1611, and in Act 1 Scene 2 Caliban complains about being locked inside a hard rock.", "In 'here you sty me', the verb 'sty' degrades Caliban like a pig, inviting a colonial reading — however, his murder plot keeps judgement balanced."], a: 3, e: "Top-band PEEL combines an embedded quote, single-word zoom ('sty' evoking a pig pen), linked context (colonialism), and a balanced alternative view ('however')." }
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
