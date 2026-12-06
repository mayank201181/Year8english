/* Scene checkpoints: after each scene, pause, recap the new key words, and ask 2 quick MCQs.
   Self-contained add-on (does not change the sitcom engine). */
(function () {
  'use strict';
  var CP = {
    cold: {
      title: "Cold open",
      words: [["Prologue", "Opening speech that reveals the ending before the play begins."], ["Four days", "Compressed timescale of the whole play, ending by Thursday dawn."], ["Rosaline", "Girl Romeo pines over in the dark before meeting Juliet."], ["Tybalt", "Hot-headed Montague-hater mocked by Mercutio as 'Prince of Cats'."], ["1595", "Approximate year Shakespeare wrote the play, which is set in Verona."]],
      qs: [
        { q: "Roughly how long does the entire plot of Romeo and Juliet last?", o: ["About four weeks", "About four days", "About nine months", "About two years"], a: 1, e: "The whole play unfolds across roughly four days, ending with Romeo and Juliet's deaths by Thursday dawn." },
        { q: "In an exam extract, a character snaps: 'What, drawn and talk of peace? I hate the word / As I hate hell, all Montagues, and thee!' Who speaks this line, and how does it present them?", o: ["Mercutio, mocking the Montagues as the 'Prince of Cats'", "Romeo, bitterly angry because Rosaline ignores him", "Tybalt, fiercely hostile to peace and all Montagues", "The Prologue, spoiling the violent ending in 1595"], a: 2, e: "Tybalt speaks this line, showing his violent hatred of peace and all Montagues; Mercutio mocks Tybalt as 'Prince of Cats'." }
      ]
    },
    prologue: {
      title: "Spoilers in fourteen lines",
      words: [["Shakespearean sonnet", "Fourteen lines of iambic pentameter: three four-line quatrains and a two-line couplet."], ["Semantic field", "Group of words linked by meaning, here violence: 'grudge', 'mutiny', 'civil blood'."], ["Star-crossed lovers", "Lovers whose path is blocked by the stars, reflecting Elizabethan astrology."], ["Dramatic irony", "When the audience knows key outcomes that the characters do not."], ["Arthur Brooke (1562)", "Author of the source poem Shakespeare compressed from nine months to four days."], ["House loyalties", "Montagues (Romeo, Benvolio), Capulets (Juliet, cousin Tybalt), and neutrals (Prince, Friar, Paris, Mercutio)."]],
      qs: [
        { q: "What is the structure of the Shakespearean sonnet spoken by the Chorus in the Prologue?", o: ["Fourteen lines of iambic pentameter: three quatrains and a couplet (4 + 4 + 4 + 2)", "Twelve lines of prose divided into two equal stanzas (6 + 6)", "Sixteen lines of free verse with four quatrains and no couplet (4 + 4 + 4 + 4)", "Ten lines of blank verse split into five rhyming couplets (2 + 2 + 2 + 2 + 2)"], a: 0, e: "A Shakespearean sonnet has fourteen lines of iambic pentameter arranged into three four-line quatrains plus a final couplet (4 + 4 + 4 + 2)." },
        { q: "When Romeo and Juliet later feel hopeful about their love, the audience still feels uneasy because we heard 'A pair of star-crossed lovers take their life' in the Prologue. Which technique is Shakespeare creating here?", o: ["A semantic field of romance, making the audience forget the families' violent feud", "Iambic pentameter, showing that the Chorus belongs to neither feuding household", "Historical context, proving that Shakespeare invented the entire Verona plot in 1562", "Dramatic irony, because the audience already knows the tragic ending while the characters do not"], a: 3, e: "Because the Prologue reveals that the 'star-crossed lovers' will die, the audience knows more than the characters, creating dramatic irony throughout the play." }
      ]
    },
    love: {
      title: "Pilgrims, the sun and 'wherefore'",
      words: [["Petrarchan love", "One-sided, dramatic longing for an absent lover, full of clichéd oxymorons."], ["Oxymoron", "Two opposite words placed together, such as 'cold fire, sick health'."], ["Shared sonnet", "Romeo and Juliet's first fourteen lines together form one poem, showing mutual love."], ["Extended religious metaphor", "Pilgrim, holy shrine, saint and prayer present their love as sacred."], ["'Wherefore'", "Means 'why', not 'where': Juliet asks why Romeo must be a Montague."], ["Lightning simile", "'Too like the lightning' foreshadows a love that is brilliant yet brief."]],
      qs: [
        { q: "In Act 2 Scene 2, what does 'wherefore' mean in Juliet's line 'O Romeo, Romeo, wherefore art thou Romeo?'", o: ["Where — she is searching the dark orchard to spot him", "When — she is asking when he will climb to her window", "Why — she is asking why he has to be Romeo, a Montague", "Who — she is unsure which Capulet guest she kissed at the ball"], a: 2, e: "'Wherefore' means 'why', not 'where': Juliet is asking why Romeo must belong to the enemy Montague family." },
        { q: "In Act 1 Scene 5, Romeo calls his lips 'two blushing pilgrims' and Juliet replies 'Good pilgrim', forming fourteen lines that end in a kiss. How does this contrast with Romeo's love for Rosaline?", o: ["It uses a shared sonnet and extended religious metaphor to show mutual, sacred love instead of one-sided Petrarchan poses.", "It replaces religious imagery with oxymorons like 'cold fire' to show Romeo is still performing love alone.", "It uses a lightning simile to prove that Romeo and Juliet's first meeting at the ball is purely comic.", "It removes the sonnet form completely to show that Juliet rejects Romeo's family name at the ball."], a: 0, e: "The shared sonnet and extended religious metaphor present Romeo and Juliet's love as mutual and sacred, unlike his one-sided Petrarchan poses for Rosaline." }
      ]
    },
    turning: {
      title: "Mad blood and fortune's fool",
      words: [["Turning point (3.1)", "Act 3 Scene 1 shifts the play from comedy and romance into tragedy."], ["Pathetic fallacy", "Weather reflecting mood: 'hot days' mirrors the rising 'mad blood' and tempers."], ["Pun on 'grave'", "Mercutio's dying wordplay in prose means both 'serious' and 'dead'."], ["'A plague o' both your houses!'", "Mercutio's dying curse, repeated three times, blaming both feuding families equally."], ["'O, I am fortune's fool!'", "Romeo's cry after killing Tybalt, presenting himself as a victim of fate."], ["Banishment", "Prince Escalus exiles Romeo to Mantua instead of executing him for killing Tybalt."]],
      qs: [
        { q: "Which literary technique is Shakespeare using at the start of Act 3 Scene 1 with the blazing heat in 'these hot days, is the mad blood stirring'?", o: ["Oxymoron, placing two opposite ideas side by side", "Pathetic fallacy, using the hot weather to reflect rising tempers", "Extended metaphor, comparing the street fight to a religious prayer", "Simile, comparing the fight directly to a flash of lightning"], a: 1, e: "Pathetic fallacy uses the blazing heat of 'these hot days' to reflect the characters' rising anger and 'mad blood'." },
        { q: "As he dies in prose in Act 3 Scene 1, Mercutio says: 'Ask for me tomorrow, and you shall find me a grave man.' How does this pun work?", o: ["'Grave' means both hot-headed and banished, hinting at Romeo's punishment in Mantua.", "'Grave' means both wise and slow, repeating Friar Laurence's warning about haste.", "'Grave' means both faithful and noble, proving Mercutio belongs to the Montague house.", "'Grave' means both serious and dead, keeping his dark humour even as tragedy takes over."], a: 3, e: "Mercutio plays on 'grave' meaning both 'serious' and 'dead' (a burial place), keeping his wit right up to the moment comedy dies with him." }
      ]
    },
    tomb: {
      title: "Patriarchy, potion and a glooming peace",
      words: [["Patriarchy", "A society where men, especially fathers, hold authority over daughters' lives."], ["Imperatives", "Commands like 'Hang thee' and 'get thee to church', showing Capulet's tyranny."], ["Soliloquy", "Speech spoken alone on stage revealing Juliet's private fears before drinking the potion."], ["Rhetorical questions", "Questions like 'What if it be a poison?' showing Juliet's terror yet courage."], ["Fate vs free will", "Blending destiny (stars, plague quarantine) with human choices (feud, rage, Capulet's haste)."], ["'A glooming peace'", "Prince Escalus's phrase in the final speech: peace won at a terrible price."]],
      qs: [
        { q: "What is a soliloquy, such as Juliet's Act 4 Scene 3 speech before drinking the 42-hour potion?", o: ["A speech spoken alone on stage that reveals a character's private thoughts", "A fourteen-line love poem shared aloud between two characters on stage", "A short two-line rhyming ending delivered by the ruler of Verona", "A public command given by a father ordering his daughter to marry"], a: 0, e: "A soliloquy is spoken alone on stage to reveal inner thoughts; Juliet's uses rhetorical questions ('What if it be a poison?') to show fear overcome by courage." },
        { q: "An essay asks: 'Are Romeo and Juliet destroyed by fate or by human choices?' Which argument follows the balanced approach taught in this scene?", o: ["Blame fate alone, because Friar John's plague quarantine proves no character made any mistakes.", "Blame human choices alone, because Elizabethan audiences did not believe in astrology or fate.", "Argue both: apparent fate (the stars and plague quarantine) combines with human choices (the feud, rage and haste).", "Argue neither, because Prince Escalus's 'glooming peace' shows the play ends happily for both families."], a: 2, e: "The strongest answers argue both: apparent fate (the stars and plague quarantine) works alongside human choices (the feud, Romeo's rage, Capulet's rush and haste)." }
      ]
    },
    peel: {
      title: "Eight Bs and the PEEL ladder",
      words: [["Eight Bs", "Plot order: Brawl, Ball, Balcony, Bride, Blood, Banished, Bottle, Burial."], ["PEEL paragraph", "Analytical structure: Point, embedded Evidence, Explain techniques and effects, Link to wider themes."], ["Word-level zoom", "Analysing a single loaded word, like the violent verb 'kill', for deeper meaning."], ["Metaphor ('Juliet is the sun')", "Makes Juliet the centre of light and life in Verona's darkness."], ["Personification ('envious moon')", "Gives the pale moon human jealousy, suggesting Romeo rejects cold Rosaline."], ["Developing with 'however'", "Adding a second, darker interpretation linking love to death and foreshadowing the tomb."]],
      qs: [
        { q: "Which option lists the Eight Bs plot mnemonic in the correct order from Act 1 to Act 5?", o: ["Ball, Brawl, Balcony, Bride, Banished, Blood, Bottle, Burial", "Brawl, Ball, Balcony, Bride, Blood, Banished, Bottle, Burial", "Brawl, Balcony, Ball, Blood, Bride, Banished, Burial, Bottle", "Brawl, Ball, Bride, Balcony, Blood, Bottle, Banished, Burial"], a: 1, e: "The Eight Bs follow the play in order: Brawl, Ball, Balcony, Bride, Blood, Banished, Bottle, Burial." },
        { q: "A student has already explained that 'Juliet is the sun' is a metaphor showing light and warmth. Which next sentence best applies the top-band Link and word-level zoom from this scene?", o: ["This is a metaphor and personification because Shakespeare uses lots of bright sky imagery here.", "Then Romeo climbs into the Capulets' orchard at night and watches Juliet standing at her window.", "In Elizabethan times, people believed in astrology and Shakespeare adapted Arthur Brooke's 1562 poem in 1595.", "However, the violent verb 'kill' hints that even tender love speaks the language of death, foreshadowing the tomb."], a: 3, e: "Using 'however' to zoom in on the violent verb 'kill' adds a darker interpretation that links love to death and foreshadows the tomb." }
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
