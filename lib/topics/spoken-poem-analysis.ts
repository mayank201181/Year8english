import type { Topic } from "../types";
import { spokenPoemAnalysisExtraMcqPapers } from "./extra/spoken-poem-analysis-mcq56";

export const spokenPoemAnalysis: Topic = {
  id: "spoken-poem-analysis",
  title: "Unseen Poems & Spoken Analysis",
  subject: "Poetry",
  icon: "🗣️",
  summary: "Read a poem cold, find its big idea, and talk about it with confidence.",
  intro:
    "An unseen poem is a puzzle you have never met before, and a spoken analysis is your chance to show your teacher how your mind works on it in real time. In this topic you will learn a calm, reliable method for cracking any poem in two reads, turning your annotations into a three-to-five-minute talk, and sounding like a thoughtful critic rather than someone reading out a script. These are the same skills that will carry you through IGCSE poetry and every discussion you ever have about a book, a film or a song.",

  guide: [
    {
      id: "the-task",
      heading: "What is an unseen poem and a spoken analysis?",
      body:
        "An **unseen poem** is a poem you have not studied in class. You meet it for the first time in the assessment, so you cannot rely on notes or memorised quotations. What is being tested is your *method*: can you read closely, notice how the poem works, and build an argument about it?\n\nA **spoken (verbal) analysis** is when you present that argument out loud, usually to your teacher, in roughly **three to five minutes**. You are normally given some preparation time with the poem and a pen, then you talk from **brief notes**. Afterwards the teacher often asks one or two **follow-up questions** to see how well you can think on your feet.\n\nIt helps to know what a spoken analysis is *not*:\n\n- It is not a summary that retells the poem line by line.\n- It is not an essay read aloud word for word.\n- It is not a hunt for as many techniques as possible.\n\nIt *is* a guided tour of the poem led by you: a clear **thesis** (your big idea about what the poem is really saying), a few well-chosen moments examined closely, and a genuine **personal response** (what you think and feel about it, and why).\n\nThe good news: the same method works on any poem, from a nineteenth-century sonnet to a poem written last week. Once you trust the method, the word *unseen* stops being scary.",
      keyPoints: [
        "Unseen = never studied before; the assessment tests your method, not your memory.",
        "A spoken analysis is a 3–5 minute talk from brief notes, followed by questions.",
        "Aim for a clear thesis, a few deeply explored moments and a real personal response.",
      ],
      thinkDeeper:
        "Why might a teacher learn more about your understanding from a four-minute spoken analysis plus two questions than from a written essay on the same poem? What can talking reveal that writing can hide?",
      discovery: {
        problem:
          "Before reading on, set a timer for 60 seconds and say aloud everything you can about a song you know well — not what happens in it, but how it makes you feel and why. Then ask yourself: did you retell the song, or did you explain how it works?",
        idea:
          "Most people start by retelling (\"it's about a breakup\"). The moment you said something like \"the chorus repeats so it gets stuck in your head\" you were already analysing: linking a feature (repetition) to an effect (memorable, insistent). A spoken poem analysis is exactly that habit, done carefully and with a poem.",
      },
    },
    {
      id: "first-read",
      heading: "The first read: WHAT is the poem about?",
      body:
        "On your **first read**, resist the urge to hunt for techniques. Read the whole poem slowly (in your head, mouthing the words if you can) and ask only one question: **what is happening here?** Use **TSST** to anchor your first impressions:\n\n- **Title**: what does it promise or hint at? Sometimes the title is a key that unlocks the poem (Paul Laurence Dunbar's 'Sympathy' tells you the speaker *feels with* the caged bird).\n- **Speaker**: who is the voice of the poem? Remember the **speaker** (or **persona**) is not automatically the poet. Is it 'I', 'we', 'you', or an observer?\n- **Situation**: where are we, when, and what is going on? A train stopped at a country station; someone asking to be remembered after death.\n- **Tone**: the attitude or mood of the voice: nostalgic, bitter, calm, pleading, joyful, uncertain. Tone is how the poem *sounds*.\n\nAt the end of the first read, write a single 'gist' sentence at the top of the page, for example: *A traveller remembers a moment when his train stopped at a quiet village and he noticed the birdsong.* It does not need to be clever yet. It just needs to be true.\n\nThen mark anything you **do not understand** with a question mark. Unfamiliar words are normal in unseen poems. Work them out from context ('Unwontedly' sits next to a train stopping where it should not, so it probably means *unusually*). Never let one tricky word stop you understanding the whole.",
      diagram:
        '<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two reads of an unseen poem: the first read asks what, the second read asks how, and both lead to a big idea"><defs><marker id="spaA1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#334155"/></marker></defs><rect x="8" y="20" width="120" height="110" rx="8" fill="#dbeafe" stroke="#3b82f6"/><text x="68" y="40" font-size="13" font-weight="bold" text-anchor="middle" fill="#1e3a8a">READ 1: WHAT?</text><text x="68" y="62" font-size="11" text-anchor="middle" fill="#1e3a8a">Title</text><text x="68" y="80" font-size="11" text-anchor="middle" fill="#1e3a8a">Speaker</text><text x="68" y="98" font-size="11" text-anchor="middle" fill="#1e3a8a">Situation</text><text x="68" y="116" font-size="11" text-anchor="middle" fill="#1e3a8a">Tone</text><line x1="129" y1="75" x2="146" y2="75" stroke="#334155" stroke-width="2" marker-end="url(#spaA1)"/><rect x="150" y="20" width="110" height="110" rx="8" fill="#fef3c7" stroke="#f59e0b"/><text x="205" y="40" font-size="13" font-weight="bold" text-anchor="middle" fill="#92400e">READ 2: HOW?</text><text x="205" y="62" font-size="11" text-anchor="middle" fill="#92400e">Language</text><text x="205" y="80" font-size="11" text-anchor="middle" fill="#92400e">Structure</text><text x="205" y="98" font-size="11" text-anchor="middle" fill="#92400e">Form</text><text x="205" y="116" font-size="11" text-anchor="middle" fill="#92400e">The shift</text><line x1="261" y1="75" x2="272" y2="75" stroke="#334155" stroke-width="2" marker-end="url(#spaA1)"/><rect x="276" y="45" width="58" height="60" rx="8" fill="#dcfce7" stroke="#22c55e"/><text x="305" y="71" font-size="12" font-weight="bold" text-anchor="middle" fill="#14532d">BIG</text><text x="305" y="88" font-size="12" font-weight="bold" text-anchor="middle" fill="#14532d">IDEA</text></svg>',
      diagramCaption:
        "Read once for WHAT (title, speaker, situation, tone), read again for HOW (language, structure, form, the shift). Together they give you your big idea.",
      passage: {
        title: "Adlestrop",
        source: "Edward Thomas (1878–1917), written 1915, published 1917",
        text:
          "Yes. I remember Adlestrop—\nThe name, because one afternoon\nOf heat the express-train drew up there\nUnwontedly. It was late June.\n\nThe steam hissed. Someone cleared his throat.\nNo one left and no one came\nOn the bare platform. What I saw\nWas Adlestrop—only the name\n\nAnd willows, willow-herb, and grass,\nAnd meadowsweet, and haycocks dry,\nNo whit less still and lonely fair\nThan the high cloudlets in the sky.\n\nAnd for that minute a blackbird sang\nClose by, and round him, mistier,\nFarther and farther, all the birds\nOf Oxfordshire and Gloucestershire.",
        note:
          "unwontedly = unusually, not as it normally would; willow-herb, meadowsweet = wild flowers; haycocks = small cone-shaped heaps of hay; no whit less = not one bit less.",
      },
      keyPoints: [
        "First read = WHAT. Don't technique-hunt yet.",
        "TSST: Title, Speaker, Situation, Tone.",
        "Write a one-sentence gist before you annotate anything.",
        "Work out unfamiliar words from context; one hard word never sinks the whole poem.",
      ],
      thinkDeeper:
        "'Adlestrop' opens with 'Yes.' — as if answering a question nobody in the poem has asked. Who might the speaker be replying to, and how does that one word change the tone of everything that follows?",
      discovery: {
        problem:
          "Read 'Adlestrop' once, slowly. Without using any technical terms at all, write one sentence saying what happens in it and one word for how it feels. Then compare: does your one feeling-word match what actually happens?",
        idea:
          "Almost nothing happens — a train stops, someone coughs, a bird sings — yet most readers choose words like 'peaceful', 'still' or 'dreamy'. That gap between a tiny event and a big feeling is the poem's whole point, and you found it before analysing a single technique. The first read gives you the WHAT; your analysis will explain HOW such an ordinary moment becomes so memorable.",
      },
    },
    {
      id: "second-read-annotate",
      heading: "The second read: HOW does it work? Annotating with purpose",
      body:
        "On your **second read**, slow right down and ask: **how** does the poet create the meaning and feeling I noticed? Now you **annotate**: mark up the poem so your notes become the skeleton of your talk.\n\nA simple annotation system keeps you fast and tidy:\n\n- **Underline** words or phrases that jump out (a strong verb, a strange adjective, an image).\n- **Circle** single words worth 'zooming in' on and jot their **connotations** in the margin. A **connotation** is an idea or feeling a word suggests beyond its dictionary meaning: 'cage' *means* an enclosure, but *connotes* imprisonment, being owned, being on display.\n- **Bracket** sections and label patterns: repetition, a list, a change in rhythm.\n- **Arrow** links between parts of the poem that echo or contrast with each other.\n- Write the **effect** in the margin, not just the name of the technique. 'Sibilance' alone earns nothing; 'sibilance — hissing, sinister' starts an argument.\n\nThe golden rule of annotation is **feature + effect**. Every mark should answer *so what?* A useful way to do this is to **zoom in** on one word at a time: list three or four connotations, then decide which ones the poem activates. Strong analysis often comes from noticing that a word carries *two* meanings at once.\n\nFinally, **don't annotate everything**. A page covered in ink is hard to speak from. Aim for six to ten genuinely interesting moments, then choose the best three for your talk.",
      diagram:
        '<svg viewBox="0 0 340 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A connotation web: the word cage in the centre linked to imprisoned, owned by others, on display, no escape and protected"><line x1="170" y1="90" x2="62" y2="41" stroke="#64748b" stroke-width="1.5"/><line x1="170" y1="90" x2="275" y2="41" stroke="#64748b" stroke-width="1.5"/><line x1="170" y1="90" x2="90" y2="91" stroke="#64748b" stroke-width="1.5"/><line x1="170" y1="90" x2="250" y2="91" stroke="#64748b" stroke-width="1.5"/><line x1="170" y1="90" x2="170" y2="145" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="15" y="15" width="95" height="26" rx="6" fill="#fee2e2" stroke="#ef4444"/><text x="62" y="33" font-size="11" text-anchor="middle" fill="#7f1d1d">imprisoned</text><rect x="222" y="15" width="106" height="26" rx="6" fill="#fee2e2" stroke="#ef4444"/><text x="275" y="33" font-size="11" text-anchor="middle" fill="#7f1d1d">owned by others</text><rect x="5" y="78" width="85" height="26" rx="6" fill="#fee2e2" stroke="#ef4444"/><text x="47" y="96" font-size="11" text-anchor="middle" fill="#7f1d1d">on display</text><rect x="250" y="78" width="85" height="26" rx="6" fill="#fee2e2" stroke="#ef4444"/><text x="292" y="96" font-size="11" text-anchor="middle" fill="#7f1d1d">no escape</text><rect x="120" y="145" width="100" height="26" rx="6" fill="#e0f2fe" stroke="#0284c7"/><text x="170" y="163" font-size="11" text-anchor="middle" fill="#075985">protected?</text><ellipse cx="170" cy="90" rx="46" ry="22" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="170" y="95" font-size="14" font-weight="bold" text-anchor="middle" fill="#78350f">cage</text></svg>',
      diagramCaption:
        "Zoom in on one word: list its connotations, including a surprising one (a cage can also protect), then decide which meanings the poem switches on.",
      passage: {
        title: "Rain on Orchard Road",
        source: "Original poem written for this app",
        text:
          "The sky unzips at four o'clock;\nthe heat steps back, ashamed.\nA thousand umbrellas bloom at once\nlike flowers no one named.\n\nThe shoppers huddle under malls,\nthe taxis hiss and queue —\nbut one small boy runs out to meet it,\narms wide, soaked through.",
        note: "Try annotating this one yourself: find one verb, one simile and one moment where the poem turns.",
      },
      keyPoints: [
        "Second read = HOW: annotate for feature + effect, never feature alone.",
        "Zoom in on single words and list their connotations.",
        "Choose 6–10 rich moments; you will only talk about the best three or four.",
      ],
      thinkDeeper:
        "In 'Rain on Orchard Road', the sky 'unzips'. List three connotations of 'unzip'. Which one do you think the poet most wants you to notice, and could a second one be working at the same time?",
      discovery: {
        problem:
          "Look at the verb 'unzips' in the first line of 'Rain on Orchard Road'. Swap it for 'opens', then 'breaks', then 'pours'. Say each version aloud. What is lost each time?",
        idea:
          "'Unzips' is sudden, complete and slightly cheeky — like a bag or jacket flung open — and it makes the sky feel almost human. 'Opens' is flat; 'breaks' sounds violent; 'pours' only describes the rain. Swapping a word for a plainer one is the fastest way to discover what the poet's actual choice is doing, and it gives you an instant analytical sentence for your talk.",
      },
    },
    {
      id: "spot-the-shift",
      heading: "Spot the shift: structure, form and the volta",
      body:
        "Almost every poem **changes** somewhere. Finding that change is the single most valuable thing you can do on an unseen poem, because it shows you understand the poem as a journey rather than a pile of quotations.\n\nThe turning point is often called the **volta** (Italian for 'turn'). The term comes from the **sonnet**, a fourteen-line poem. In a **Petrarchan sonnet** the first eight lines (the **octave**) set up a problem or feeling and the last six (the **sestet**) turn to answer, question or reverse it. But any poem can have a shift. Look for:\n\n- **Turn words**: *but, yet, still, now, until, and then, however*.\n- A change of **tense** (past to present), **pronoun** (I to we, you to I) or **tone** (calm to angry, sad to hopeful).\n- A change of **sound** or **rhythm**: shorter lines, a sudden question, a different stanza length.\n- A move in **focus**: from small to big, near to far, outside to inside.\n\n**Structure** means how the poem is put together and how it develops: the order of ideas, where it begins and ends, stanza breaks, the shift. **Form** means the type and shape of the poem: sonnet, ballad, free verse, its rhyme scheme and **metre** (the pattern of stressed and unstressed syllables). Useful structural terms:\n\n- **Enjambment**: a sentence running over the end of a line, creating flow, surprise or a sense of something spilling over.\n- **Caesura**: a pause in the middle of a line, usually from punctuation, which can slow us down or create a sense of hesitation or stillness.\n- **Refrain** or **repetition**: a line or phrase that returns, often changing meaning each time.\n- **Cyclical structure**: the ending returns to the beginning.\n\nIn Christina Rossetti's 'Remember', the octave repeats the command 'Remember me'; then 'Yet' at line 9 turns the poem around, and by the end the speaker would rather be forgotten than make her loved one sad. Spot that and you have the spine of your whole talk.",
      diagram:
        '<svg viewBox="0 0 340 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A Petrarchan sonnet shown as fourteen bars: eight lines of octave, then a volta, then six lines of sestet"><text x="96" y="28" font-size="12" font-weight="bold" text-anchor="middle" fill="#1e3a8a">OCTAVE (lines 1–8)</text><text x="250" y="28" font-size="12" font-weight="bold" text-anchor="middle" fill="#14532d">SESTET (9–14)</text><rect x="10" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="32" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="54" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="76" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="98" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="120" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="142" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="164" y="38" width="18" height="40" rx="3" fill="#93c5fd"/><rect x="186" y="38" width="18" height="40" rx="3" fill="#86efac"/><rect x="208" y="38" width="18" height="40" rx="3" fill="#86efac"/><rect x="230" y="38" width="18" height="40" rx="3" fill="#86efac"/><rect x="252" y="38" width="18" height="40" rx="3" fill="#86efac"/><rect x="274" y="38" width="18" height="40" rx="3" fill="#86efac"/><rect x="296" y="38" width="18" height="40" rx="3" fill="#86efac"/><line x1="184" y1="34" x2="184" y2="96" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/><text x="184" y="110" font-size="12" font-weight="bold" text-anchor="middle" fill="#dc2626">VOLTA: Yet…</text><text x="96" y="130" font-size="11" text-anchor="middle" fill="#1e3a8a">asks: remember me</text><text x="250" y="130" font-size="11" text-anchor="middle" fill="#14532d">frees: forget and smile</text></svg>',
      diagramCaption:
        "Rossetti's 'Remember' as a shape: eight lines asking to be remembered, a turn at 'Yet', six lines releasing the loved one.",
      passage: {
        title: "Remember",
        source: "Christina Rossetti (1830–1894), written 1849, published 1862",
        text:
          "Remember me when I am gone away,\nGone far away into the silent land;\nWhen you can no more hold me by the hand,\nNor I half turn to go yet turning stay.\nRemember me when no more day by day\nYou tell me of our future that you planned:\nOnly remember me; you understand\nIt will be late to counsel then or pray.\nYet if you should forget me for a while\nAnd afterwards remember, do not grieve:\nFor if the darkness and corruption leave\nA vestige of the thoughts that once I had,\nBetter by far you should forget and smile\nThan that you should remember and be sad.",
        note: "counsel = give advice; corruption = decay; vestige = a small trace of something that has almost gone.",
      },
      keyPoints: [
        "Find the shift first: it gives your talk a shape (before → turn → after).",
        "Turn words (but, yet, now), tense changes and tone changes signal a volta.",
        "Structure = how the poem develops; form = what kind of poem it is and its patterns.",
        "Always say WHY the shift matters, not just where it is.",
      ],
      thinkDeeper:
        "Rossetti's speaker begins by commanding 'Remember me' and ends by saying it is 'Better by far you should forget'. Is the ending a defeat for the speaker or a victory? Argue one side using a specific word from the sestet.",
      discovery: {
        problem:
          "Read 'Remember' and put your finger on the exact word where the poem changes direction. Then sum up the first eight lines in three words and the last six lines in three words.",
        idea:
          "The turn comes at 'Yet' (line 9). Before it: 'please remember me'. After it: 'forget, but be happy'. Summing up each half in three words is a quick way to build a structural point for a talk: 'The poem moves from a plea to be remembered to a selfless release, and the volta at \"Yet\" is where love becomes less about the speaker and more about the person left behind.'",
      },
    },
    {
      id: "building-a-thesis",
      heading: "From notes to a big idea: building your thesis",
      body:
        "A **thesis** (or **overview**) is a one- or two-sentence argument about what the poem is *really* about and how it gets there. It is the most important sentence in your talk, because every later point should prove it.\n\nA weak overview **retells**: *'This poem is about a caged bird.'* A strong overview **interprets**: *'On the surface, Dunbar's \"Sympathy\" describes a trapped bird, but the speaker's insistent \"I know\" suggests the cage is a metaphor for his own lack of freedom, and the poem turns the bird's song from a sound of joy into a desperate prayer.'*\n\nA reliable formula is **'On the surface… but really…'**:\n\n- *On the surface* = your gist from the first read.\n- *But really* = the deeper idea you found on the second read (often linked to the shift).\n- Add *and the poet shows this through…* if you want to preview your three points.\n\nOther strong thesis starters:\n\n- *'This poem explores the tension between… and…'*\n- *'Although the poem appears to be about…, it is really a poem about…'*\n- *'The poem moves from… to…, suggesting that…'*\n\nKeep the thesis **arguable** (someone could disagree) and **tentative** where it should be: 'suggests', 'seems to', 'perhaps'. Return to it in your conclusion, ideally adding something you have learned along the way, so the talk feels like a journey rather than a list.\n\nBig ideas in poems are usually about universal human experiences: **identity, belonging, memory, loss, freedom, nature, love, time, change**. If you can connect the poem to one of these, you have the beginnings of a thesis.",
      keyPoints: [
        "A thesis interprets; a summary retells.",
        "Formula: On the surface… but really… and the poet shows this through…",
        "Every point in the talk should prove the thesis; the conclusion should return to it.",
      ],
      thinkDeeper:
        "Can a poem have two equally good theses? Try writing two different 'On the surface… but really…' sentences for 'Adlestrop'. Which would be easier to prove with evidence in four minutes, and why does that matter?",
      discovery: {
        problem:
          "Here are three openings to a talk on 'Sympathy'. Rank them from weakest to strongest before reading on. (A) 'This poem is about a bird in a cage that wants to get out.' (B) 'Dunbar uses lots of techniques like repetition, imagery and exclamation marks.' (C) 'Dunbar's speaker claims to know exactly how a caged bird feels, and by the end its song has become a prayer for freedom, suggesting the poem is really about human suffering.'",
        idea:
          "C is strongest: it makes an arguable claim, notices the shift (song becomes prayer) and points to the deeper meaning. A merely retells. B is the most tempting trap — it sounds technical but says nothing about meaning; listing techniques is not an argument. A good thesis tells the listener what you are going to prove.",
      },
    },
    {
      id: "planning-the-talk",
      heading: "Planning a 3–5 minute talk under time pressure",
      body:
        "You may get anything from ten minutes to a full lesson to prepare. Whatever the time, divide it roughly like this: **first read and gist** (10%), **second read and annotation** (40%), **choosing points and writing a cue card** (35%), **a whispered rehearsal of your opening and ending** (15%).\n\nA reliable structure for the talk itself:\n\n- **1. Overview / thesis (about 30 seconds)**: title, poet if known, gist, then your 'on the surface… but really…' sentence.\n- **2. Point on language (about 1 minute)**: zoom in on one or two words or images. Quote, name the technique, explore connotations and effect.\n- **3. Point on structure (about 1 minute)**: the shift, the opening and ending, enjambment, caesura, repetition, how the poem develops.\n- **4. Point on form (about 45 seconds)**: rhyme, rhythm, stanza shape, the type of poem, and why the poet might have chosen it.\n- **5. Personal response (about 30 seconds)**: what affected you, what you found surprising or difficult, a line you keep thinking about, and *why*.\n- **6. Conclusion (about 15 seconds)**: return to your thesis and add one final thought.\n\nEach point should be a mini **PEEL** chain: **P**oint (the claim), **E**vidence (a short quotation, spoken smoothly), **E**xplanation (technique, connotation, effect on the listener), **L**ink back to the thesis.\n\nYour notes should be **brief**: keywords, short quotations and arrows on a single card or the annotated poem itself. A full script tempts you to read aloud with your head down, which flattens your voice and loses marks for delivery. Many students find a three-column cue card useful: *point | quotation | effect word*.\n\nIn total, a strong four-minute talk is only about 500–600 spoken words. You do not need to say everything about the poem. **Depth beats breadth**: three points explored properly will always beat ten techniques name-checked.",
      diagram:
        '<svg viewBox="0 0 340 125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A four-minute talk as a timeline: thesis, language, structure, form, personal response and conclusion"><text x="10" y="28" font-size="11" fill="#334155">0:00</text><text x="90" y="28" font-size="11" text-anchor="middle" fill="#334155">1:00</text><text x="170" y="28" font-size="11" text-anchor="middle" fill="#334155">2:00</text><text x="250" y="28" font-size="11" text-anchor="middle" fill="#334155">3:00</text><text x="330" y="28" font-size="11" text-anchor="end" fill="#334155">4:00</text><rect x="10" y="36" width="40" height="26" fill="#c4b5fd"/><rect x="50" y="36" width="80" height="26" fill="#93c5fd"/><rect x="130" y="36" width="80" height="26" fill="#fcd34d"/><rect x="210" y="36" width="60" height="26" fill="#fda4af"/><rect x="270" y="36" width="40" height="26" fill="#86efac"/><rect x="310" y="36" width="20" height="26" fill="#cbd5e1"/><text x="90" y="54" font-size="11" text-anchor="middle" fill="#1e3a8a">Language</text><text x="170" y="54" font-size="11" text-anchor="middle" fill="#78350f">Structure</text><text x="240" y="54" font-size="11" text-anchor="middle" fill="#881337">Form</text><text x="30" y="80" font-size="11" text-anchor="middle" fill="#4c1d95">Thesis</text><text x="290" y="80" font-size="11" text-anchor="middle" fill="#14532d">Personal</text><text x="322" y="96" font-size="11" text-anchor="end" fill="#334155">Conclusion</text><text x="170" y="116" font-size="11" text-anchor="middle" fill="#334155">Three developed points are the heart of the talk</text></svg>',
      diagramCaption:
        "A four-minute talk: a quick thesis, three developed points, a personal response and a short conclusion that returns to the big idea.",
      passage: {
        title: "The Lake Isle of Innisfree",
        source: "W. B. Yeats (1865–1939), published 1890",
        text:
          "I will arise and go now, and go to Innisfree,\nAnd a small cabin build there, of clay and wattles made;\nNine bean-rows will I have there, a hive for the honey-bee,\nAnd live alone in the bee-loud glade.\n\nAnd I shall have some peace there, for peace comes dropping slow,\nDropping from the veils of the morning to where the cricket sings;\nThere midnight's all a glimmer, and noon a purple glow,\nAnd evening full of the linnet's wings.\n\nI will arise and go now, for always night and day\nI hear lake water lapping with low sounds by the shore;\nWhile I stand on the roadway, or on the pavements grey,\nI hear it in the deep heart's core.",
        note:
          "Innisfree = a small uninhabited island on Lough Gill, County Sligo, Ireland; wattles = woven sticks used for walls; glade = an open space in a wood; linnet = a small songbird.",
      },
      keyPoints: [
        "Structure: thesis → language → structure → form → personal response → conclusion.",
        "Each point is a PEEL chain that links back to the thesis.",
        "Brief notes, not a script: keywords, short quotations, effect words.",
        "About 500–600 words fills four minutes; depth beats breadth.",
      ],
      thinkDeeper:
        "If you only had time for ONE developed point on 'The Lake Isle of Innisfree', which moment would you choose and why? What would you lose by leaving out the other two?",
    },
    {
      id: "oracy-skills",
      heading: "Sounding like a critic: oracy skills",
      body:
        "**Oracy** means the ability to express yourself well in speech. In a spoken analysis, *how* you say it is assessed alongside *what* you say, so treat your voice as a tool.\n\n**Signposting** phrases tell the listener where you are in the talk, which makes you sound organised and confident:\n\n- *'My first point focuses on…'* / *'Moving on to structure…'* / *'Finally…'*\n- *'This links back to my overall idea that…'*\n- *'Perhaps the most striking moment comes in the last stanza…'*\n\n**Tentative language** shows you know poems can mean more than one thing. Examiners reward it because it sounds thoughtful, not unsure:\n\n- *'This could suggest…', 'Perhaps the poet is implying…', 'One interpretation is…; however, another might be…', 'It seems to me that…'*\n\n**Quoting aloud smoothly**: in writing you use quotation marks; in speech you need your voice to do that job. Slow down slightly, give the quotation a little emphasis, and **embed** it in your sentence: *'The bird's song is \"not a carol of joy or glee\" but a prayer.'* Avoid saying 'quote… unquote', and keep quotations short — a few words, not whole stanzas.\n\n**Delivery**:\n\n- **Pace**: aim for a calm, steady speed, slightly slower than chatting. Nerves make everyone speed up.\n- **Pausing**: pause after your thesis and before your conclusion. A pause signals 'this matters' and gives you thinking time.\n- **Emphasis and intonation**: lift your voice on key words; let it fall at the end of a point so it sounds finished.\n- **Eye contact**: look up at the end of each sentence. Glance at notes, then speak to the person.\n- **Brief notes, not a script**: hold a cue card, not an essay.\n\nAvoid **fillers** ('um', 'like', 'basically', 'kind of'). Replace them with a silent pause: silence sounds confident; filler sounds panicked.",
      keyPoints: [
        "Signpost so the listener always knows where you are.",
        "Tentative language ('could suggest', 'perhaps') sounds thoughtful, not weak.",
        "Embed short quotations and slow down slightly to 'voice' the quotation marks.",
        "Pace, pause, emphasis, eye contact — and swap fillers for silence.",
      ],
      thinkDeeper:
        "Is there a danger of being TOO tentative? Say the sentence 'It could maybe perhaps suggest that the bird might possibly be sad' aloud. When does tentative language become vague, and how would you fix it?",
      discovery: {
        problem:
          "Say this sentence aloud twice: \"The speaker says the birds were 'farther and farther' which shows distance.\" First read it at normal speed with no pauses. Then read it with a tiny pause before the quotation and a slightly slower, warmer voice on 'farther and farther'. Which version sounds more like analysis?",
        idea:
          "The second version lets the listener HEAR the quotation, and slowing down actually performs the meaning — the words seem to drift away. In speech, your voice replaces punctuation: pace and pausing show what is quoted and what matters. The sentence itself also needs upgrading: 'shows distance' is thin. Try: 'The repetition of \"farther and farther\" makes the birdsong ripple outwards, so one small moment seems to expand across two whole counties.'",
      },
    },
    {
      id: "follow-up-questions",
      heading: "Handling follow-up questions",
      body:
        "After your talk, the teacher will often ask one or two **follow-up questions**. These are not traps. They are a chance to show you can **think on your feet**, **extend** an idea and **consider alternatives**, and they can lift your mark significantly.\n\nCommon types of follow-up question:\n\n- **Clarify**: *'What did you mean when you said the tone was \"uneasy\"?'*\n- **Extend**: *'Is there anywhere else in the poem where that idea appears?'*\n- **Challenge**: *'Could someone argue the ending is actually hopeful?'*\n- **Evaluate**: *'Which technique do you think is most effective, and why?'*\n- **Connect**: *'Does this remind you of any other poem you have studied?'*\n\nA calm routine for answering:\n\n- **Pause** for two or three seconds. It is fine to say *'That's an interesting question — let me look at the poem again.'*\n- **Return to the text**: look for a word or line that helps. Evidence turns a guess into an answer.\n- **Answer directly** in your first sentence, then explain.\n- If challenged, **consider the alternative fairly** before deciding: *'I can see that reading, because…; however, I still think…, because…'* Changing your mind with a good reason is a strength, not a weakness.\n- If you genuinely don't know, **think aloud**: *'I hadn't considered that. My first thought is…'* Never just say 'I don't know' and stop.\n\nKeep answers focused: usually 20–60 seconds. Rambling can undo a good answer.",
      keyPoints: [
        "Follow-up questions are a chance to show flexible thinking, not a trap.",
        "Pause, go back to the poem, answer directly, then explain with evidence.",
        "Weigh an alternative reading fairly before deciding where you stand.",
      ],
      thinkDeeper:
        "A teacher asks: 'You said \"Adlestrop\" is peaceful. It was published after Edward Thomas died in the First World War. Does that change your reading?' How could you answer in a way that keeps your original idea but deepens it?",
      discovery: {
        problem:
          "Imagine you have just argued that 'The Lake Isle of Innisfree' is a happy poem about escaping to nature. Your teacher asks: 'Is the speaker actually ever going to go?' Take ten seconds, look at the last stanza, and answer in two sentences.",
        idea:
          "The last stanza reveals he is standing 'on the roadway, or on the pavements grey' — he is in a grey city, and Innisfree exists only in his 'deep heart's core'. A strong answer adjusts the original thesis rather than abandoning it: 'Perhaps not — the poem is more about longing than escape. The repeated \"I will arise and go now\" sounds determined, but the grey pavements suggest Innisfree may stay a dream he carries inside him.' Going back to the text gave you the answer.",
      },
    },
    {
      id: "assessment-criteria",
      heading: "What earns top marks: the assessment criteria",
      body:
        "Spoken analyses are usually judged on five things. Knowing them helps you plan a talk that hits every one:\n\n- **Understanding**: do you grasp what the poem is about, including its deeper meaning, not just the surface?\n- **Analysis**: do you explain *how* language, structure and form create meaning and effects, zooming in on words and exploring connotations?\n- **Terminology**: do you use accurate subject vocabulary (metaphor, caesura, volta, enjambment, tone) naturally and correctly, *as part of* your explanation?\n- **Personal response**: do you offer your own engaged, thoughtful view, including alternative interpretations and evaluation of how effective the poem is?\n- **Delivery**: are you clear, fluent, well-paced and organised, with signposting, eye contact and brief notes rather than a script?\n\nThink of analysis as a **ladder**:\n\n- **Retells**: 'The bird is in a cage and it sings.'\n- **Explains**: 'The cage shows the bird is trapped and unhappy.'\n- **Analyses**: 'The phrase \"cruel bars\" gives the cage a cruelty of its own, as if the prison itself is deliberately causing pain.'\n- **Evaluates**: 'Ending each stanza with a variation of \"I know\" is powerful because the speaker's certainty grows, so by the final line we realise he knows from experience — which turns a nature poem into a protest.'\n\nTop answers spend most of their time on the top two rungs. They also show **personal response** that goes beyond 'I liked it': *'What struck me most was…', 'I found the ending unsettling because…', 'At first I read it as…, but now I think…'*.",
      diagram:
        '<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The analysis ladder: retells, explains, analyses, evaluates, each step higher than the last"><text x="10" y="22" font-size="13" font-weight="bold" fill="#334155">The analysis ladder</text><rect x="10" y="130" width="75" height="30" rx="4" fill="#e2e8f0" stroke="#94a3b8"/><text x="47" y="144" font-size="11" font-weight="bold" text-anchor="middle" fill="#334155">RETELLS</text><text x="47" y="156" font-size="11" text-anchor="middle" fill="#334155">what</text><rect x="90" y="100" width="75" height="60" rx="4" fill="#dbeafe" stroke="#3b82f6"/><text x="127" y="116" font-size="11" font-weight="bold" text-anchor="middle" fill="#1e3a8a">EXPLAINS</text><text x="127" y="130" font-size="11" text-anchor="middle" fill="#1e3a8a">what it</text><text x="127" y="143" font-size="11" text-anchor="middle" fill="#1e3a8a">means</text><rect x="170" y="70" width="75" height="90" rx="4" fill="#fef3c7" stroke="#f59e0b"/><text x="207" y="86" font-size="11" font-weight="bold" text-anchor="middle" fill="#92400e">ANALYSES</text><text x="207" y="100" font-size="11" text-anchor="middle" fill="#92400e">how and</text><text x="207" y="113" font-size="11" text-anchor="middle" fill="#92400e">why</text><rect x="250" y="40" width="82" height="120" rx="4" fill="#dcfce7" stroke="#22c55e"/><text x="291" y="56" font-size="11" font-weight="bold" text-anchor="middle" fill="#14532d">EVALUATES</text><text x="291" y="70" font-size="11" text-anchor="middle" fill="#14532d">how well,</text><text x="291" y="83" font-size="11" text-anchor="middle" fill="#14532d">other</text><text x="291" y="96" font-size="11" text-anchor="middle" fill="#14532d">readings</text></svg>',
      diagramCaption:
        "Climb the ladder: top spoken analyses spend most of their time analysing and evaluating, not retelling.",
      keyPoints: [
        "Five criteria: understanding, analysis, terminology, personal response, delivery.",
        "Terminology is only rewarded when it is used to explain an effect.",
        "Climb the ladder: retell → explain → analyse → evaluate.",
        "Personal response = your reasoned view, not just 'I liked it'.",
      ],
      thinkDeeper:
        "A student uses ten technical terms correctly but never says what any of them do. Another uses only three terms but explores each one deeply. Which talk deserves the higher mark for analysis, and which criterion might the first student still score well on?",
    },
  ],

  passages: [
    {
      id: "adlestrop",
      title: "Adlestrop",
      source: "Edward Thomas (1878–1917), written 1915, published 1917",
      text:
        "Yes. I remember Adlestrop—\nThe name, because one afternoon\nOf heat the express-train drew up there\nUnwontedly. It was late June.\n\nThe steam hissed. Someone cleared his throat.\nNo one left and no one came\nOn the bare platform. What I saw\nWas Adlestrop—only the name\n\nAnd willows, willow-herb, and grass,\nAnd meadowsweet, and haycocks dry,\nNo whit less still and lonely fair\nThan the high cloudlets in the sky.\n\nAnd for that minute a blackbird sang\nClose by, and round him, mistier,\nFarther and farther, all the birds\nOf Oxfordshire and Gloucestershire.",
      note:
        "Thomas's train stopped at Adlestrop station, a tiny village station near the Oxfordshire–Gloucestershire border, on 24 June 1914, about six weeks before Britain entered the First World War. Thomas was killed at the Battle of Arras in April 1917. unwontedly = unusually; haycocks = heaps of hay; no whit less = not one bit less.",
    },
    {
      id: "innisfree",
      title: "The Lake Isle of Innisfree",
      source: "W. B. Yeats (1865–1939), published 1890",
      text:
        "I will arise and go now, and go to Innisfree,\nAnd a small cabin build there, of clay and wattles made;\nNine bean-rows will I have there, a hive for the honey-bee,\nAnd live alone in the bee-loud glade.\n\nAnd I shall have some peace there, for peace comes dropping slow,\nDropping from the veils of the morning to where the cricket sings;\nThere midnight's all a glimmer, and noon a purple glow,\nAnd evening full of the linnet's wings.\n\nI will arise and go now, for always night and day\nI hear lake water lapping with low sounds by the shore;\nWhile I stand on the roadway, or on the pavements grey,\nI hear it in the deep heart's core.",
      note:
        "Yeats, an Irish poet, wrote this while living in London, homesick for the countryside of County Sligo where he spent childhood holidays. Innisfree is a small island on Lough Gill. wattles = woven sticks; glade = clearing in a wood; linnet = a small songbird.",
    },
    {
      id: "sympathy",
      title: "Sympathy",
      source: "Paul Laurence Dunbar (1872–1906), published 1899",
      text:
        "I know what the caged bird feels, alas!\n   When the sun is bright on the upland slopes;\nWhen the wind stirs soft through the springing grass,\n   And the river flows like a stream of glass;\n      When the first bird sings and the first bud opes,\nAnd the faint perfume from its chalice steals—\nI know what the caged bird feels!\n\nI know why the caged bird beats his wing\n   Till its blood is red on the cruel bars;\nFor he must fly back to his perch and cling\nWhen he fain would be on the bough a-swing;\n   And a pain still throbs in the old, old scars\nAnd they pulse again with a keener sting—\nI know why he beats his wing!\n\nI know why the caged bird sings, ah me,\n   When his wing is bruised and his bosom sore,—\nWhen he beats his bars and he would be free;\nIt is not a carol of joy or glee,\n   But a prayer that he sends from his heart's deep core,\nBut a plea, that upward to Heaven he flings—\nI know why the caged bird sings!",
      note:
        "Dunbar was one of the first African American poets to win a national reputation in the USA; his parents had been enslaved in Kentucky. opes = opens; chalice = cup (here the cup-shaped flower); fain would = would gladly; keener = sharper.",
    },
    {
      id: "hope",
      title: "\"Hope\" is the thing with feathers",
      source: "Emily Dickinson (1830–1886), written c. 1861, published after her death",
      text:
        "\"Hope\" is the thing with feathers -\nThat perches in the soul -\nAnd sings the tune without the words -\nAnd never stops - at all -\n\nAnd sweetest - in the Gale - is heard -\nAnd sore must be the storm -\nThat could abash the little Bird\nThat kept so many warm -\n\nI've heard it in the chillest land -\nAnd on the strangest Sea -\nYet - never - in Extremity,\nIt asked a crumb - of me.",
      note:
        "Dickinson's poems have no titles of their own; they are known by their first lines. abash = embarrass, make lose confidence; Extremity = the most extreme danger or need.",
    },
    {
      id: "remember",
      title: "Remember",
      source: "Christina Rossetti (1830–1894), written 1849, published 1862",
      text:
        "Remember me when I am gone away,\nGone far away into the silent land;\nWhen you can no more hold me by the hand,\nNor I half turn to go yet turning stay.\nRemember me when no more day by day\nYou tell me of our future that you planned:\nOnly remember me; you understand\nIt will be late to counsel then or pray.\nYet if you should forget me for a while\nAnd afterwards remember, do not grieve:\nFor if the darkness and corruption leave\nA vestige of the thoughts that once I had,\nBetter by far you should forget and smile\nThan that you should remember and be sad.",
      note:
        "A Petrarchan sonnet: an octave (lines 1–8) and a sestet (lines 9–14), with the volta at 'Yet'. counsel = advise; corruption = decay; vestige = a last trace.",
    },
  ],

  quoteBank: [
    {
      quote: "What I saw / Was Adlestrop—only the name",
      source: "Edward Thomas, 'Adlestrop', stanza 2",
      analysis:
        "The enjambment holds us on 'What I saw' before delivering an anticlimax: 'only the name'. The word 'only' sounds disappointed, yet the next stanza fills up with flowers, trees and sky, so the poem proves 'only' wrong — what seemed empty was full of life.",
      themes: ["noticing", "stillness", "memory"],
    },
    {
      quote: "The steam hissed. Someone cleared his throat.",
      source: "Edward Thomas, 'Adlestrop', stanza 2",
      analysis:
        "Two short sentences split by a full-stop caesura isolate each tiny sound. The anonymous 'Someone' and the hush around it make the silence almost audible, building the stillness that the blackbird's song later breaks.",
      themes: ["silence", "stillness"],
    },
    {
      quote: "Farther and farther, all the birds / Of Oxfordshire and Gloucestershire.",
      source: "Edward Thomas, 'Adlestrop', final stanza",
      analysis:
        "The repetition of 'farther' and the long, rolling county names make the birdsong ripple outward from one blackbird to two whole counties. Structurally the poem's focus expands from a single platform to the whole landscape, suggesting how one ordinary minute can open into something vast.",
      themes: ["nature", "expansion", "England"],
    },
    {
      quote: "And live alone in the bee-loud glade.",
      source: "W. B. Yeats, 'The Lake Isle of Innisfree', stanza 1",
      analysis:
        "The compound adjective 'bee-loud' fuses sight and sound, so the clearing seems alive and humming. The short final line slows us down, and 'alone' shows the speaker wants solitude, not loneliness: a simple life close to nature.",
      themes: ["nature", "escape", "peace"],
    },
    {
      quote: "While I stand on the roadway, or on the pavements grey,",
      source: "W. B. Yeats, 'The Lake Isle of Innisfree', stanza 3",
      analysis:
        "This is the poem's shift: after two stanzas of imagined island life we discover the speaker is standing in a city. The inverted adjective in 'pavements grey' places the dull colour last for emphasis, contrasting with the 'purple glow' of Innisfree.",
      themes: ["city versus nature", "longing", "home"],
    },
    {
      quote: "I hear it in the deep heart's core.",
      source: "W. B. Yeats, 'The Lake Isle of Innisfree', final line",
      analysis:
        "Three heavy stressed syllables together ('deep heart's core') slow the line to a steady, sincere ending. Innisfree has moved from a place on a map to a place inside him: the poem is as much about longing and memory as about escape.",
      themes: ["longing", "identity", "home"],
    },
    {
      quote: "Till its blood is red on the cruel bars;",
      source: "Paul Laurence Dunbar, 'Sympathy', stanza 2",
      analysis:
        "Calling the bars 'cruel' gives the cage an intention to hurt, as if the prison itself is to blame. The shocking image of blood shows the bird would rather injure itself than accept captivity, which makes its desire for freedom feel desperate and heroic.",
      themes: ["freedom", "suffering", "oppression"],
    },
    {
      quote: "It is not a carol of joy or glee, / But a prayer that he sends from his heart's deep core,",
      source: "Paul Laurence Dunbar, 'Sympathy', stanza 3",
      analysis:
        "The poem's key contrast: listeners assume a singing bird is happy, but the speaker insists its song is a 'prayer'. This reverses our expectations and invites us to hear the suffering behind any performance of cheerfulness, including human ones.",
      themes: ["suffering", "faith", "freedom"],
    },
    {
      quote: "\"Hope\" is the thing with feathers - / That perches in the soul -",
      source: "Emily Dickinson, '\"Hope\" is the thing with feathers', stanza 1",
      analysis:
        "An extended metaphor turns an abstract feeling into a small bird living inside us. 'Perches' suggests hope is light and ready to fly, yet settled; the dashes create pauses that make the definition feel thoughtful and personal rather than a dictionary statement.",
      themes: ["hope", "resilience"],
    },
    {
      quote: "Yet - never - in Extremity, / It asked a crumb - of me.",
      source: "Emily Dickinson, '\"Hope\" is the thing with feathers', final stanza",
      analysis:
        "The turn word 'Yet' and the dashes around 'never' slow the poem to a near whisper. 'A crumb' is the tiniest possible payment, emphasising that hope gives everything and asks nothing back — the poem ends in quiet gratitude.",
      themes: ["hope", "gratitude"],
    },
    {
      quote: "Yet if you should forget me for a while / And afterwards remember, do not grieve:",
      source: "Christina Rossetti, 'Remember', lines 9–10 (the volta)",
      analysis:
        "The volta at 'Yet' turns the sonnet from commands to be remembered into gentle permission to forget. The conditional 'if you should' softens the tone, showing the speaker's love becoming selfless.",
      themes: ["love", "death", "memory"],
    },
    {
      quote: "Better by far you should forget and smile / Than that you should remember and be sad.",
      source: "Christina Rossetti, 'Remember', lines 13–14",
      analysis:
        "Antithesis balances 'forget and smile' against 'remember and be sad'. Ending on 'sad' leaves a lingering ache even as the speaker chooses her loved one's happiness over her own memory.",
      themes: ["love", "loss", "selflessness"],
    },
    {
      quote: "On the surface, the poem describes…, but really it explores…",
      source: "Model spoken thesis frame",
      analysis:
        "A ready-made shape for an overview: the first half shows you understand the literal meaning, the second half shows interpretation. Saying it in your first thirty seconds tells the listener exactly what your talk will prove.",
      themes: ["thesis", "planning"],
    },
    {
      quote: "This could suggest…; however, another reading might be…",
      source: "Model spoken phrase for tentative, alternative interpretation",
      analysis:
        "Tentative language signals that you know poems can hold more than one meaning, and offering a second reading is a hallmark of top-band analysis. Always finish by saying which reading you find more convincing and why.",
      themes: ["interpretation", "personal response"],
    },
  ],

  modelWriting: [
    {
      title: "Full spoken analysis transcript: 'Adlestrop' (about 4 minutes)",
      task: "Give a 3–5 minute spoken analysis of 'Adlestrop' by Edward Thomas, an unseen poem.",
      text:
        "Edward Thomas's 'Adlestrop' describes a moment when an express train stops unexpectedly at a tiny country station on a hot June afternoon. On the surface, almost nothing happens. But I think the poem is really about how a single ordinary minute can become precious in memory — and how stillness, if we pay attention, can open out into something much bigger. [pause]\n\nMy first point is about language, and especially the word 'only' in 'only the name'. At first the speaker seems almost disappointed: all he sees is the station sign, and the platform is 'bare', which suggests emptiness, even loneliness. But the next stanza suddenly fills up with a list: 'willows, willow-herb, and grass, / And meadowsweet, and haycocks dry'. The repeated 'and' — polysyndeton — makes it feel as if his eyes are slowly noticing more and more, so that 'only' turns out to be wrong. What looked empty is actually full of life. That links to my idea that this is a poem about learning to notice.\n\nMoving on to structure, there is a really clear shift in the final stanza. The first three stanzas are full of silence. The caesura in 'The steam hissed. Someone cleared his throat.' breaks the line into tiny separate sounds, as though we are straining to hear anything at all. Then the last stanza begins 'And for that minute a blackbird sang', and the poem opens out. 'Farther and farther, all the birds / Of Oxfordshire and Gloucestershire' — the repetition and those long, rolling county names make the sound ripple outwards, from one blackbird 'close by' to two whole counties. So the structure moves from small to vast, and from silence to song.\n\nMy third point is about form. The poem is written in four neat quatrains, with a rhyme or half-rhyme on the second and fourth lines, and a gentle, conversational rhythm. It even begins with 'Yes', as if the speaker is answering someone who has asked him about the place. That makes it feel like an honest memory being shared, not a grand performance, which suits such a quiet moment. Interestingly, the enjambment from 'drew up there' to 'Unwontedly' breaks that calm, so the line itself stops unexpectedly, just like the train.\n\nPersonally, what struck me most is that a poem made almost entirely of stillness left me feeling peaceful and slightly sad at the same time. When I learned that the train stopped in June 1914, only weeks before the First World War, and that Thomas was killed in 1917, the poem changed for me. The blackbird's song could be read as the last moment of a peaceful England. I'm not sure Thomas meant that when he first noticed the birds, but I think it is part of why the poem still moves people.\n\nSo, to conclude: 'Adlestrop' takes a minute in which nothing happens and, through its listing, its shift from silence to song, and its gentle form, shows how much can be found in an ordinary moment — and perhaps how precious such moments become once they are gone.",
      annotations: [
        "Opens with gist, then an 'On the surface… but really…' thesis within 30 seconds.",
        "Clear signposting: 'My first point', 'Moving on to structure', 'My third point', 'So, to conclude'.",
        "Each point zooms in on short, embedded quotations and explains effect (e.g. 'only' proved wrong by the list).",
        "Terminology (polysyndeton, caesura, enjambment, quatrain) is always attached to an effect.",
        "Personal response is genuine and tentative, uses context as a bonus ('I'm not sure Thomas meant that…') rather than the main point.",
        "The conclusion returns to the thesis but adds a final thought, so the talk feels like a journey. About 500 words: roughly four minutes at a calm pace.",
      ],
    },
    {
      title: "Cue card (brief notes) for a talk on 'The Lake Isle of Innisfree'",
      task: "Prepare brief notes, not a script, for a 4-minute spoken analysis of Yeats's 'The Lake Isle of Innisfree'.",
      text:
        "THESIS: longs for peace of nature → but stuck in grey city → Innisfree = place in the HEART, not just on a map\n\n1 LANGUAGE\n• 'bee-loud glade' → compound adj. → humming, alive, sound + sight\n• 'peace comes dropping slow' → peace like dew/rain → gentle, can't be rushed\n• 'midnight's all a glimmer, and noon a purple glow' → magical light, dreamlike\n\n2 STRUCTURE\n• 'I will arise and go now' ×2 → determined (echo of prodigal son, Bible?)\n• SHIFT st.3: 'pavements grey' → he's in the CITY! contrast purple / grey\n• future tense 'will' → it's a dream, not real yet\n\n3 FORM\n• 3 quatrains, ABAB rhyme → steady, calm\n• long lines + short 4th line → like waves rolling in, then settling\n• 'lake water lapping with low sounds' → L alliteration = soft waves\n\nME: last line 'deep heart's core' — 3 heavy stresses → sincere. Made me think of a place I miss.\n\nEND: island real, but the peace he wants is inside him → longing > escape",
      annotations: [
        "Fits on one card: keywords, arrows and short quotations only, so the speaker has to look up and talk.",
        "Organised under the three points of the talk, each with two or three pieces of evidence to choose from.",
        "Effect words ('humming', 'gentle', 'sincere') are written next to every quotation, so analysis is ready to say.",
        "A question mark ('Bible?') reminds the speaker to offer the allusion tentatively.",
        "Opening and ending are noted in full ideas so the talk starts and finishes confidently.",
      ],
    },
    {
      title: "Handling follow-up questions: 'Sympathy' (transcript)",
      task: "After a spoken analysis of Dunbar's 'Sympathy', answer the teacher's follow-up questions.",
      text:
        "TEACHER: You argued that the poem is about suffering. Could someone read it as hopeful?\n\nSTUDENT: That's an interesting question — let me look at the last stanza again. [pause] Yes, I can see a hopeful reading. The bird's song is 'a prayer' and 'a plea, that upward to Heaven he flings', and 'upward' suggests reaching towards something better. The fact that he still prays means he hasn't given up. However, I still think the main tone is pain, because the prayer comes from a wing that is 'bruised' and a 'bosom sore', and the poem never shows the cage opening. So perhaps the hope is real but fragile: the bird can still sing, but only about wanting to be free.\n\nTEACHER: Which technique do you think is most effective, and why?\n\nSTUDENT: For me it's the refrain at the end of each stanza, because it changes. First it's 'I know what the caged bird feels', then 'I know why he beats his wing', and finally 'I know why the caged bird sings'. It moves from feeling, to action, to expression, so the poem builds like a crescendo. And the repeated 'I know' makes me realise the speaker isn't guessing — he knows from his own experience. That's what turns it from a poem about a bird into a poem about people.",
      annotations: [
        "Buys thinking time politely and goes straight back to the text.",
        "Takes the alternative reading seriously, supports it with evidence ('upward'), then weighs it against counter-evidence.",
        "Reaches a nuanced final view ('real but fragile') instead of simply defending or abandoning the original point.",
        "The evaluation answer chooses ONE technique and justifies it with a clear pattern across the poem.",
        "Answers are 30–50 seconds each: focused, not rambling.",
      ],
    },
    {
      title: "Opening and personal response: '\"Hope\" is the thing with feathers'",
      task: "Write and practise the first 30 seconds and the personal response section of a spoken analysis of Dickinson's poem.",
      text:
        "OPENING: Emily Dickinson's '\"Hope\" is the thing with feathers' is a short poem that turns an abstract idea — hope — into a small bird living inside us. On the surface, it's a gentle, almost childlike image. But I think Dickinson is making a serious point: that hope survives the very worst conditions, and, remarkably, never asks for anything in return. I'm going to explore how she does this through the extended metaphor, the poem's movement from calm to storm, and her famous dashes.\n\nPERSONAL RESPONSE: What I find most moving is the final line: 'It asked a crumb - of me.' At first I read it as simply sweet. But the dashes slow it down so much that it almost sounds like a confession — as if the speaker is surprised, maybe even slightly guilty, that hope kept her going through 'the chillest land' and she never gave anything back. That made me think about how we often take hope for granted until we really need it.",
      annotations: [
        "Opening gives poet, title, gist and an arguable thesis, then previews three points (language, structure, form).",
        "Personal response goes beyond 'I liked it': it names a line, explains a change of mind ('At first I read it as…') and links to life.",
        "Tentative phrasing ('almost sounds like', 'maybe even') makes the interpretation sound thoughtful.",
        "Quotations are short and embedded so they can be spoken smoothly.",
      ],
    },
  ],

  mnemonics: [
    {
      topic: "The first read of an unseen poem",
      device: "TSST — Title, Speaker, Situation, Tone",
      explanation:
        "Before hunting for techniques, pin down what the title suggests, who is speaking, what is happening and where, and the attitude or mood of the voice. Then write a one-sentence gist.",
    },
    {
      topic: "The structure of a spoken analysis",
      device: "Only Lazy Students Forget Proper Conclusions",
      explanation:
        "Overview (thesis), Language, Structure, Form, Personal response, Conclusion. The irony is the point: the conclusion is the bit people forget, so make it return to your thesis with one final thought.",
    },
    {
      topic: "Delivery while you speak",
      device: "PEEP up from your notes: Pace, Eye contact, Emphasis, Pauses",
      explanation:
        "Steady pace (slightly slower than chatting), look up at the end of every sentence, stress key words and quotations, and pause after your thesis and before your conclusion.",
    },
    {
      topic: "Answering a follow-up question",
      device: "PACE — Pause, Answer directly, Cite the poem, Extend or Evaluate",
      explanation:
        "Take a breath, give a clear one-sentence answer, back it with a word or line from the poem, then extend it (another example, an alternative reading or a judgement about effectiveness).",
    },
  ],

  examMistakes: [
    "Retelling the poem stanza by stanza instead of arguing a thesis: a summary sits on the lowest rung of the analysis ladder however fluent it sounds.",
    "Technique spotting ('there is alliteration, a metaphor and some enjambment') without ever explaining the effect on meaning or the listener.",
    "Reading a full script aloud with your head down, which flattens your voice and loses delivery marks for eye contact and fluency.",
    "Quoting whole lines or stanzas instead of short, embedded phrases; long quotations eat your time and hide your own thinking.",
    "Ignoring the shift or the ending: talking only about the first stanza, so the talk misses how the poem develops.",
    "Confusing the speaker with the poet ('Rossetti is dying') instead of writing 'the speaker imagines her own death'.",
    "A personal response that is just 'I liked it because it was interesting' with no specific line or reason.",
    "Panicking at a follow-up question and saying 'I don't know' instead of pausing, returning to the poem and thinking aloud.",
  ],

  misconceptions: [
    {
      wrong: "There is one correct meaning of a poem and I have to guess it.",
      right:
        "Poems can support several interpretations. You are rewarded for a well-argued reading supported by evidence, and extra credit comes from weighing an alternative reading too.",
    },
    {
      wrong: "The more techniques I name, the higher my mark.",
      right:
        "Marks come from explaining effects. Three moments explored deeply beat ten techniques name-checked. Terminology is only rewarded when it serves an explanation.",
    },
    {
      wrong: "Tentative language like 'could suggest' makes me sound unsure, so I should state everything as fact.",
      right:
        "Tentative phrasing is a mark of sophisticated analysis: it shows you know meaning is open. The skill is to be tentative about interpretation but confident in your argument and evidence.",
    },
    {
      wrong: "I need to know the poet's life and historical context to analyse an unseen poem.",
      right:
        "An unseen tests close reading of the words on the page. Context can enrich a personal response if you happen to know it, but it must never replace analysis of language, structure and form.",
    },
    {
      wrong: "A follow-up question means my talk was wrong.",
      right:
        "Teachers ask follow-up questions to give you a chance to extend, clarify and show flexible thinking. A thoughtful answer can raise your mark.",
    },
  ],

  expertDebates: [
    {
      question: "Is 'Adlestrop' a war poem?",
      detail:
        "The poem never mentions war. It records a train stop on 24 June 1914, but Thomas wrote it in 1915 after the war had begun, and it was published in 1917, shortly after he was killed at Arras. Some critics read it as an elegy for a lost, peaceful England, the blackbird singing in the last quiet summer; others argue that reading in the war imposes meaning from outside and that the poem is simply about the intensity of a moment of attention. Both readings can be defended: the question is how much context should shape our reading of the words on the page.",
    },
    {
      question: "Is the caged bird in 'Sympathy' about Dunbar's own experience of racism?",
      detail:
        "Dunbar was the son of formerly enslaved parents and faced prejudice as a Black writer in the USA, so many readers see the caged bird as an image of African Americans denied freedom after slavery. Others stress that the poem never names race, which allows it to speak for anyone who is trapped, and some connect it to Dunbar's frustration at being praised mainly for his dialect poems. Maya Angelou later borrowed its last line for the title of her 1969 autobiography, 'I Know Why the Caged Bird Sings', showing how powerfully the image spoke to later generations.",
    },
    {
      question: "Should a spoken analysis ever be scripted?",
      detail:
        "Some teachers argue a short scripted opening sentence and closing sentence help nervous speakers start and finish strongly. Others insist any script lowers the quality of delivery and makes thinking look rehearsed rather than live. Most agree on a compromise: script nothing word-for-word except perhaps your thesis, and speak from keyword notes so your analysis sounds like real thinking.",
    },
  ],

  realWorld: [
    {
      title: "Book clubs and film reviews",
      detail:
        "Saying why a story or film works — not just what happens in it — is exactly the skill of spoken analysis. People who can do it lead discussions instead of following them.",
      emoji: "🎬",
    },
    {
      title: "Interviews and oral exams",
      detail:
        "University interviews (especially for English, law and humanities), job interviews and the IGCSE speaking component all reward thinking aloud, supporting points with evidence and handling unexpected follow-up questions calmly.",
      emoji: "🎓",
    },
    {
      title: "Law and debating",
      detail:
        "Barristers analyse the exact wording of laws and witness statements, then argue for one interpretation aloud while answering a judge's questions — the same moves as defending a reading of a poem.",
      emoji: "⚖️",
    },
    {
      title: "Podcasts and broadcasting",
      detail:
        "Radio presenters and podcasters introduce poems, songs and books with short, vivid explanations that hold an audience's attention: pace, pause and signposting are their everyday tools.",
      emoji: "🎙️",
    },
    {
      title: "Song lyrics and rap",
      detail:
        "Rappers and songwriters use the same devices as poets — internal rhyme, repetition, metaphor, a turn in the final verse. Analysing a poem trains you to hear how your favourite lyrics actually work.",
      emoji: "🎧",
    },
  ],

  flashcards: [
    { front: "Unseen poem", back: "A poem you have not studied before; the assessment tests your reading method, not your memory." },
    { front: "TSST", back: "First-read checklist: Title, Speaker, Situation, Tone." },
    { front: "Speaker (persona)", back: "The voice of the poem. Not automatically the poet — say 'the speaker' unless you are sure." },
    { front: "Tone", back: "The attitude or mood of the poem's voice, e.g. nostalgic, bitter, pleading, calm, joyful." },
    { front: "Volta", back: "The 'turn' or shift in a poem (Italian for 'turn'). In a Petrarchan sonnet it comes between the octave (8 lines) and sestet (6 lines)." },
    { front: "Connotation", back: "An idea or feeling a word suggests beyond its literal meaning, e.g. 'cage' connotes imprisonment, ownership, being on display." },
    { front: "Enjambment", back: "When a sentence runs over the end of a line without punctuation, creating flow, surprise or a sense of spilling over." },
    { front: "Caesura", back: "A pause in the middle of a line, usually created by punctuation, e.g. 'The steam hissed. Someone cleared his throat.'" },
    { front: "Thesis (overview)", back: "Your one- or two-sentence argument about what the poem is really about. Formula: 'On the surface… but really…'" },
    { front: "Signposting", back: "Phrases that guide the listener through your talk: 'My first point…', 'Moving on to structure…', 'To conclude…'." },
    { front: "Tentative language", back: "Phrases like 'this could suggest', 'perhaps', 'one interpretation is', showing awareness that meaning is open." },
    { front: "Embedding a quotation", back: "Weaving a short quotation into your own sentence so it reads (or sounds) smoothly, e.g. The bird's song is 'not a carol of joy'." },
    { front: "Extended metaphor", back: "A metaphor developed across several lines or a whole poem, e.g. hope as a bird in Dickinson's poem." },
    { front: "'I know why the caged bird sings!'", back: "Final line of Paul Laurence Dunbar's 'Sympathy' (1899): the song is a prayer for freedom, not joy." },
    { front: "'I hear it in the deep heart's core.'", back: "Final line of Yeats's 'The Lake Isle of Innisfree': the island has become a place of longing inside the speaker." },
    { front: "PACE (follow-up questions)", back: "Pause, Answer directly, Cite the poem, Extend or Evaluate." },
  ],

  mustKnow: [
    "Can you use TSST on a first read and write a one-sentence gist of any poem?",
    "Can you annotate for feature + effect, zooming in on single words and their connotations?",
    "Can you find the shift or volta in a poem and explain why it matters?",
    "Can you write an arguable 'On the surface… but really…' thesis in under two minutes?",
    "Can you plan a talk with a thesis, three developed points on language, structure and form, a personal response and a conclusion?",
    "Can you write a cue card of brief notes rather than a script?",
    "Can you use signposting and tentative language, and quote aloud smoothly with embedded quotations?",
    "Can you control pace, pausing, emphasis and eye contact for 3–5 minutes?",
    "Can you answer a follow-up question by pausing, returning to the text and weighing an alternative reading?",
  ],

  videos: [
    {
      title: "How to analyse an unseen poem",
      channel: "Mr Bruff",
      url: "https://www.youtube.com/results?search_query=mr+bruff+how+to+analyse+an+unseen+poem",
    },
    {
      title: "Unseen poetry: how to get top marks",
      channel: "Mr Salles Teaches English",
      url: "https://www.youtube.com/results?search_query=mr+salles+unseen+poetry",
    },
    {
      title: "Analysing poetry: language, structure and form",
      channel: "BBC Bitesize",
      url: "https://www.youtube.com/results?search_query=bbc+bitesize+analysing+poetry+language+structure+form",
    },
    {
      title: "Adlestrop by Edward Thomas: reading and analysis",
      channel: "Various (search)",
      url: "https://www.youtube.com/results?search_query=adlestrop+edward+thomas+poem+analysis",
    },
  ],

  quiz: {
    mcq: [
      {
        id: "spa-quiz-mcq-1",
        question: "On your FIRST read of an unseen poem, what should you mainly focus on?",
        options: [
          "Counting as many techniques as possible",
          "Working out the exact metre of every line",
          "What is happening: the title, speaker, situation and tone",
          "Writing out your conclusion so it is ready",
        ],
        answerIndex: 2,
        hint: "Think about the difference between WHAT and HOW.",
        explanation:
          "The first read is for the WHAT: TSST (title, speaker, situation, tone) and a one-sentence gist. Technique-hunting is tempting, but techniques only matter once you understand what the poem is saying; that belongs to the second read.",
        guideRef: "first-read",
      },
      {
        id: "spa-quiz-mcq-2",
        extract:
          "Only remember me; you understand\nIt will be late to counsel then or pray.\nYet if you should forget me for a while\nAnd afterwards remember, do not grieve:",
        question: "In Rossetti's sonnet 'Remember', which word marks the volta (turn)?",
        options: ["Yet", "Only", "remember", "grieve"],
        answerIndex: 0,
        hint: "Look for a 'turn word' at the start of line 9.",
        explanation:
          "'Yet' begins line 9 and turns the poem from commanding 'remember me' to allowing the loved one to forget. 'Only' is tempting because it sounds like a qualification, but it still belongs to the octave's plea to be remembered.",
        guideRef: "spot-the-shift",
      },
      {
        id: "spa-quiz-mcq-3",
        question: "Which sentence uses tentative language most effectively in a spoken analysis?",
        options: [
          "The cage is definitely slavery and nothing else.",
          "It could maybe perhaps possibly mean the bird might be sad.",
          "The poet uses a metaphor.",
          "The cage could suggest any loss of freedom; however, Dunbar's insistent 'I know' makes me think the speaker has experienced this himself.",
        ],
        answerIndex: 3,
        hint: "Tentative should still be precise and lead to a view.",
        explanation:
          "The best answer is open ('could suggest') but still argues a clear view with evidence. The 'could maybe perhaps possibly' option is tempting because it is very tentative, but piling up hedges makes it vague rather than thoughtful.",
        guideRef: "oracy-skills",
      },
      {
        id: "spa-quiz-mcq-4",
        question:
          "After your talk, the teacher asks: 'Could the ending of this poem be read as hopeful?' You had argued it was sad. What is the best response?",
        options: [
          "'No, I think it's sad, as I said.'",
          "'Let me look again… Yes, the word \"upward\" could suggest hope; however, I still think pain dominates because…'",
          "'I don't know.'",
          "'Yes, you're right, it's hopeful.'",
        ],
        answerIndex: 1,
        hint: "A strong answer goes back to the poem and weighs both sides.",
        explanation:
          "The best response pauses, returns to the text for evidence, considers the alternative fairly and then reaches a reasoned view. Instantly agreeing with the teacher is tempting but shows no thinking; flatly repeating your view ignores the chance to extend your analysis.",
        guideRef: "follow-up-questions",
      },
    ],
    qa: [
      {
        id: "spa-quiz-qa-1",
        question:
          "Write a thesis (overview) sentence for 'Adlestrop' using the formula 'On the surface… but really…'.",
        marks: 3,
        hint: "Surface = your gist from the first read. 'But really' = the deeper idea.",
        modelAnswer:
          "On the surface, 'Adlestrop' describes a train stopping at a quiet country station where nothing much happens, but really it explores how a single ordinary moment of stillness can become vivid and precious in memory, as the speaker's attention opens out from an empty platform to the birdsong of two whole counties.",
        markScheme: [
          {
            point: "Gives an accurate surface gist (train stops at a quiet station)",
            keywords: ["train", "station", "platform", "stops", "express"],
          },
          {
            point: "Offers a deeper interpretation (memory, stillness, noticing, a precious moment)",
            keywords: ["memory", "moment", "stillness", "precious", "noticing", "peace", "attention"],
          },
          {
            point: "Hints at how the poem achieves this (the shift to birdsong / expansion outward)",
            keywords: ["blackbird", "birdsong", "birds", "counties", "opens out", "expands", "shift"],
          },
        ],
        commonError:
          "Writing only the surface ('it is about a train stopping') with no 'but really', so the sentence summarises rather than argues.",
        guideRef: "building-a-thesis",
      },
      {
        id: "spa-quiz-qa-2",
        extract: "Nine bean-rows will I have there, a hive for the honey-bee,\nAnd live alone in the bee-loud glade.",
        question: "Analyse the phrase 'bee-loud glade' from Yeats's 'The Lake Isle of Innisfree'. What does it suggest about the place the speaker imagines?",
        marks: 3,
        hint: "Name the technique, then think about sound and atmosphere.",
        modelAnswer:
          "Yeats invents the compound adjective 'bee-loud', which fuses an image of bees with a sense of sound, so we can almost hear the clearing humming. 'Loud' is surprising, because we expect the glade to be quiet, but this loudness is natural and alive rather than the noise of a city. It suggests Innisfree is a place full of life and gentle activity, which the speaker longs for as an escape.",
        markScheme: [
          {
            point: "Identifies the compound adjective / invented word",
            keywords: ["compound", "hyphen", "invented", "adjective", "coined"],
          },
          {
            point: "Explains the sound effect: humming, buzzing, alive",
            keywords: ["humming", "buzzing", "hum", "buzz", "alive", "sound", "noise"],
          },
          {
            point: "Links to the speaker's longing for natural peace / contrast with city",
            keywords: ["peace", "nature", "escape", "city", "longing", "natural", "calm"],
          },
        ],
        commonError: "Calling it simply 'alliteration' (there is a b-sound echo with 'bean-rows', but the key feature is the compound adjective) and not explaining what it suggests.",
        guideRef: "second-read-annotate",
      },
      {
        id: "spa-quiz-qa-3",
        question: "Give four pieces of advice for DELIVERING a spoken poem analysis, explaining briefly why each one helps.",
        marks: 4,
        hint: "Think: speed, silence, where you look, and what you hold.",
        modelAnswer:
          "First, keep a steady pace, slightly slower than normal conversation, because nerves make us rush and the listener needs time to absorb ideas. Second, pause after your thesis and before your conclusion, since a pause signals that something matters and gives you thinking time. Third, make eye contact by looking up at the end of each sentence, which makes you sound confident and engages the listener. Fourth, speak from brief notes rather than a script, so your analysis sounds like live thinking instead of reading aloud.",
        markScheme: [
          { point: "Pace: steady, not rushed, with a reason", keywords: ["pace", "slow", "speed", "rush", "steady"] },
          { point: "Pausing for emphasis or thinking time", keywords: ["pause", "pausing", "silence", "stop briefly", "breath"] },
          { point: "Eye contact to engage the listener", keywords: ["eye contact", "look up", "looking up", "eyes", "audience"] },
          { point: "Brief notes / cue card, not a script", keywords: ["notes", "cue card", "script", "bullet points", "keywords"] },
        ],
        commonError: "Listing advice ('speak clearly') without explaining why it helps, or giving content advice (use techniques) instead of delivery advice.",
        guideRef: "oracy-skills",
      },
      {
        id: "spa-quiz-qa-4",
        extract:
          "Better by far you should forget and smile\nThan that you should remember and be sad.",
        question:
          "Your teacher asks: 'Is the ending of \"Remember\" happy or sad?' Write the spoken answer you would give (aim for about 45 seconds).",
        marks: 4,
        hint: "Pause, go back to the text, weigh both sides, then decide.",
        modelAnswer:
          "That's a good question — I think it's both. On one hand the ending is selfless and loving: the speaker wants her loved one to 'forget and smile', which suggests happiness matters more to her than being remembered. On the other hand, the poem ends on the word 'sad', so that feeling lingers in our ears, and the balanced antithesis of 'forget and smile' against 'remember and be sad' reminds us that either way something is lost. So overall I'd call the ending bittersweet: the love is generous, but the price of it is being forgotten.",
        markScheme: [
          { point: "Gives a direct answer or position", keywords: ["both", "bittersweet", "happy", "sad", "mixed", "overall"] },
          { point: "Supports one side with a quotation", keywords: ["forget and smile", "smile", "selfless", "generous"] },
          { point: "Considers the other side with evidence", keywords: ["ends on", "last word", "be sad", "on the other hand", "however", "lingers"] },
          { point: "Reaches a reasoned final judgement", keywords: ["so overall", "overall", "ultimately", "i think", "in the end", "therefore"] },
        ],
        commonError: "Picking one side and ignoring the evidence for the other, or answering without any quotation from the poem.",
        guideRef: "follow-up-questions",
      },
    ],
  },

  questionBank: {
    mcqPapers: [
      {
        id: "spa-mcq-p1",
        title: "MCQ Paper 1",
        passage: {
          title: "Adlestrop",
          source: "Edward Thomas (1878–1917), written 1915, published 1917",
          text:
            "Yes. I remember Adlestrop—\nThe name, because one afternoon\nOf heat the express-train drew up there\nUnwontedly. It was late June.\n\nThe steam hissed. Someone cleared his throat.\nNo one left and no one came\nOn the bare platform. What I saw\nWas Adlestrop—only the name\n\nAnd willows, willow-herb, and grass,\nAnd meadowsweet, and haycocks dry,\nNo whit less still and lonely fair\nThan the high cloudlets in the sky.\n\nAnd for that minute a blackbird sang\nClose by, and round him, mistier,\nFarther and farther, all the birds\nOf Oxfordshire and Gloucestershire.",
          note: "haycocks = heaps of hay; no whit less = not one bit less. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-mcq-p1-q01",
            question: "Using TSST, which best describes the SITUATION of 'Adlestrop'?",
            options: [
              "A man waits impatiently for a friend at a busy city station",
              "An express train stops unexpectedly at a quiet country station on a hot June afternoon",
              "A passenger misses his train and is stranded overnight",
              "A family leaves the village of Adlestrop for a new life",
            ],
            answerIndex: 1,
            hint: "Look at stanza 1: what does the train do, and when?",
            explanation:
              "The express train 'drew up there / Unwontedly' one afternoon 'Of heat' in 'late June'. Nobody is waiting impatiently or stranded: 'No one left and no one came'. The 'family leaving' option is tempting only if you guess from the place name rather than reading.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p1-q02",
            question: "From the context, what does 'Unwontedly' most likely mean?",
            options: ["Unwillingly", "Unhappily", "Uncomfortably", "Unusually; not as it normally would"],
            answerIndex: 3,
            hint: "An EXPRESS train usually does what at small stations?",
            explanation:
              "Express trains normally rush through small stations, so stopping there was unusual. 'Unwillingly' is the tempting distractor because 'unwonted' sounds like 'unwanted', but nothing suggests anyone was reluctant.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p1-q03",
            question: "The poem opens with 'Yes.' What is the most likely effect of this first word?",
            options: [
              "It sounds as if the speaker is answering someone's question, making the poem feel conversational and remembered",
              "It shows the speaker is excited and cheerful about the journey",
              "It tells us the poem is the second part of a longer poem",
              "It shows the speaker agrees with the poet",
            ],
            answerIndex: 0,
            hint: "When do people usually begin a sentence with 'Yes'?",
            explanation:
              "'Yes' sounds like a reply, as though someone has asked 'Do you remember Adlestrop?', which gives the poem a natural, conversational tone of memory. 'Excited and cheerful' is tempting, but the full stop makes 'Yes.' calm and thoughtful rather than enthusiastic.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p1-q04",
            extract: "The steam hissed. Someone cleared his throat.",
            question: "Which structural technique divides this line into two short sentences?",
            options: ["Enjambment", "A rhetorical question", "Caesura", "Pathetic fallacy"],
            answerIndex: 2,
            hint: "Look at the full stop in the middle of the line.",
            explanation:
              "A caesura is a pause in the middle of a line, here created by the full stop after 'hissed'. Enjambment is the tempting confusion, but enjambment is when a sentence runs OVER a line ending, not a break within a line.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p1-q05",
            extract: "The steam hissed. Someone cleared his throat.",
            question: "What is the most convincing effect of the short sentences in this line?",
            options: [
              "They isolate each tiny sound, building a sense of hush and stillness on the platform",
              "They speed the line up to show the train rushing away",
              "They show the speaker is angry about the delay",
              "They create a rhyme that makes the poem musical",
            ],
            answerIndex: 0,
            hint: "If the only things you can hear are steam and a cough, how quiet must it be?",
            explanation:
              "Separating the sounds makes us notice each one alone, so the silence around them feels huge. The 'speeding up' option is tempting because short sentences can create pace, but here the train is standing still and the full stops slow us down.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p1-q06",
            extract: "What I saw\nWas Adlestrop—only the name\n\nAnd willows, willow-herb, and grass,",
            question: "Which comment best analyses the phrase 'only the name'?",
            options: [
              "It shows the speaker dislikes the village",
              "It proves the station sign was damaged",
              "It creates an anticlimax that the next stanza's list of plants and sky then overturns",
              "It introduces the theme of war",
            ],
            answerIndex: 2,
            hint: "Is it really 'only' the name that he sees? Read on past the stanza break.",
            explanation:
              "'Only' suggests disappointment, yet the line runs on into 'And willows, willow-herb, and grass', so the poem proves that 'only' wrong: the empty platform is surrounded by life. 'Dislikes the village' is tempting from the word 'only', but nothing in the poem is hostile.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p1-q07",
            extract: "And willows, willow-herb, and grass,\nAnd meadowsweet, and haycocks dry,",
            question: "The repeated use of 'and' in this list is called:",
            options: ["Assonance", "Oxymoron", "Sibilance", "Polysyndeton"],
            answerIndex: 3,
            hint: "'Poly' = many; 'syndeton' = joined together.",
            explanation:
              "Polysyndeton is the deliberate use of many conjunctions ('and… and… and'). It slows the list down so it feels as if the speaker notices one thing after another. Sibilance is the tempting wrong answer because of the s-sounds in 'grass' and 'meadowsweet', but it does not describe the repeated 'and'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p1-q08",
            question: "Where does the poem's main shift (volta) happen?",
            options: [
              "Stanza 1: 'Of heat the express-train drew up there'",
              "The final stanza: 'And for that minute a blackbird sang'",
              "Stanza 2: 'No one left and no one came'",
              "Stanza 3: 'Than the high cloudlets in the sky'",
            ],
            answerIndex: 1,
            hint: "Where does the poem change from silence to sound?",
            explanation:
              "The final stanza turns from stillness and silence to song, and from one platform to a whole landscape. Stanza 2 is tempting because something is described, but 'No one left and no one came' continues the stillness rather than changing it.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p1-q09",
            question: "How does the final stanza change the poem's focus?",
            options: [
              "From nature back to the train",
              "From the present to the future",
              "From a single nearby sound outwards to a whole landscape",
              "From peace to anger",
            ],
            answerIndex: 2,
            hint: "Track the birds: one blackbird 'Close by', then…?",
            explanation:
              "The focus expands from one blackbird 'Close by' to 'all the birds / Of Oxfordshire and Gloucestershire'. 'Present to future' is tempting because the stanza feels like a change of time, but the poem stays in the remembered past ('sang').",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p1-q10",
            extract: "Close by, and round him, mistier,\nFarther and farther, all the birds",
            question: "What do 'mistier' and 'Farther and farther' most strongly suggest?",
            options: [
              "The other birds' songs grow fainter and hazier as they spread into the distance",
              "The weather is turning dangerous and foggy",
              "The speaker is crying",
              "The train is about to leave the station",
            ],
            answerIndex: 0,
            hint: "These words describe the birdsong around the blackbird.",
            explanation:
              "'Mistier' and the repeated 'farther' make the birdsong seem to drift away into a soft, hazy distance, rippling outwards. The 'weather' option is tempting because of the word 'mist', but nothing in a hot June afternoon suggests danger.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p1-q11",
            question: "Which is the strongest thesis for a spoken analysis of 'Adlestrop'?",
            options: [
              "'Adlestrop' is a poem about a train.",
              "Edward Thomas uses lots of techniques such as caesura, listing and repetition.",
              "The poem has four stanzas and is set in June.",
              "On the surface 'Adlestrop' records a train stopping where nothing happens, but really it shows how one still, attentive minute can open into something vast and precious in memory.",
            ],
            answerIndex: 3,
            hint: "A thesis is an arguable interpretation, not a fact or a list.",
            explanation:
              "The best thesis interprets and could be argued with. 'Lots of techniques' is the most tempting trap because it sounds analytical, but listing techniques says nothing about what the poem means.",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-mcq-p1-q12",
            question: "Which describes the rhyme pattern of 'Adlestrop'?",
            options: [
              "Every line rhymes with every other (AAAA)",
              "Lines 2 and 4 of each stanza rhyme or half-rhyme (ABCB)",
              "There is no rhyme at all; it is free verse",
              "It is written in rhyming couplets (AABB)",
            ],
            answerIndex: 1,
            hint: "Check 'came'/'name' and 'dry'/'sky'.",
            explanation:
              "'Afternoon'/'June', 'came'/'name' and 'dry'/'sky' show lines 2 and 4 rhyming (the final stanza has only a half-rhyme, 'mistier'/'Gloucestershire'). Free verse is tempting because the rhymes are gentle and the tone conversational, but the pattern is regular.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p1-q13",
            question: "Which spoken sentence uses tentative language best?",
            options: [
              "The blackbird is definitely a symbol of England.",
              "The blackbird could suggest the beauty that is still there if we stop and listen.",
              "The blackbird is a bird.",
              "The blackbird maybe could possibly be something perhaps.",
            ],
            answerIndex: 1,
            hint: "Tentative AND precise.",
            explanation:
              "'Could suggest' keeps the interpretation open while still saying something specific. The 'maybe could possibly' option is tempting because it is very tentative, but it is so vague that it says nothing.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p1-q14",
            question: "When discussing the 'I' in 'Adlestrop', which phrase is the safest and most accurate?",
            options: ["'The speaker'", "'Edward Thomas himself, who was on the train'", "'The narrator character'", "'The reader'"],
            answerIndex: 0,
            hint: "The voice of a poem is not automatically the poet.",
            explanation:
              "'The speaker' is always accurate. Even though this poem is based on Thomas's real journey, calling the voice 'Edward Thomas himself' is the tempting mistake: poems shape and select experience, and on an unseen you rarely know for sure.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p1-q15",
            question: "Which quotation best supports the point that the poem creates a sense of stillness?",
            options: [
              "'the express-train drew up there'",
              "'Farther and farther, all the birds'",
              "'No whit less still and lonely fair'",
              "'It was late June'",
            ],
            answerIndex: 2,
            hint: "Which quotation contains a word meaning 'not moving'?",
            explanation:
              "'Still and lonely fair' directly describes the motionless beauty of the scene. 'The express-train drew up there' is tempting because the train stops, but the quotation is about an action, not the atmosphere of stillness.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p1-q16",
            question: "Which of these is the WEAKEST piece of spoken analysis?",
            options: [
              "The caesura in 'The steam hissed. Someone cleared his throat.' isolates each sound, so the silence feels enormous.",
              "The list joined by 'and' slows us down, as if the speaker's eyes are noticing one thing after another.",
              "The shift to the blackbird opens the poem out from one platform to two whole counties.",
              "There is a list in stanza three and it has lots of commas in it.",
            ],
            answerIndex: 3,
            hint: "Which one identifies a feature but never says what it does?",
            explanation:
              "Noticing a list with commas is description, not analysis: there is no effect. The other three all link a feature to an effect on meaning or the listener.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-mcq-p1-q17",
            question:
              "A student knows that Thomas was killed in the First World War in 1917. What is the best way to use this in a spoken analysis of 'Adlestrop'?",
            options: [
              "Offer it tentatively, perhaps in the personal response, as an extra layer after analysing the words on the page",
              "Open the talk by stating that the poem is about the war",
              "Spend most of the talk on the war instead of the poem's language",
              "Never mention any context, even if it is relevant",
            ],
            answerIndex: 0,
            hint: "Context can enrich analysis but must not replace it.",
            explanation:
              "The poem never mentions war, so context should be offered tentatively as an extra layer, not the main argument. Opening with 'it is about the war' is tempting because it sounds knowledgeable, but it imposes a meaning the words do not state and skips close analysis.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-mcq-p1-q18",
            question: "Why might Thomas end with two county names rather than simply 'all the birds around'?",
            options: [
              "Because he could not think of a rhyme for 'around'",
              "To tell the reader exactly where to buy a train ticket",
              "The long, rolling place-names make the sound feel vast and rooted in a real English landscape",
              "To show that the speaker is lost and does not know where he is",
            ],
            answerIndex: 2,
            hint: "Say 'Oxfordshire and Gloucestershire' aloud. How does it sound and feel?",
            explanation:
              "The many-syllabled county names stretch the final line, making the birdsong spread across a real, wide landscape. The 'lost' option is tempting if you focus on 'farther and farther', but naming the counties precisely shows he knows exactly where he is.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p1-q19",
            question: "Which signposting phrase would best introduce your point about the poem's structure?",
            options: [
              "'Um, so, like, the next thing is…'",
              "'Moving on to structure, the most striking feature is the shift in the final stanza…'",
              "'Another technique is…'",
              "'Quote, \"And for that minute\", unquote…'",
            ],
            answerIndex: 1,
            hint: "Good signposting names the area AND previews the point.",
            explanation:
              "It tells the listener where you are (structure) and what is coming (the shift). 'Another technique is…' is tempting but tells the listener nothing about the focus and slides into technique-spotting.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p1-q20",
            question: "Which is the most perceptive EVALUATION of the poem's ending?",
            options: [
              "The ending is good because it has birds in it.",
              "The ending rhymes, which makes it effective.",
              "The ending is about Oxfordshire and Gloucestershire.",
              "The ending is powerful because, after three stanzas of silence, sound suddenly spreads outward, so we feel the speaker's attention expand the way the birdsong does.",
            ],
            answerIndex: 3,
            hint: "Evaluation explains HOW WELL something works and WHY.",
            explanation:
              "The best evaluation links the ending to the whole structure (silence → sound) and explains its effect on the listener. 'It rhymes, which makes it effective' is tempting because it names a feature, but it gives no reason why the rhyme matters.",
            guideRef: "assessment-criteria",
          },
        ],
      },
      {
        id: "spa-mcq-p2",
        title: "MCQ Paper 2",
        passage: {
          title: "Sympathy",
          source: "Paul Laurence Dunbar (1872–1906), published 1899",
          text:
            "I know what the caged bird feels, alas!\n   When the sun is bright on the upland slopes;\nWhen the wind stirs soft through the springing grass,\n   And the river flows like a stream of glass;\n      When the first bird sings and the first bud opes,\nAnd the faint perfume from its chalice steals—\nI know what the caged bird feels!\n\nI know why the caged bird beats his wing\n   Till its blood is red on the cruel bars;\nFor he must fly back to his perch and cling\nWhen he fain would be on the bough a-swing;\n   And a pain still throbs in the old, old scars\nAnd they pulse again with a keener sting—\nI know why he beats his wing!\n\nI know why the caged bird sings, ah me,\n   When his wing is bruised and his bosom sore,—\nWhen he beats his bars and he would be free;\nIt is not a carol of joy or glee,\n   But a prayer that he sends from his heart's deep core,\nBut a plea, that upward to Heaven he flings—\nI know why the caged bird sings!",
          note: "opes = opens; chalice = cup (the cup-shaped flower); fain would = would gladly; keener = sharper. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-mcq-p2-q01",
            question: "What does the title 'Sympathy' suggest about the speaker's relationship with the caged bird?",
            options: [
              "The speaker is the bird's keeper",
              "The poem is a funeral song for the bird",
              "The speaker shares the bird's feelings, as if from experience",
              "The speaker wants to buy the bird",
            ],
            answerIndex: 2,
            hint: "Look at how every stanza begins: 'I know…'.",
            explanation:
              "'Sympathy' here means feeling WITH someone; the repeated 'I know' shows the speaker understands from the inside. The 'keeper' option is tempting because the speaker knows the bird well, but a keeper would be the one holding it captive, not sympathising.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p2-q02",
            question: "Who is the speaker of the poem?",
            options: [
              "An 'I' who claims to know exactly how the caged bird feels",
              "The caged bird itself",
              "A child visiting a zoo",
              "The bird's owner, who regrets caging it",
            ],
            answerIndex: 0,
            hint: "Does the speaker say 'I am the bird' or 'I know what the bird feels'?",
            explanation:
              "The speaker is a human 'I' who knows what the bird feels. 'The caged bird itself' is tempting because the speaker identifies so closely with it, but the bird is always 'he' and 'the caged bird', never 'I'.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p2-q03",
            question: "What is the natural imagery in stanza 1 (sun, wind, river, first bud) mainly used to show?",
            options: [
              "That the speaker enjoys gardening",
              "That it is winter",
              "That the bird is happy in its cage",
              "Everything beautiful and free that the caged bird is missing",
            ],
            answerIndex: 3,
            hint: "Where is all this happening: inside or outside the cage?",
            explanation:
              "The bright, free outdoor world makes the bird's captivity more painful by contrast. 'The bird is happy' is the tempting misreading: the speaker lists the beauty precisely because the bird cannot reach it.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p2-q04",
            extract: "And the river flows like a stream of glass;",
            question: "Which technique is used here?",
            options: ["Metaphor", "Simile", "Personification", "Onomatopoeia"],
            answerIndex: 1,
            hint: "Look for 'like' or 'as'.",
            explanation:
              "The comparison uses 'like', so it is a simile: the river is smooth, clear and shining. Metaphor is the tempting answer because it is also a comparison, but a metaphor says something IS something else without 'like' or 'as'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p2-q05",
            extract: "Till its blood is red on the cruel bars;",
            question: "What is the effect of describing the bars as 'cruel'?",
            options: [
              "Alliteration makes the bars sound musical",
              "It is an oxymoron showing the bars are both kind and harsh",
              "It compares the bars to a person using 'like'",
              "Personification gives the bars a deliberate wish to hurt, as if the prison itself is to blame",
            ],
            answerIndex: 3,
            hint: "Can metal bars really be cruel? Who usually is?",
            explanation:
              "Only people can be cruel, so giving the bars this quality personifies them and suggests captivity is a deliberate act of harm. The simile option is tempting because there is a comparison to a person, but there is no 'like' or 'as'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p2-q06",
            extract: "And a pain still throbs in the old, old scars",
            question: "What does the repetition in 'old, old scars' suggest?",
            options: [
              "The bird is very elderly",
              "The suffering has lasted a long time and keeps returning",
              "The scars have fully healed",
              "The speaker has forgotten how the bird was hurt",
            ],
            answerIndex: 1,
            hint: "The pain 'still throbs' and 'pulse[s] again'.",
            explanation:
              "Doubling 'old' stresses long-lasting pain, and 'still throbs' and 'pulse again' show it keeps coming back. 'The bird is elderly' is tempting from the word 'old', but the repetition is about how long the wounds have hurt, not the bird's age.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p2-q07",
            question:
              "The last line of each stanza changes: 'what the caged bird feels', 'why he beats his wing', 'why the caged bird sings'. What does this pattern show?",
            options: [
              "A progression from feeling, to action, to expression, so the poem builds in intensity",
              "That the speaker keeps forgetting what he said before",
              "That the poem has no structure",
              "That the bird gets happier with each stanza",
            ],
            answerIndex: 0,
            hint: "Feels → beats → sings. What kind of journey is that?",
            explanation:
              "The varied refrain moves from inner feeling to physical struggle to song, building towards the revelation that the song is a prayer. 'Gets happier' is tempting because singing sounds joyful, but stanza 3 says the song is 'not a carol of joy'.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p2-q08",
            extract: "It is not a carol of joy or glee,\n   But a prayer that he sends from his heart's deep core,",
            question: "Which technique is central to these lines, and why does it matter?",
            options: [
              "Onomatopoeia, which imitates birdsong",
              "Rhetorical question, which makes the reader think",
              "Contrast ('not… But…'), which overturns the assumption that a bird sings because it is happy",
              "Hyperbole, which exaggerates how loud the bird is",
            ],
            answerIndex: 2,
            hint: "Look at the structure 'It is not… But…'.",
            explanation:
              "The 'not… But…' construction sets joy against prayer and reverses our expectation about birdsong, which is the poem's key revelation. Onomatopoeia is tempting because the lines are about song, but no word here imitates a sound.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p2-q09",
            extract: "When he fain would be on the bough a-swing;",
            question: "What does this line mean?",
            options: [
              "He is too weak to stand on a branch",
              "He would gladly be swinging on a branch",
              "He is afraid of falling from the tree",
              "He has fainted on the branch",
            ],
            answerIndex: 1,
            hint: "'Fain' is an old word meaning 'gladly'.",
            explanation:
              "'Fain would' means 'would gladly', so the bird longs to be free, swinging on a branch. 'Fainted' is the tempting misreading because 'fain' looks like 'faint', but they are different words.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p2-q10",
            question: "Which is the strongest thesis for a spoken analysis of 'Sympathy'?",
            options: [
              "'Sympathy' is a poem about a bird that lives in a cage.",
              "Dunbar uses exclamation marks, similes and repetition.",
              "The poem has three stanzas and each one has seven lines.",
              "On the surface 'Sympathy' describes a trapped bird, but the speaker's insistent 'I know' suggests the cage stands for his own lack of freedom, and the poem turns birdsong from joy into a desperate prayer.",
            ],
            answerIndex: 3,
            hint: "Which option interprets rather than describes?",
            explanation:
              "It moves from surface to deeper meaning and includes the poem's key shift. The technique list is the tempting trap: it sounds expert but makes no argument about meaning.",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-mcq-p2-q11",
            question: "In stanza 3, which word shows where the bird's plea is directed?",
            options: ["Heaven", "glee", "bosom", "bars"],
            answerIndex: 0,
            hint: "'…that upward to ____ he flings'.",
            explanation:
              "The plea is flung 'upward to Heaven', showing it is a prayer to God. 'Glee' is tempting because it is about the song, but the poem says the song is NOT glee.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p2-q12",
            question: "Which spoken sentence best handles two possible readings of the cage?",
            options: [
              "The cage is just a cage, so there is nothing more to say.",
              "The cage means slavery, and anyone who disagrees is wrong.",
              "The cage could represent any loss of freedom; however, knowing Dunbar's parents had been enslaved, I think it most powerfully suggests the experience of African Americans denied freedom.",
              "The cage might mean something but I'm not sure what.",
            ],
            answerIndex: 2,
            hint: "Open to more than one reading, but still reaching a view.",
            explanation:
              "It offers a broad reading, then a more specific one supported by context, and says which it finds most convincing. The 'slavery, and anyone who disagrees is wrong' option is tempting because it names a valid reading, but it shuts down all other interpretations.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p2-q13",
            question: "What is the main effect of the exclamation marks at the end of each stanza?",
            options: [
              "They emphasise the speaker's passionate certainty and emotion",
              "They show that the speaker is joking",
              "They mark the questions the speaker is asking",
              "They show the bird is shouting at its owner",
            ],
            answerIndex: 0,
            hint: "How does 'I know what the caged bird feels!' sound when spoken aloud?",
            explanation:
              "Each stanza ends with a cry of conviction, intensifying the emotion. 'The bird is shouting' is tempting, but the exclamations belong to the speaker's 'I know', not to the bird.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p2-q14",
            question: "Which comment on the poem's FORM is most convincing?",
            options: [
              "It is free verse, which shows the bird's freedom",
              "It is a sonnet with a volta at line 9",
              "It has no stanza breaks, which shows the bird is breathless",
              "Its regular, tightly rhymed seven-line stanzas could mirror the bars of the cage, a pattern the bird cannot escape",
            ],
            answerIndex: 3,
            hint: "Count the stanzas and listen for rhyme.",
            explanation:
              "The poem has three regular, rhymed stanzas of seven lines, and a tight structure can be read as echoing confinement. 'Free verse' is tempting because the theme is freedom, but the poem is strongly rhymed and patterned.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p2-q15",
            question: "Which statement about reading 'Sympathy' as a poem about racial oppression is most accurate?",
            options: [
              "It is the only possible reading, because the poem names slavery directly",
              "It is a widely held reading supported by Dunbar's background, but because the poem never names race it can also speak for anyone who is trapped",
              "It is impossible, because the poem is only about birds",
              "It is wrong, because Dunbar lived after slavery ended",
            ],
            answerIndex: 1,
            hint: "Does the poem itself ever mention race or slavery?",
            explanation:
              "The poem does not name race, so a reading of racial oppression comes from context and is strongly supported, while a broader reading is also valid. The 'names slavery directly' option is tempting if you know the context, but the words of the poem never do.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-mcq-p2-q16",
            question: "Which sentence embeds a quotation most smoothly for speaking aloud?",
            options: [
              "Quote: 'It is not a carol of joy or glee.' Unquote. This shows it is sad.",
              "The poet writes the whole of stanza three, which shows the bird is sad.",
              "The bird's song is 'not a carol of joy' but 'a prayer', which turns a cheerful sound into a cry for help.",
              "In line 18 there is a quotation about joy.",
            ],
            answerIndex: 2,
            hint: "Short phrases woven into your own sentence.",
            explanation:
              "Short quotations sit naturally inside the speaker's own sentence and lead straight into analysis. 'Quote… unquote' is tempting because it signals a quotation, but it sounds clunky; your voice (a slight pause and emphasis) should do that job.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p2-q17",
            question: "Which is the strongest PERSONAL RESPONSE to 'Sympathy'?",
            options: [
              "I liked this poem because it was interesting.",
              "I didn't like it because I don't like birds.",
              "What stayed with me is the idea that a song can be a prayer; it made me realise that people who seem cheerful in public may be hiding pain.",
              "It was quite sad and also good.",
            ],
            answerIndex: 2,
            hint: "Specific, reasoned and connected to the poem's meaning.",
            explanation:
              "The best response names a specific idea from the poem and explains how it changed the speaker's thinking. 'Quite sad and also good' is tempting because it is honest, but it gives no reason or evidence.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-mcq-p2-q18",
            question: "The words 'alas!' and 'ah me' are best described as:",
            options: [
              "Onomatopoeia imitating birdsong",
              "Interjections expressing sorrow",
              "Rhetorical questions",
              "Oxymorons",
            ],
            answerIndex: 1,
            hint: "Short exclamations that express feeling.",
            explanation:
              "'Alas' and 'ah me' are old-fashioned interjections (exclamations) of grief and regret, which make the speaker's sorrow audible. Onomatopoeia is tempting because the poem is about song, but these words express human emotion rather than imitating a sound.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p2-q19",
            question: "A teacher asks: 'Why does the bird beat his wing if it hurts him?' Which answer is best?",
            options: [
              "'Because he is a bird.'",
              "'I don't know, the poem doesn't say.'",
              "'Because the cage is too small.'",
              "'Let me look… He would \"fain\" be \"on the bough a-swing\", so the longing for freedom is stronger than the pain. That makes his struggle seem brave and desperate.'",
            ],
            answerIndex: 3,
            hint: "Return to the text and explain with evidence.",
            explanation:
              "The best answer goes back to the poem, finds evidence and explains its effect. 'The cage is too small' is tempting as a common-sense answer, but it is not what the poem says and is not supported by a quotation.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-mcq-p2-q20",
            question: "Where is the poem's key revelation or turn?",
            options: [
              "Stanza 3, where the bird's song is revealed to be a prayer rather than joy",
              "Stanza 1, where the sun is bright on the upland slopes",
              "The title, which is the only place the theme appears",
              "Stanza 2, line 1, where the bird beats his wing",
            ],
            answerIndex: 0,
            hint: "Where does the poem overturn what we expect?",
            explanation:
              "Stanza 3 overturns our assumption about birdsong: 'It is not a carol of joy or glee, / But a prayer'. Stanza 2 is tempting because the wing-beating is dramatic, but it builds the suffering rather than revealing a new meaning.",
            guideRef: "spot-the-shift",
          },
        ],
      },
      {
        id: "spa-mcq-p3",
        title: "MCQ Paper 3",
        passage: {
          title: "Tiffin",
          source: "Original poem written for this app",
          text:
            "At school I hid my tiffin tin\nthe way you'd hide a bruise —\nthe steel lid squeaking like a secret,\nthe steam of cumin breaking loose.\n\nThe others had their sandwiches,\nwhite bread folded neat as notes;\nmine smelt of Nani's kitchen,\nof mustard seeds, and coats\n\nof turmeric on her fingertips.\nI ate it fast, head bowed,\nand wished my lunch could whisper\ninstead of speaking loud.\n\nBut now I'm grown, I pack it slow:\ndal, rice, a squeeze of lime.\nI lift the lid in every room\nand let it speak this time.",
          note: "tiffin = a packed lunch, often carried in a stacked steel tin (Indian English); Nani = grandmother (mother's mother); dal = a spiced lentil dish. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-mcq-p3-q01",
            question: "Which is the most accurate one-sentence gist of 'Tiffin'?",
            options: [
              "A speaker remembers hiding a home-cooked lunch at school out of embarrassment, but now, as an adult, shares it openly.",
              "A child complains that school lunches are too small.",
              "A grandmother teaches her grandchild to cook dal.",
              "A speaker describes a cooking competition at school.",
            ],
            answerIndex: 0,
            hint: "Notice the change between the first three stanzas and the last one.",
            explanation:
              "The poem moves from hiding the tiffin at school to proudly lifting the lid 'in every room'. The grandmother option is tempting because Nani's kitchen is vivid, but she appears only in the speaker's memory; no cooking lesson happens.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p3-q02",
            extract: "At school I hid my tiffin tin\nthe way you'd hide a bruise —",
            question: "What does the simile 'the way you'd hide a bruise' suggest?",
            options: [
              "The tiffin tin is purple and dented",
              "The speaker was injured at school",
              "The speaker felt the lunch was something painful and shameful to be concealed",
              "The lunch was too hot to hold",
            ],
            answerIndex: 2,
            hint: "Why do people usually hide bruises?",
            explanation:
              "We hide bruises because they hurt and we don't want others to see them, so the simile suggests shame and a kind of emotional pain. 'Injured at school' is tempting because a bruise is an injury, but it is a comparison, not a literal event.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q03",
            extract: "the steel lid squeaking like a secret,\nthe steam of cumin breaking loose.",
            question: "Which sound technique is most prominent in these lines?",
            options: ["Plosive alliteration (p, b sounds)", "Sibilance (repeated s sounds)", "Onomatopoeia only", "Assonance of long o sounds"],
            answerIndex: 1,
            hint: "Read 'steel… squeaking… secret… steam' aloud.",
            explanation:
              "'Steel', 'squeaking', 'secret', 'steam' all repeat the s sound: sibilance. 'Onomatopoeia only' is tempting because 'squeaking' imitates a sound, but the dominant pattern runs across the whole two lines.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q04",
            extract: "the steel lid squeaking like a secret,\nthe steam of cumin breaking loose.",
            question: "What is the most convincing effect of the sibilance here?",
            options: [
              "It makes the poem sound angry and violent",
              "It shows the speaker is speaking very fast",
              "It creates a rhyme with 'bruise'",
              "Its hushed, hissing sound suggests secrecy, while also imitating the escaping steam",
            ],
            answerIndex: 3,
            hint: "What kind of sound is an 's'? When do we make it on purpose?",
            explanation:
              "The soft hiss sounds like whispering ('shh') and like steam, so sound and secrecy work together. 'Angry and violent' is tempting because sibilance can sound sinister in some poems, but here the context is hiding and embarrassment, not threat.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q05",
            extract: "The others had their sandwiches,\nwhite bread folded neat as notes;",
            question: "What does the description of the other children's lunches suggest by contrast?",
            options: [
              "The other children were better cooks",
              "Their lunches seemed plain, tidy and 'normal', making the speaker's food feel different and noticeable",
              "The speaker wanted to swap lunches with everyone",
              "The other children were writing notes during lunch",
            ],
            answerIndex: 1,
            hint: "Think about the connotations of 'white bread' and 'neat'.",
            explanation:
              "'White bread' and 'neat as notes' suggest something plain, orderly and conforming, which makes the speaker's richly scented lunch stand out. 'Writing notes' is tempting if you read the simile literally; the notes are just a comparison for neat folding.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q06",
            extract: "mine smelt of Nani's kitchen,\nof mustard seeds, and coats\n\nof turmeric on her fingertips.",
            question: "What is the effect of the sentence running over the stanza break ('coats / of turmeric')?",
            options: [
              "It shows the poet made a mistake with punctuation",
              "It makes the poem shorter",
              "It shows the speaker has forgotten the end of the sentence",
              "The memory of the grandmother spills across the gap, as though the smell cannot be contained",
            ],
            answerIndex: 3,
            hint: "This is enjambment across a stanza. What 'breaks loose' in stanza 1?",
            explanation:
              "Enjambment across a stanza break makes the memory overflow its container, echoing how the steam 'breaking loose' cannot be held in. The 'forgotten' option is tempting if you think the break is a hesitation, but the sentence continues confidently into vivid detail.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p3-q07",
            question: "Which line marks the poem's volta?",
            options: [
              "'At school I hid my tiffin tin'",
              "'I ate it fast, head bowed,'",
              "'But now I'm grown, I pack it slow:'",
              "'and let it speak this time.'",
            ],
            answerIndex: 2,
            hint: "Look for a turn word and a change of time.",
            explanation:
              "'But now' signals the turn from past shame to present pride. The final line is tempting because it is the emotional climax, but the turn itself happens at the start of the stanza.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p3-q08",
            question: "Which change of TENSE supports the shift?",
            options: [
              "From past tense ('hid', 'ate') to present tense ('pack', 'lift')",
              "From present tense to future tense",
              "From future tense to past tense",
              "There is no change of tense",
            ],
            answerIndex: 0,
            hint: "Compare the verbs in stanza 1 with those in stanza 4.",
            explanation:
              "Stanzas 1–3 use the past ('hid', 'had', 'ate', 'wished'); stanza 4 uses the present ('pack', 'lift', 'let'). 'No change' is tempting if you only notice the narrative voice stays the same, but the verbs clearly shift.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p3-q09",
            extract: "I lift the lid in every room\nand let it speak this time.",
            question: "What does the personification 'let it speak' most strongly suggest?",
            options: [
              "The lunch has started to make noises because it is going off",
              "The speaker now talks while eating",
              "The speaker is lonely and talks to food",
              "The speaker now allows their culture and heritage to be seen and expressed with pride",
            ],
            answerIndex: 3,
            hint: "Earlier the speaker wished the lunch 'could whisper'.",
            explanation:
              "The lunch has stood for the speaker's heritage throughout; now it is allowed to 'speak', the opposite of hiding and whispering. 'Talks while eating' is tempting as a literal reading, but personification here is symbolic.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q10",
            question: "Which best describes the shift in TONE across the poem?",
            options: [
              "From excitement to boredom",
              "From embarrassment and shame to calm pride",
              "From anger to fear",
              "The tone stays the same throughout",
            ],
            answerIndex: 1,
            hint: "Compare 'hide a bruise' with 'let it speak'.",
            explanation:
              "The speaker moves from hiding and eating 'fast, head bowed' to packing lunch 'slow' and sharing it openly. 'Anger to fear' is tempting only if you over-read 'bruise'; the poem's early emotion is shame, not anger.",
            guideRef: "first-read",
          },
          {
            id: "spa-mcq-p3-q11",
            question: "Which is the strongest thesis for a spoken analysis of 'Tiffin'?",
            options: [
              "This poem is about lunch.",
              "The poet uses similes, sibilance and personification.",
              "On the surface 'Tiffin' is about a packed lunch, but really it traces a journey from hiding one's cultural identity to owning it proudly, with food standing for family and heritage.",
              "The poem has four stanzas and mentions dal.",
            ],
            answerIndex: 2,
            hint: "Surface → deeper meaning → link to the shift.",
            explanation:
              "It interprets the lunch as a symbol and identifies the journey the poem takes. The technique list is tempting but makes no argument.",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-mcq-p3-q12",
            question: "Which quotation best supports the point that the speaker once felt ashamed?",
            options: [
              "'the way you'd hide a bruise'",
              "'dal, rice, a squeeze of lime'",
              "'I lift the lid in every room'",
              "'white bread folded neat as notes'",
            ],
            answerIndex: 0,
            hint: "Which quotation is about the speaker's own feelings?",
            explanation:
              "Hiding the tin 'the way you'd hide a bruise' directly shows concealment and pain. 'White bread folded neat as notes' is tempting because it creates the contrast that causes the shame, but it describes the other children, not the speaker's feelings.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q13",
            question: "Which theme is most central to 'Tiffin'?",
            options: [
              "Healthy eating",
              "Friendship and betrayal",
              "Identity, culture and belonging",
              "War and conflict",
            ],
            answerIndex: 2,
            hint: "What does the lunch represent?",
            explanation:
              "The food stands for the speaker's family and cultural heritage, and the poem explores fitting in versus being yourself. Healthy eating is tempting because the poem is literally about lunch, but that is surface, not theme.",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-mcq-p3-q14",
            extract: "But now I'm grown, I pack it slow:\ndal, rice, a squeeze of lime.",
            question: "What is the effect of the calm list 'dal, rice, a squeeze of lime'?",
            options: [
              "It shows the speaker is hungry",
              "Its unhurried, simple rhythm reflects the speaker's new confidence, in contrast to eating 'fast' as a child",
              "It is a recipe the reader should follow",
              "It shows the speaker no longer likes spicy food",
            ],
            answerIndex: 1,
            hint: "Compare 'pack it slow' with 'I ate it fast'.",
            explanation:
              "The short, steady list matches 'slow', showing calm ownership instead of rushed concealment. 'Hungry' is tempting from the food words, but the point is the change in pace and attitude.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q15",
            question: "What does the reference to 'Nani's kitchen' add to the poem?",
            options: [
              "It links the food to family, love and heritage, so hiding the lunch also means hiding part of the family",
              "It tells us the speaker's grandmother works at the school",
              "It shows the grandmother is a professional chef",
              "It explains why the lunch is cold",
            ],
            answerIndex: 0,
            hint: "Who made this food, and what does that make it stand for?",
            explanation:
              "Naming Nani ties the lunch to family memory ('turmeric on her fingertips'), raising the stakes of hiding it. 'Works at the school' is tempting if you place the kitchen at school, but it is clearly the family home.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p3-q16",
            question: "Which is the WEAKEST piece of spoken analysis of 'Tiffin'?",
            options: [
              "The simile 'hide a bruise' suggests shame that feels almost physical.",
              "The tense shift from 'hid' to 'pack' marks the change from childhood shame to adult pride.",
              "The enjambment over the stanza break lets Nani's memory spill over, like the steam breaking loose.",
              "There is a simile in the first stanza and some personification at the end.",
            ],
            answerIndex: 3,
            hint: "Which one never explains an effect?",
            explanation:
              "Naming a simile and personification without saying what they do is identification, not analysis. The other options each connect a technique to meaning.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-mcq-p3-q17",
            question: "Which phrase best signposts the start of a personal response?",
            options: [
              "'Another technique is…'",
              "'What struck me most personally was…'",
              "'In conclusion, the poem has four stanzas.'",
              "'Line 13 says…'",
            ],
            answerIndex: 1,
            hint: "It should sound like YOUR view.",
            explanation:
              "'What struck me most personally' clearly announces your own response. 'In conclusion…' is tempting because it is also a signpost, but it introduces the ending, and here it only states a fact.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p3-q18",
            extract: "and let it speak this time.",
            question: "Which detail best supports reading the ending as BITTERSWEET rather than purely triumphant?",
            options: [
              "'this time' implies there were earlier times when the speaker silenced it, so the pride is shadowed by memories of shame",
              "The poem ends with a full stop",
              "Lime is a sour fruit",
              "The lid is lifted in every room",
            ],
            answerIndex: 0,
            hint: "Which words look backwards as well as forwards?",
            explanation:
              "'This time' quietly recalls all the other times, so the victory carries regret. The lime option is tempting as a clever link to sourness, but it would be over-reading a single ingredient without support from the speaker's feelings.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-mcq-p3-q19",
            question: "What is the rhyme pattern of 'Tiffin'?",
            options: [
              "Rhyming couplets (AABB)",
              "No rhyme at all",
              "Every line rhymes (AAAA)",
              "Lines 2 and 4 of each stanza rhyme or half-rhyme (ABCB)",
            ],
            answerIndex: 3,
            hint: "Check 'bruise'/'loose', 'notes'/'coats', 'lime'/'time'.",
            explanation:
              "Lines 2 and 4 pair up ('bruise'/'loose', 'notes'/'coats', 'bowed'/'loud', 'lime'/'time'), some as half-rhymes. Couplets are tempting if you notice rhyme but not where it falls.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p3-q20",
            question: "A teacher asks: 'Is this poem really just about food?' Which answer is best?",
            options: [
              "'Yes, it's about food.'",
              "'No, it's about racism.'",
              "'Partly — the food is real and vivid, but it seems to stand for the speaker's heritage. When the lunch is finally allowed to \"speak\", the speaker is really letting their identity be heard.'",
              "'I don't know what else it could be about.'",
            ],
            answerIndex: 2,
            hint: "Acknowledge the literal, then argue the symbolic with evidence.",
            explanation:
              "The best answer accepts the literal meaning, then argues the symbolic reading with a quotation. 'It's about racism' is tempting because exclusion is hinted at, but the poem never shows racism directly, so stating it flatly goes beyond the evidence.",
            guideRef: "follow-up-questions",
          },
        ],
      },
      {
        id: "spa-mcq-p4",
        title: "MCQ Paper 4",
        passage: {
          title: "Bilingual",
          source: "Original poem written for this app",
          text:
            "At home my words wear slippers;\nthey shuffle, warm and slow,\nthrough rooms my mother painted\nin a language I half know.\n\nAt school my words wear uniform,\npressed and buttoned to the chin;\nthey raise their hands, they wait their turn,\nthey never let the warm air in.\n\nSome nights I lie awake and hear\nthem arguing in the dark —\nthe slippers and the uniform,\neach trying to make its mark.\n\nBut dreams don't check for passports.\nIn sleep they share one bed,\nand I wake up fluent in myself,\nboth languages in my head.",
          note: "bilingual = able to speak two languages; fluent = able to speak easily and naturally. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-mcq-p4-q01",
            question: "Which extended metaphor runs through the first three stanzas?",
            options: [
              "Words as birds",
              "School as a prison",
              "Language as a river",
              "Words as clothes (slippers and uniform)",
            ],
            answerIndex: 3,
            hint: "What do the words 'wear'?",
            explanation:
              "The speaker's two languages are dressed in 'slippers' and 'uniform', and this image develops across three stanzas. 'School as a prison' is tempting because of 'buttoned to the chin', but the poem never calls school a prison.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q02",
            extract: "At home my words wear slippers;\nthey shuffle, warm and slow,",
            question: "What are the main connotations of 'slippers' here?",
            options: [
              "Danger and slipping over",
              "Comfort, relaxation and being at home",
              "Wealth and luxury",
              "Laziness and failure",
            ],
            answerIndex: 1,
            hint: "When and where do you wear slippers?",
            explanation:
              "Slippers suggest comfort, warmth and ease, so the home language feels relaxed and safe. 'Laziness' is tempting because of 'shuffle' and 'slow', but 'warm' shows the poem views this gently, not critically.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q03",
            extract: "At school my words wear uniform,\npressed and buttoned to the chin;",
            question: "What does 'pressed and buttoned to the chin' suggest about the speaker's school language?",
            options: [
              "It is untidy and careless",
              "It is warm and welcoming",
              "It is formal, controlled and restricted",
              "It is dangerous and aggressive",
            ],
            answerIndex: 2,
            hint: "Imagine being buttoned up to the chin all day.",
            explanation:
              "Ironed and buttoned-up clothing suggests correctness and rules, but also tightness, even a slight sense of being choked. 'Warm and welcoming' is the opposite of the next line's 'never let the warm air in'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q04",
            extract: "they never let the warm air in.",
            question: "What does this line suggest about the school language?",
            options: [
              "It shuts out the warmth and feeling associated with home",
              "The school has air-conditioning",
              "The speaker dislikes hot weather",
              "The speaker speaks too quickly at school",
            ],
            answerIndex: 0,
            hint: "Where did the word 'warm' appear earlier in the poem?",
            explanation:
              "'Warm' links back to the home words ('warm and slow'), so school language keeps out the emotional warmth of home. The air-conditioning option is tempting as a Singapore joke, but it reads the metaphor literally.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q05",
            extract: "through rooms my mother painted\nin a language I half know.",
            question: "What does 'a language I half know' suggest?",
            options: [
              "The speaker is lying about speaking the language",
              "The mother is a professional painter",
              "The speaker is not fully fluent in the family's language, hinting at a partial distance from their heritage",
              "The speaker has forgotten how to speak at all",
            ],
            answerIndex: 2,
            hint: "'Half' is the key word.",
            explanation:
              "'Half know' suggests the home language is loved but not fully owned, a common experience for children growing up between cultures. 'Professional painter' is tempting as a literal reading, but the 'rooms… painted / in a language' are a metaphor for a home shaped by the mother's language.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q06",
            extract: "Some nights I lie awake and hear\nthem arguing in the dark —",
            question: "What does the personification of the languages 'arguing in the dark' suggest?",
            options: [
              "An inner conflict between two parts of the speaker's identity",
              "The speaker's parents are arguing",
              "There are noisy neighbours",
              "The speaker is having a nightmare about school",
            ],
            answerIndex: 0,
            hint: "'Them' refers back to the speaker's words.",
            explanation:
              "'Them' are the speaker's two sets of words, so the argument happens inside the speaker: an identity conflict. 'Parents arguing' is tempting because of the night-time setting, but the next lines name the arguers as 'the slippers and the uniform'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q07",
            question: "Which line marks the volta?",
            options: [
              "'At school my words wear uniform,'",
              "'But dreams don't check for passports.'",
              "'each trying to make its mark.'",
              "'both languages in my head.'",
            ],
            answerIndex: 1,
            hint: "Find the turn word.",
            explanation:
              "'But' turns the poem from conflict to resolution. The last line is tempting because it states the resolution, but the turn itself comes at the start of stanza 4.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p4-q08",
            extract: "But dreams don't check for passports.",
            question: "What are the most relevant connotations of 'passports' here?",
            options: [
              "Holidays and fun",
              "Photographs and appearance",
              "Paperwork and homework",
              "Borders, nationality and permission to cross from one country to another",
            ],
            answerIndex: 3,
            hint: "What does a passport control?",
            explanation:
              "Passports control who may cross borders, so saying dreams don't check them suggests the boundary between the two cultures disappears in sleep. 'Holidays' is tempting as an everyday association, but it does not fit the idea of permission and belonging.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q09",
            extract: "and I wake up fluent in myself,",
            question: "What does 'fluent in myself' most strongly suggest?",
            options: [
              "The speaker finally feels at ease with a whole identity that combines both languages",
              "The speaker has learned a third language",
              "The speaker talks to themselves in the morning",
              "The speaker has forgotten the school language",
            ],
            answerIndex: 0,
            hint: "We are usually fluent in a language. What does it mean to be fluent in yourself?",
            explanation:
              "Applying 'fluent' to the self suggests ease and wholeness: both languages are part of one identity ('both languages in my head'). 'Forgotten the school language' is tempting if you think one side wins, but the final line keeps both.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q10",
            question: "Which best describes the poem's STRUCTURE?",
            options: [
              "A single unchanging description",
              "A story told in reverse order",
              "Two contrasting stanzas (home, school), then conflict, then resolution",
              "A question-and-answer dialogue between two people",
            ],
            answerIndex: 2,
            hint: "What does each stanza do?",
            explanation:
              "Stanza 1 is home, stanza 2 is school, stanza 3 is conflict, stanza 4 resolves it. The dialogue option is tempting because of 'arguing', but we never hear the two voices speak.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p4-q11",
            question: "Which is the strongest thesis for a spoken analysis of 'Bilingual'?",
            options: [
              "This poem is about speaking two languages.",
              "On the surface the poem compares home and school language, but really it explores the struggle to combine two parts of one identity, which is resolved, perhaps surprisingly, in dreams.",
              "The poet uses metaphor, personification and rhyme.",
              "The poem is sixteen lines long and has a full stop at the end.",
            ],
            answerIndex: 1,
            hint: "Interpretation plus the shift.",
            explanation:
              "It interprets the poem as being about identity and includes the turn to resolution. 'This poem is about speaking two languages' is tempting because it is true, but it is only the surface gist.",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-mcq-p4-q12",
            extract: "they raise their hands, they wait their turn,\nthey never let the warm air in.",
            question: "Which technique is created by the repeated 'they' at the start of each clause?",
            options: ["Oxymoron", "Onomatopoeia", "Pathetic fallacy", "Anaphora"],
            answerIndex: 3,
            hint: "Repetition at the START of clauses or lines.",
            explanation:
              "Anaphora is the repetition of a word at the beginning of successive clauses. Pathetic fallacy is tempting because 'warm air' is about weather, but pathetic fallacy means weather reflecting emotion, which is not what the repeated 'they' does.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q13",
            extract: "they raise their hands, they wait their turn,\nthey never let the warm air in.",
            question: "What is the effect of this anaphora?",
            options: [
              "It makes the school words sound wild and rebellious",
              "It shows the speaker is confused",
              "It creates a joyful, singing rhythm",
              "It sounds regimented and repetitive, like a list of school rules being obeyed",
            ],
            answerIndex: 3,
            hint: "What else in school is repetitive and rule-bound?",
            explanation:
              "The drumming 'they… they… they' mimics routine and obedience. 'Joyful, singing rhythm' is tempting because repetition can be musical, but the content (waiting, raising hands, keeping warmth out) is restrictive.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q14",
            question: "What is the rhyme pattern of 'Bilingual'?",
            options: [
              "Rhyming couplets (AABB)",
              "Alternate rhyme on every line (ABAB)",
              "Lines 2 and 4 of each stanza rhyme (ABCB)",
              "No rhyme at all",
            ],
            answerIndex: 2,
            hint: "Check 'slow'/'know', 'chin'/'in', 'dark'/'mark', 'bed'/'head'.",
            explanation:
              "Only lines 2 and 4 rhyme in each stanza. ABAB is tempting, but lines 1 and 3 ('slippers'/'painted', 'uniform'/'turn') do not rhyme.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-mcq-p4-q15",
            question: "Which is the strongest PERSONAL RESPONSE to 'Bilingual'?",
            options: [
              "I liked it because it rhymes.",
              "The line 'fluent in myself' stayed with me, because it suggests identity is something you can grow into, not just inherit; it made me think about how many students here switch languages every day.",
              "It was good and quite relatable.",
              "I didn't understand it so I didn't like it.",
            ],
            answerIndex: 1,
            hint: "Specific line + reason + connection.",
            explanation:
              "The best response quotes a specific line, explains its meaning and connects it thoughtfully to life. 'Good and quite relatable' is tempting because it is a real reaction, but it gives no reason or evidence.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-mcq-p4-q16",
            question: "A teacher asks: 'Is the ending too neat? Can the conflict really be solved by sleeping?' Which answer is best?",
            options: [
              "'Perhaps — but I think the point is that the solution only happens in dreams, so the poem may be hopeful rather than realistic. The arguing \"Some nights\" suggests the conflict could return.'",
              "'No, the ending is perfect.'",
              "'Yes, the poem is bad.'",
              "'I don't know, I didn't think about that.'",
            ],
            answerIndex: 0,
            hint: "Accept the challenge, return to the text, refine your view.",
            explanation:
              "The best answer takes the challenge seriously, uses evidence ('Some nights') and refines the reading. 'No, the ending is perfect' is tempting because it defends your talk, but it refuses to engage with the question.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-mcq-p4-q17",
            question: "When you quote 'fluent in myself' aloud in your talk, what should you do?",
            options: [
              "Say 'quote… unquote' around it",
              "Read the whole stanza so the context is clear",
              "Rush it so you don't run out of time",
              "Slow down slightly and give the phrase gentle emphasis, embedded in your own sentence",
            ],
            answerIndex: 3,
            hint: "Your voice does the job of the quotation marks.",
            explanation:
              "A short pause and gentle emphasis let the listener hear the quotation, and embedding keeps your sentence fluent. Reading the whole stanza is tempting for context, but long quotations eat time and hide your own thinking.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-mcq-p4-q18",
            question: "Which quotation best supports the point that the speaker feels pulled between two identities?",
            options: [
              "'At home my words wear slippers'",
              "'both languages in my head'",
              "'them arguing in the dark'",
              "'they raise their hands'",
            ],
            answerIndex: 2,
            hint: "Which one shows conflict?",
            explanation:
              "'Arguing' shows the two sides in conflict inside the speaker. 'Both languages in my head' is tempting because it mentions both identities, but it comes after the resolution and shows them coexisting, not pulling apart.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-mcq-p4-q19",
            question: "You have four minutes. How should you organise your analysis of 'Bilingual'?",
            options: [
              "A thesis, three developed points (language, structure, form), a personal response and a conclusion",
              "Go through the poem line by line until time runs out",
              "Name every technique you can find, one sentence each",
              "Read the poem aloud, then say whether you liked it",
            ],
            answerIndex: 0,
            hint: "Depth beats breadth.",
            explanation:
              "A clear structure with three developed points lets you analyse deeply and still finish. Line-by-line is tempting because it feels thorough, but it usually becomes retelling and runs out of time before the volta.",
            guideRef: "planning-the-talk",
          },
          {
            id: "spa-mcq-p4-q20",
            question: "The word 'warm' appears in both stanza 1 and stanza 2. Which comment is most perceptive?",
            options: [
              "It is a mistake; poets should not repeat words.",
              "The echo links the stanzas: the home words are 'warm', and the school words 'never let the warm air in', so school shuts out exactly what home offers.",
              "It shows the poem is set in a hot country.",
              "It tells us the speaker likes summer.",
            ],
            answerIndex: 1,
            hint: "Repeated words in poems are rarely accidental.",
            explanation:
              "Tracking a repeated word across stanzas reveals a structural contrast: warmth belongs to home and is excluded at school. 'Set in a hot country' is tempting as a literal reading but ignores the metaphor.",
            guideRef: "spot-the-shift",
          },
        ],
      },
      ...spokenPoemAnalysisExtraMcqPapers,
    ],
    qaPapers: [
      {
        id: "spa-qa-p1",
        title: "Written Paper 1",
        passage: {
          title: "The Lake Isle of Innisfree",
          source: "W. B. Yeats (1865–1939), published 1890",
          text:
            "I will arise and go now, and go to Innisfree,\nAnd a small cabin build there, of clay and wattles made;\nNine bean-rows will I have there, a hive for the honey-bee,\nAnd live alone in the bee-loud glade.\n\nAnd I shall have some peace there, for peace comes dropping slow,\nDropping from the veils of the morning to where the cricket sings;\nThere midnight's all a glimmer, and noon a purple glow,\nAnd evening full of the linnet's wings.\n\nI will arise and go now, for always night and day\nI hear lake water lapping with low sounds by the shore;\nWhile I stand on the roadway, or on the pavements grey,\nI hear it in the deep heart's core.",
          note: "Innisfree = a small island on a lake in the west of Ireland; wattles = woven sticks; glade = a clearing in a wood; linnet = a small songbird. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-qa-p1-q01",
            question: "Using TSST, identify the SPEAKER and the SITUATION of the poem.",
            marks: 2,
            hint: "Who says 'I will arise'? And where is he standing in stanza 3?",
            modelAnswer:
              "The speaker is an 'I' who longs to leave his current life and live simply on the island of Innisfree. The situation is that he is actually standing in a town or city ('on the roadway, or on the pavements grey'), imagining the island and hearing its lake water in his mind.",
            markScheme: [
              {
                point: "Speaker: a first-person 'I' who longs to go to / live on Innisfree",
                keywords: ["longs", "wants to go", "wishes", "dreams", "escape", "live on", "desire"],
              },
              {
                point: "Situation: he is in a city/town, imagining the island",
                keywords: ["city", "town", "roadway", "pavements", "urban", "imagining", "in his head"],
              },
            ],
            commonError: "Assuming he is already on the island, missing the reveal in stanza 3 that he is standing on grey pavements.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p1-q02",
            extract: "And I shall have some peace there, for peace comes dropping slow,\nDropping from the veils of the morning to where the cricket sings;",
            question: "Analyse how Yeats presents peace in these lines.",
            marks: 3,
            hint: "Peace 'comes dropping'. What else drops slowly in the morning?",
            modelAnswer:
              "Yeats presents peace almost as something physical that falls gently, like dew or soft rain: it 'comes dropping slow'. The repetition of 'dropping' across the line ending slows the rhythm, so we experience the gradual arrival of calm. 'Veils of the morning' suggests soft mist lifting, which makes peace seem delicate and natural, something that cannot be rushed but must be waited for in the right place.",
            markScheme: [
              {
                point: "Peace is made physical/personified, falling like dew, rain or mist",
                keywords: ["dew", "rain", "mist", "falls", "physical", "personif", "liquid"],
              },
              {
                point: "Repetition of 'dropping' slows the pace / shows gradual arrival",
                keywords: ["repetition", "repeated", "dropping", "slow", "gradual", "pace"],
              },
              {
                point: "Effect: peace is gentle, natural, cannot be rushed",
                keywords: ["gentle", "natural", "soft", "delicate", "rushed", "calm", "patience"],
              },
            ],
            commonError: "Saying 'peace comes dropping slow is a metaphor' without explaining what it suggests about peace.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p1-q03",
            question: "Where is the shift in this poem, and why does it matter?",
            marks: 4,
            hint: "Look at the third line of stanza 3.",
            modelAnswer:
              "The shift comes in the final stanza with 'While I stand on the roadway, or on the pavements grey'. Until now we have been inside the speaker's dream of the island, but suddenly we discover he is in a grey city. The colour 'grey' contrasts sharply with the 'purple glow' of Innisfree, so the dull present makes the dream more beautiful and more painful. This matters because it changes the poem from a plan to escape into a poem of longing: Innisfree may exist only 'in the deep heart's core'.",
            markScheme: [
              {
                point: "Locates the shift: 'While I stand on the roadway / pavements grey' (stanza 3)",
                keywords: ["roadway", "pavements", "stanza 3", "third stanza", "final stanza", "pavements grey"],
              },
              {
                point: "Explains the reveal: he is in a city, not on the island",
                keywords: ["city", "town", "urban", "not on the island", "reality", "present"],
              },
              {
                point: "Notes the contrast (grey vs purple / nature vs city)",
                keywords: ["grey", "purple", "contrast", "dull", "colour", "nature"],
              },
              {
                point: "Explains why it matters: longing, a dream that may never be reached / the island is internal",
                keywords: ["longing", "dream", "heart", "never go", "inside", "yearning", "memory"],
              },
            ],
            commonError: "Naming the shift without explaining how it changes the meaning of the whole poem.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p1-q04",
            question: "Explain the effect of repeating 'I will arise and go now' at the start of stanzas 1 and 3.",
            marks: 3,
            hint: "How does the phrase sound? How does its meaning change the second time?",
            modelAnswer:
              "The phrase sounds firm and decisive, like a vow: 'will' is determined and 'now' is urgent. Some readers hear an echo of the Bible's prodigal son, who says 'I will arise and go to my father', which gives the speaker's journey a sense of returning home. Repeating it in stanza 3 creates a cyclical structure, but now it sounds more like a longing he keeps repeating than a plan he will act on, because we learn he is still standing in the city.",
            markScheme: [
              {
                point: "The phrase sounds determined, decisive or urgent",
                keywords: ["determined", "decisive", "urgent", "firm", "promise", "vow", "resolve"],
              },
              {
                point: "Identifies the repetition / cyclical structure",
                keywords: ["cyclical", "repetition", "repeated", "circular", "refrain", "returns"],
              },
              {
                point: "Explains a change in meaning or further connotation (longing not action; biblical echo of return)",
                keywords: ["longing", "never", "still", "dream", "bible", "prodigal", "return home"],
              },
            ],
            commonError: "Just saying 'it is repeated for emphasis' without saying what is emphasised or how the meaning shifts.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p1-q05",
            extract: "I hear lake water lapping with low sounds by the shore;",
            question: "Analyse the sound effects in this line.",
            marks: 3,
            hint: "Read it aloud. Which consonant keeps coming back?",
            modelAnswer:
              "The alliteration of the soft 'l' sound in 'lake', 'lapping', 'low' imitates the gentle movement of small waves, and 'lapping' is also onomatopoeic. The long vowels in 'low' and 'shore' slow the line down, so the sound feels soothing and rhythmic, like water on a shore. This shows how powerfully the memory of the lake calms the speaker, even though he can only hear it in his mind.",
            markScheme: [
              {
                point: "Identifies l-alliteration / onomatopoeia ('lapping')",
                keywords: ["alliteration", "l sound", "'l'", "onomatopoeia", "lapping", "liquid"],
              },
              {
                point: "Effect: imitates gentle waves / soothing, rhythmic sound",
                keywords: ["waves", "gentle", "soothing", "calm", "soft", "rhythm", "lulling"],
              },
              {
                point: "Links to the speaker's longing / the sound lives in his mind",
                keywords: ["longing", "memory", "mind", "imagin", "heart", "comfort"],
              },
            ],
            commonError: "Spotting the alliteration but not explaining what the soft 'l' sound actually creates.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p1-q06",
            question: "Write an 'On the surface… but really…' thesis for 'The Lake Isle of Innisfree'.",
            marks: 2,
            hint: "Surface = escaping to an island. Deeper = ?",
            modelAnswer:
              "On the surface, 'The Lake Isle of Innisfree' is about a man planning to escape to a peaceful island, but really it is a poem about longing for a place that lives in the heart, a peace he may never reach while he stands on 'the pavements grey'.",
            markScheme: [
              {
                point: "Accurate surface gist (escape to island / simple life in nature)",
                keywords: ["escape", "island", "nature", "cabin", "simple life", "go to"],
              },
              {
                point: "Deeper interpretation (longing, memory, inner peace, home)",
                keywords: ["longing", "heart", "memory", "inner", "home", "yearning", "never reach"],
              },
            ],
            commonError: "Writing two surface statements ('it is about an island and he wants to build a cabin').",
            guideRef: "building-a-thesis",
          },
          {
            id: "spa-qa-p1-q07",
            question: "Comment on the poem's FORM: its stanzas, line lengths and rhyme. How do they suit its meaning?",
            marks: 4,
            hint: "Compare the first three lines of each stanza with the fourth.",
            modelAnswer:
              "The poem has three quatrains with a regular ABAB rhyme scheme, which gives it a steady, calm, song-like quality, fitting a vision of peace. The first three lines of each stanza are long and flowing, but the fourth is noticeably shorter ('And live alone in the bee-loud glade'). This could suggest waves rolling in and then settling, or a long breath followed by stillness. The regularity mirrors the ordered, simple life the speaker dreams of.",
            markScheme: [
              {
                point: "Identifies three quatrains / regular stanzas",
                keywords: ["quatrain", "three stanzas", "four lines", "regular", "stanzas"],
              },
              {
                point: "Identifies ABAB / regular rhyme and its calm effect",
                keywords: ["abab", "rhyme", "alternate", "song", "musical", "calm"],
              },
              {
                point: "Notes the long lines with a shorter fourth line",
                keywords: ["shorter", "short line", "fourth line", "long lines", "line length"],
              },
              {
                point: "Links form to meaning (waves, settling, peace, ordered life)",
                keywords: ["waves", "settling", "peace", "stillness", "ordered", "breath", "tide"],
              },
            ],
            commonError: "Describing the form ('it has three stanzas') without linking it to the poem's meaning.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p1-q08",
            question:
              "Write a brief cue card (notes, not full sentences) for a four-minute talk on this poem. Include a thesis and one point each on language, structure and form.",
            marks: 4,
            hint: "Keywords, short quotations, arrows, effect words.",
            modelAnswer:
              "THESIS: escape to nature → but stuck in grey city → Innisfree = longing in the heart\n1 LANG: 'bee-loud glade' → compound adj → humming, alive; 'peace comes dropping slow' → like dew, gentle\n2 STRUCT: 'I will arise and go now' ×2 → determined → cyclical; SHIFT 'pavements grey' → in city! grey vs purple\n3 FORM: 3 quatrains, ABAB → calm; long lines + short 4th → waves settling\nME: 'deep heart's core' → sincere; makes me think of a place I miss\nEND: longing > escape",
            markScheme: [
              {
                point: "A clear thesis noted briefly",
                keywords: ["thesis", "longing", "escape", "heart", "big idea", "overview"],
              },
              {
                point: "A language point with quotation and effect",
                keywords: ["bee-loud", "dropping slow", "purple glow", "glimmer", "lapping", "language"],
              },
              {
                point: "A structure point (shift / repetition / cyclical)",
                keywords: ["shift", "pavements", "roadway", "arise", "cyclical", "structure", "volta"],
              },
              {
                point: "A form point (quatrains / rhyme / line length)",
                keywords: ["quatrain", "abab", "rhyme", "line length", "short line", "form"],
              },
            ],
            commonError: "Writing a full paragraph script instead of brief notes, which tempts you to read aloud.",
            guideRef: "planning-the-talk",
          },
          {
            id: "spa-qa-p1-q09",
            extract: "While I stand on the roadway, or on the pavements grey,\nI hear it in the deep heart's core.",
            question: "Give a personal response to the ending of the poem. Explain what affects you and why.",
            marks: 3,
            hint: "Name a specific phrase, say how it made you feel or think, and explain why.",
            modelAnswer:
              "What moves me most is the final phrase 'deep heart's core'. Three heavy, stressed words in a row make the line slow and sincere, as if he is speaking from the very centre of himself. I find it bittersweet: the island is beautiful, but he can only reach it inside his heart while he stands on grey pavements. It made me think of how a place you have left, like a grandparent's home, can stay with you more strongly than where you actually are.",
            markScheme: [
              {
                point: "Names a specific phrase or moment from the ending",
                keywords: ["deep heart's core", "heart's core", "pavements grey", "roadway", "i hear it"],
              },
              {
                point: "Explains a feeling or reaction with a reason",
                keywords: ["moves me", "bittersweet", "sad", "struck", "affects", "touching", "because"],
              },
              {
                point: "Connects to wider life or a deeper idea (home, memory, longing)",
                keywords: ["home", "memory", "miss", "longing", "place", "remind", "my own"],
              },
            ],
            commonError: "Saying only 'I liked the ending because it was nice' with no specific quotation or reason.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-qa-p1-q10",
            question:
              "Rewrite this weak spoken analysis to make it strong: 'Yeats uses colour. He says purple. This is effective.'",
            marks: 3,
            hint: "Embed the quotation, explore connotations, link to the big idea.",
            modelAnswer:
              "Yeats paints Innisfree with magical colour: 'noon a purple glow'. Purple has connotations of richness and even royalty, and 'glow' suggests warm, soft light, so the island seems almost enchanted. This makes the 'pavements grey' of the final stanza feel even duller, showing how strongly the speaker longs for a more vivid, peaceful life.",
            markScheme: [
              {
                point: "Embeds a precise quotation",
                keywords: ["purple glow", "noon a purple", "glimmer", "midnight"],
              },
              {
                point: "Explores connotations of the colour / light",
                keywords: ["royal", "rich", "magical", "enchanted", "warm", "dreamlike", "vivid"],
              },
              {
                point: "Links to the contrast or the big idea (grey city, longing)",
                keywords: ["grey", "contrast", "longing", "city", "pavements", "dull"],
              },
            ],
            commonError: "Adding more techniques instead of deepening the explanation of the one already chosen.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-qa-p1-q11",
            question:
              "Your teacher asks: 'You said this is a poem about escape. Is the speaker actually ever going to go?' Write your spoken answer (about 45–60 seconds).",
            marks: 5,
            hint: "Use PACE: Pause, Answer directly, Cite the poem, Extend or Evaluate.",
            modelAnswer:
              "That's a really good question — let me look at the last stanza again. I think perhaps he isn't. The repeated 'I will arise and go now' sounds determined, but by the third stanza we learn he is standing 'on the pavements grey', and the lake is something he hears 'in the deep heart's core', not with his ears. So I'd adjust my thesis: the poem is less about escaping and more about longing. Innisfree might be partly a memory or a dream he carries with him. That actually makes the poem sadder, but also more universal, because most of us have a place like that which we can't simply go back to.",
            markScheme: [
              {
                point: "Pauses / acknowledges and returns to the text",
                keywords: ["let me look", "good question", "interesting", "look again", "pause"],
              },
              {
                point: "Gives a direct answer",
                keywords: ["perhaps not", "isn't", "may never", "probably not", "not going", "might not"],
              },
              {
                point: "Supports with evidence from stanza 3",
                keywords: ["pavements grey", "roadway", "heart's core", "deep heart", "stand on"],
              },
              {
                point: "Adjusts or refines the original thesis (longing rather than escape)",
                keywords: ["adjust", "longing", "rather than", "more about", "refine", "dream"],
              },
              {
                point: "Extends or evaluates (universal, sadder, memory)",
                keywords: ["universal", "sadder", "memory", "all of us", "most of us", "bittersweet"],
              },
            ],
            commonError: "Either refusing to budge from the original thesis or abandoning it completely, instead of refining it with evidence.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-qa-p1-q12",
            question:
              "Write the opening 30 seconds AND your first developed point (on language) of a spoken analysis of 'The Lake Isle of Innisfree'. Write it as you would say it.",
            marks: 6,
            hint: "Title and poet, gist, thesis, signpost, embedded quotation, technique, connotation, link back.",
            modelAnswer:
              "W. B. Yeats's 'The Lake Isle of Innisfree' describes a speaker who dreams of leaving everything to live alone on a small island. On the surface it's a poem about escaping to nature, but I think it's really about longing — for a peace the speaker may only ever find in his imagination. [pause]\n\nMy first point is about how Yeats makes Innisfree feel alive with sound. He invents the compound adjective 'bee-loud' to describe the glade, so the clearing seems to hum. It's surprising that he uses 'loud' about a peaceful place, but this is a natural, living loudness — completely different from the noise of a city. Later, 'lake water lapping with low sounds' uses soft 'l' alliteration that imitates the gentle waves. Together these sounds make Innisfree feel so real that the speaker can hear it even while standing on grey pavements, which supports my idea that this is a poem of longing rather than a real journey.",
            markScheme: [
              {
                point: "Introduces title, poet and gist",
                keywords: ["yeats", "innisfree", "describes", "island", "speaker"],
              },
              {
                point: "States an interpretive thesis",
                keywords: ["on the surface", "really", "longing", "i think", "but really"],
              },
              {
                point: "Uses signposting",
                keywords: ["my first point", "firstly", "first point", "moving on", "to begin"],
              },
              {
                point: "Embeds a precise quotation",
                keywords: ["bee-loud", "lapping", "dropping slow", "purple glow", "glimmer"],
              },
              {
                point: "Names a technique and explains its effect/connotation",
                keywords: ["compound", "alliteration", "onomatopoeia", "hum", "gentle", "imitates", "connotation"],
              },
              {
                point: "Links the point back to the thesis",
                keywords: ["supports my", "links to", "this shows", "longing", "back to", "my idea"],
              },
            ],
            commonError: "Starting with 'This poem is about…' and retelling, so the thesis is missing and the point has nothing to prove.",
            guideRef: "planning-the-talk",
          },
        ],
      },
      {
        id: "spa-qa-p2",
        title: "Written Paper 2",
        passage: {
          title: "Remember",
          source: "Christina Rossetti (1830–1894), written 1849, published 1862",
          text:
            "Remember me when I am gone away,\nGone far away into the silent land;\nWhen you can no more hold me by the hand,\nNor I half turn to go yet turning stay.\nRemember me when no more day by day\nYou tell me of our future that you planned:\nOnly remember me; you understand\nIt will be late to counsel then or pray.\nYet if you should forget me for a while\nAnd afterwards remember, do not grieve:\nFor if the darkness and corruption leave\nA vestige of the thoughts that once I had,\nBetter by far you should forget and smile\nThan that you should remember and be sad.",
          note: "counsel = advise; corruption = decay; vestige = a last trace. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-qa-p2-q01",
            question: "Using TSST, identify the speaker and the situation of 'Remember'.",
            marks: 2,
            hint: "Where is the speaker 'gone away' to? Who is 'you'?",
            modelAnswer:
              "The speaker is someone imagining her own death, addressing a loved one (possibly a fiancé, since they have 'planned' a future together). The situation is a farewell: she asks to be remembered after she has died.",
            markScheme: [
              {
                point: "Speaker is imagining/facing her own death",
                keywords: ["death", "dying", "die", "dead", "gone away", "silent land"],
              },
              {
                point: "Addresses a loved one / partner, asking to be remembered",
                keywords: ["loved one", "lover", "partner", "fiancé", "husband", "beloved", "addresses"],
              },
            ],
            commonError: "Writing 'Rossetti is dying' instead of 'the speaker imagines her death', confusing the poet with the speaker.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p2-q02",
            extract: "Remember me when I am gone away,\nGone far away into the silent land;",
            question: "Analyse how death is presented in these lines.",
            marks: 3,
            hint: "Rossetti never uses the word 'death'. What does she say instead?",
            modelAnswer:
              "Rossetti uses euphemisms, 'gone away' and 'the silent land', rather than naming death directly. This makes death sound like a gentle journey to a distant country, softening its horror for the listener. 'Silent' also suggests the end of all communication, which explains why she is so anxious to be remembered: once there, she can no longer speak to her loved one.",
            markScheme: [
              {
                point: "Identifies euphemism / indirect reference to death",
                keywords: ["euphemism", "indirect", "never says", "softens", "gentle way"],
              },
              {
                point: "Explains death as a journey / distant place",
                keywords: ["journey", "travel", "distant", "far away", "country", "place"],
              },
              {
                point: "Explores 'silent' (end of communication / stillness) and links to wanting to be remembered",
                keywords: ["silent", "silence", "communication", "speak", "quiet", "no voice"],
              },
            ],
            commonError: "Saying 'she is going on holiday' — reading the euphemism literally.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p2-q03",
            question: "What is the effect of the repeated command 'Remember me' in the octave?",
            marks: 3,
            hint: "It appears three times in eight lines. What kind of sentence is it?",
            modelAnswer:
              "'Remember me' is an imperative, a command, and repeating it three times ('Remember me', 'Remember me', 'Only remember me') makes the speaker sound urgent and insistent, almost pleading. The repetition also mirrors the act of remembering itself: words return just as memories do. It shows how much she fears being forgotten, which makes the change of heart in the sestet more striking.",
            markScheme: [
              {
                point: "Identifies the imperative / command",
                keywords: ["imperative", "command", "order", "instruction"],
              },
              {
                point: "Effect: urgency, insistence, pleading",
                keywords: ["urgent", "insistent", "pleading", "desperate", "begging", "emphasis"],
              },
              {
                point: "Links to fear of being forgotten / contrast with the sestet",
                keywords: ["forgotten", "fear", "sestet", "volta", "change", "contrast", "later"],
              },
            ],
            commonError: "Saying 'repetition emphasises it' without saying what feeling is emphasised.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p2-q04",
            question: "Explain where the volta comes and how the poem changes after it.",
            marks: 4,
            hint: "Line 9. Compare what the speaker wants before and after.",
            modelAnswer:
              "The volta comes at 'Yet' at the start of line 9, the beginning of the sestet. Before it, the octave repeatedly commands 'Remember me'; after it, the speaker gives her loved one permission to forget: 'do not grieve'. The tone softens from urgent to gentle, signalled by the conditional 'if you should forget'. This shows her love becoming selfless: by the end, his happiness matters more to her than her own memory surviving.",
            markScheme: [
              {
                point: "Locates the volta at 'Yet' / line 9 / start of sestet",
                keywords: ["yet", "line 9", "line nine", "sestet", "ninth line"],
              },
              {
                point: "Before: commands to be remembered",
                keywords: ["remember me", "command", "octave", "before", "plea"],
              },
              {
                point: "After: permission to forget / do not grieve",
                keywords: ["forget", "do not grieve", "permission", "release", "let go"],
              },
              {
                point: "Explains the significance: selfless love / tone softens",
                keywords: ["selfless", "unselfish", "softens", "gentle", "happiness", "generous"],
              },
            ],
            commonError: "Placing the volta in the last two lines, as if this were a Shakespearean sonnet with a closing couplet, rather than at line 9.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p2-q05",
            extract: "For if the darkness and corruption leave\nA vestige of the thoughts that once I had,",
            question: "What do the words 'darkness and corruption' suggest, and why might they be surprising here?",
            marks: 3,
            hint: "'Corruption' here means decay. Where does a body decay?",
            modelAnswer:
              "'Darkness and corruption' suggest the grave and the physical decay of the body, a far harsher image of death than the gentle 'silent land' of line 2. It is surprising because it breaks the soft euphemisms of the octave and confronts the reality of death directly. This harshness explains her decision: if the memory of her would only bring thoughts of darkness and decay, she would rather her loved one forget and smile.",
            markScheme: [
              {
                point: "Connotations of grave / decay / physical death",
                keywords: ["grave", "decay", "rot", "body", "physical", "buried"],
              },
              {
                point: "Contrast with earlier gentle euphemisms ('silent land')",
                keywords: ["contrast", "silent land", "euphemism", "gentle", "harsher", "softer"],
              },
              {
                point: "Links to her choice that he should forget and smile",
                keywords: ["forget", "smile", "rather", "happiness", "not grieve", "sad"],
              },
            ],
            commonError: "Reading 'corruption' in its modern sense of dishonesty.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p2-q06",
            extract: "Better by far you should forget and smile\nThan that you should remember and be sad.",
            question: "Analyse the final two lines.",
            marks: 3,
            hint: "Look at how the two halves balance each other.",
            modelAnswer:
              "The final lines use antithesis, balancing 'forget and smile' against 'remember and be sad'. The parallel structure makes the choice feel clear and reasoned, and 'Better by far' shows the speaker's certainty. Yet the poem ends on the word 'sad', so even as she chooses his happiness, sorrow lingers in the final sound, leaving the ending bittersweet.",
            markScheme: [
              {
                point: "Identifies antithesis / balanced or parallel structure",
                keywords: ["antithesis", "balance", "parallel", "contrast", "opposites"],
              },
              {
                point: "Explains the speaker's certainty / clear choice",
                keywords: ["better by far", "certain", "decision", "choice", "clear"],
              },
              {
                point: "Notes the final word 'sad' / bittersweet effect",
                keywords: ["ends on", "last word", "sad", "bittersweet", "lingers", "final word"],
              },
            ],
            commonError: "Only paraphrasing ('she wants him to be happy') without analysing the structure of the lines.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p2-q07",
            question: "Identify the form of 'Remember' and explain why it suits the poem.",
            marks: 2,
            hint: "Fourteen lines, an octave and a sestet.",
            modelAnswer:
              "'Remember' is a Petrarchan sonnet: fourteen lines of iambic pentameter divided into an octave and a sestet. The sonnet is traditionally a form for love poetry, so it suits a poem addressed to a loved one, and its built-in turn between octave and sestet perfectly fits the speaker's change of heart.",
            markScheme: [
              {
                point: "Identifies Petrarchan (Italian) sonnet / octave and sestet / 14 lines",
                keywords: ["sonnet", "petrarchan", "italian", "octave", "sestet", "fourteen", "14"],
              },
              {
                point: "Explains suitability (love poetry tradition / built-in turn matches change of heart)",
                keywords: ["love", "turn", "volta", "change of heart", "tradition", "romantic"],
              },
            ],
            commonError: "Calling it a Shakespearean sonnet; its structure is octave + sestet, not three quatrains and a couplet.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p2-q08",
            question: "Track the TONE of the poem from beginning to end, using at least two quotations.",
            marks: 4,
            hint: "Start → middle → end. Use tone words: pleading, urgent, gentle, resigned, selfless, bittersweet.",
            modelAnswer:
              "The poem opens with an urgent, pleading tone in the repeated command 'Remember me'. There is also tenderness in the image of holding 'me by the hand', which makes the coming separation painful. After the volta at 'Yet', the tone softens and becomes gentle and selfless: 'do not grieve'. The poem ends bittersweet, with the speaker resigned to being forgotten: 'Better by far you should forget and smile'.",
            markScheme: [
              {
                point: "Opening tone: urgent / pleading / insistent",
                keywords: ["urgent", "pleading", "insistent", "desperate", "begging", "demanding"],
              },
              {
                point: "Supports with an octave quotation",
                keywords: ["remember me", "hold me by the hand", "silent land", "gone away", "future that you planned"],
              },
              {
                point: "Later tone: gentle / selfless / resigned / bittersweet",
                keywords: ["gentle", "selfless", "resigned", "bittersweet", "accepting", "calm", "tender"],
              },
              {
                point: "Supports with a sestet quotation",
                keywords: ["do not grieve", "forget and smile", "yet if", "better by far", "be sad"],
              },
            ],
            commonError: "Using vague tone words ('happy', 'sad') with no quotations or sense of change.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p2-q09",
            question:
              "Write three spoken sentences about 'Remember' that use: (a) a signposting phrase, (b) tentative language, (c) an alternative interpretation.",
            marks: 3,
            hint: "'Moving on to…', 'This could suggest…', 'However, another reading might be…'",
            modelAnswer:
              "(a) Moving on to structure, the most important moment is the volta at 'Yet' in line 9. (b) The phrase 'hold me by the hand' could suggest a young couple, perhaps engaged, which makes the loss feel even more painful. (c) Most readers see the ending as selfless; however, another reading might be that the speaker is quietly testing her loved one, hoping he will refuse to forget her.",
            markScheme: [
              {
                point: "Uses a signposting phrase",
                keywords: ["moving on", "my next point", "firstly", "turning to", "finally", "my first point"],
              },
              {
                point: "Uses tentative language",
                keywords: ["could suggest", "perhaps", "might", "may", "seems to", "possibly"],
              },
              {
                point: "Offers an alternative interpretation",
                keywords: ["however", "another reading", "alternatively", "on the other hand", "some readers", "could also"],
              },
            ],
            commonError: "Using signposting and tentative words without saying anything specific about the poem.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-qa-p2-q10",
            question:
              "Rewrite this weak analysis to make it strong: 'Rossetti uses repetition which is effective and makes the reader think.'",
            marks: 3,
            hint: "WHICH repetition? WHAT effect? WHY does it matter?",
            modelAnswer:
              "Rossetti repeats the imperative 'Remember me' three times in the octave, which makes the speaker sound urgent and almost desperate, as if she is clinging to her loved one. This insistence makes the volta at 'Yet' more powerful, because the speaker abandons her own demand and puts his happiness first.",
            markScheme: [
              {
                point: "Names the specific repetition with a quotation",
                keywords: ["remember me", "three times", "repeats", "remember"],
              },
              {
                point: "Explains a precise effect (urgent, desperate, insistent)",
                keywords: ["urgent", "desperate", "insistent", "pleading", "clinging", "afraid"],
              },
              {
                point: "Links to the bigger picture (volta / change of heart / selfless love)",
                keywords: ["volta", "yet", "change", "selfless", "happiness", "sestet"],
              },
            ],
            commonError: "Replacing one vague phrase with another ('it creates a powerful effect') instead of naming the effect.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-qa-p2-q11",
            question:
              "Your teacher asks: 'Is the speaker being selfish or selfless?' Write your spoken answer (about 45–60 seconds).",
            marks: 5,
            hint: "Consider both halves of the poem, then decide.",
            modelAnswer:
              "Let me think about the two halves. In the octave you could argue she is a little selfish: she repeats 'Remember me' and even says 'Only remember me', as if her memory matters most. But after the volta at 'Yet' she becomes selfless: she tells him 'do not grieve' and decides it is 'Better by far you should forget and smile'. So I'd say the poem shows love growing from a natural, human wish to be remembered into something more generous. That journey is what makes it moving — she isn't perfect at the start, which makes her final choice more believable.",
            markScheme: [
              {
                point: "Considers the case for selfish (octave demands)",
                keywords: ["selfish", "only remember me", "demand", "octave", "insists", "remember me"],
              },
              {
                point: "Considers the case for selfless (sestet)",
                keywords: ["selfless", "do not grieve", "forget and smile", "generous", "sestet"],
              },
              {
                point: "Uses the volta to explain the change",
                keywords: ["volta", "yet", "turn", "changes", "shift"],
              },
              {
                point: "Reaches a clear, reasoned judgement",
                keywords: ["so i'd say", "overall", "i think", "ultimately", "journey", "grows"],
              },
              {
                point: "Evaluates why this matters to the poem's effect",
                keywords: ["moving", "believable", "human", "powerful", "realistic", "makes it"],
              },
            ],
            commonError: "Choosing one side immediately and ignoring the half of the poem that complicates it.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-qa-p2-q12",
            question:
              "Evaluate: 'The sestet is more powerful than the octave.' How far do you agree? Write as a spoken mini-argument.",
            marks: 6,
            hint: "Give reasons for and against, with evidence, then judge.",
            modelAnswer:
              "I largely agree. The octave is moving, with its urgent repetition of 'Remember me' and the tender image of holding 'me by the hand', but it stays on one note: a plea. The sestet is more powerful because it surprises us. The volta at 'Yet' turns the poem around, and the harsh phrase 'darkness and corruption' suddenly confronts the reality of the grave, which makes her decision feel brave. The antithesis in the final two lines, 'forget and smile' against 'remember and be sad', is memorable and balanced. However, the sestet only works because of the octave: without that insistent pleading, the release would not feel like a sacrifice. So the sestet is more powerful, but its power is built by the octave — the two halves need each other.",
            markScheme: [
              {
                point: "States a clear position",
                keywords: ["i agree", "largely agree", "i disagree", "partly agree", "to some extent"],
              },
              {
                point: "Discusses the octave with evidence",
                keywords: ["remember me", "hold me by the hand", "silent land", "octave", "plea"],
              },
              {
                point: "Discusses the volta and surprise of the sestet",
                keywords: ["volta", "yet", "surprise", "turns", "sestet"],
              },
              {
                point: "Analyses a sestet quotation in detail",
                keywords: ["darkness and corruption", "forget and smile", "antithesis", "do not grieve", "be sad"],
              },
              {
                point: "Considers the counter-argument",
                keywords: ["however", "on the other hand", "counter", "without the octave", "only works"],
              },
              {
                point: "Reaches a nuanced final judgement",
                keywords: ["need each other", "in the end", "overall", "ultimately", "both", "built by"],
              },
            ],
            commonError: "Agreeing or disagreeing without discussing BOTH halves, so there is no real evaluation.",
            guideRef: "assessment-criteria",
          },
        ],
      },
      {
        id: "spa-qa-p3",
        title: "Written Paper 3",
        passage: {
          title: "\"Hope\" is the thing with feathers",
          source: "Emily Dickinson (1830–1886), written c. 1861",
          text:
            "\"Hope\" is the thing with feathers -\nThat perches in the soul -\nAnd sings the tune without the words -\nAnd never stops - at all -\n\nAnd sweetest - in the Gale - is heard -\nAnd sore must be the storm -\nThat could abash the little Bird\nThat kept so many warm -\n\nI've heard it in the chillest land -\nAnd on the strangest Sea -\nYet - never - in Extremity,\nIt asked a crumb - of me.",
          note: "abash = embarrass, make lose confidence; Extremity = the most extreme danger or need. Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-qa-p3-q01",
            question: "Give a one-sentence gist of the poem and one word for its tone, with a reason.",
            marks: 2,
            hint: "What is 'hope' compared to, and how does the speaker feel about it?",
            modelAnswer:
              "The poem describes hope as a small bird that lives inside us, singing constantly through the worst storms while asking nothing in return. The tone is grateful, because the speaker ends by marvelling that hope never 'asked a crumb' of her.",
            markScheme: [
              {
                point: "Accurate gist: hope as a bird inside us that keeps singing through hardship",
                keywords: ["bird", "inside", "soul", "keeps singing", "never stops", "hardship", "storm"],
              },
              {
                point: "A suitable tone word with a reason",
                keywords: ["grateful", "admiring", "uplifting", "reassuring", "thankful", "warm", "hopeful"],
              },
            ],
            commonError: "Saying the poem is 'about a bird' without recognising the bird is a metaphor for hope.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p3-q02",
            question: "Explain the extended metaphor in the poem and how it develops across the three stanzas.",
            marks: 3,
            hint: "Stanza 1: where the bird lives; stanza 2: what it survives; stanza 3: what it asks for.",
            modelAnswer:
              "Dickinson develops an extended metaphor of hope as a small bird. In stanza 1 it 'perches in the soul' and sings constantly; in stanza 2 it survives the 'Gale' and 'storm', showing hope endures hardship; in stanza 3 it has sung in 'the chillest land' yet never 'asked a crumb'. Developing one image across the whole poem makes an abstract idea feel concrete, fragile and yet astonishingly strong.",
            markScheme: [
              {
                point: "Identifies the extended metaphor: hope as a bird",
                keywords: ["extended metaphor", "hope is a bird", "hope as a bird", "metaphor", "bird"],
              },
              {
                point: "Traces its development across stanzas (perches → storm → crumb)",
                keywords: ["perches", "gale", "storm", "crumb", "chillest", "stanza 2", "develops"],
              },
              {
                point: "Explains the effect: makes abstract hope concrete / fragile yet strong",
                keywords: ["abstract", "concrete", "fragile", "strong", "small", "resilient", "tangible"],
              },
            ],
            commonError: "Calling it a simile, or identifying the metaphor without tracing how it changes.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p3-q03",
            extract: "\"Hope\" is the thing with feathers -\nThat perches in the soul -",
            question: "Analyse the words 'thing' and 'perches'.",
            marks: 3,
            hint: "Why 'thing' rather than 'bird'? What does a bird do when it perches?",
            modelAnswer:
              "Calling hope a 'thing with feathers' rather than simply a bird makes it mysterious and hard to define, as though the speaker is searching for words for something we feel but cannot see. 'Perches' suggests the bird is light and could fly at any moment, yet it has chosen to settle in 'the soul'. Together the words suggest hope is delicate and elusive, but makes its home deep inside us.",
            markScheme: [
              {
                point: "'thing' is vague/mysterious — hope is hard to define",
                keywords: ["vague", "mysterious", "hard to define", "undefined", "indefinite", "unknown"],
              },
              {
                point: "'perches' suggests lightness / could fly / settled",
                keywords: ["light", "fly away", "could fly", "settled", "rests", "delicate", "balanced"],
              },
              {
                point: "Links to hope living deep inside us (the soul)",
                keywords: ["soul", "inside", "within", "home", "deep", "spirit"],
              },
            ],
            commonError: "Explaining what perching means literally without linking it to hope.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p3-q04",
            extract: "And sings the tune without the words -\nAnd never stops - at all -",
            question: "What does 'sings the tune without the words' suggest about hope?",
            marks: 3,
            hint: "Can you always explain why you still feel hopeful?",
            modelAnswer:
              "A tune without words suggests hope is a feeling rather than an argument: we sense it even when we cannot explain it or find reasons for it. It also means hope speaks to everyone, beyond any particular language. Combined with 'never stops - at all', it presents hope as a constant background music in our lives, which is comforting but also something we may barely notice.",
            markScheme: [
              {
                point: "Hope is a feeling beyond words / can't always be explained",
                keywords: ["feeling", "can't explain", "cannot explain", "beyond words", "instinct", "wordless"],
              },
              {
                point: "Universal / speaks to everyone",
                keywords: ["universal", "everyone", "any language", "all people", "anyone"],
              },
              {
                point: "Constant / never stops — comforting background",
                keywords: ["constant", "never stops", "always", "continuous", "comfort", "background"],
              },
            ],
            commonError: "Saying 'the bird can't talk' and stopping at the literal level.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p3-q05",
            extract: "And sweetest - in the Gale - is heard -\nAnd sore must be the storm -\nThat could abash the little Bird\nThat kept so many warm -",
            question: "How does Dickinson present the strength of hope in stanza 2?",
            marks: 4,
            hint: "When is hope 'sweetest'? What would it take to silence it?",
            modelAnswer:
              "Dickinson says hope is 'sweetest - in the Gale', a paradox: the song sounds most beautiful during the worst times, which is exactly when we need it. The inverted phrase 'sore must be the storm' emphasises how terrible a storm would have to be to 'abash' the bird, suggesting almost nothing can silence hope. The contrast between the 'little Bird' and the huge storm makes its resilience more impressive, and 'kept so many warm' shows hope protects and comforts many people.",
            markScheme: [
              {
                point: "'sweetest in the Gale' — hope strongest/most beautiful in hard times",
                keywords: ["sweetest", "gale", "hard times", "worst", "when we need", "difficult"],
              },
              {
                point: "Analyses the storm imagery / inversion ('sore must be the storm')",
                keywords: ["inversion", "inverted", "sore must be", "storm", "terrible", "severe"],
              },
              {
                point: "Contrast between 'little Bird' and storm shows resilience",
                keywords: ["little", "small", "contrast", "resilient", "resilience", "tiny"],
              },
              {
                point: "'kept so many warm' — hope comforts/protects many",
                keywords: ["warm", "comfort", "protect", "so many", "shelter", "others"],
              },
            ],
            commonError: "Explaining the storm literally (bad weather) instead of as hardship in life.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p3-q06",
            question: "Explain the effect of Dickinson's dashes. How might they affect the way you read the poem aloud?",
            marks: 3,
            hint: "Try reading the last two lines with and without pauses.",
            modelAnswer:
              "The dashes create frequent pauses and breaks, so the poem feels hesitant and thoughtful, like someone carefully finding words for a feeling. They also isolate key words, such as 'never' in 'Yet - never - in Extremity', giving them extra weight. Reading aloud, you should pause briefly at each dash, which slows the poem down and makes the final line, 'It asked a crumb - of me', land quietly and powerfully.",
            markScheme: [
              {
                point: "Dashes create pauses / hesitation / thoughtfulness",
                keywords: ["pause", "hesitat", "break", "thoughtful", "fragment", "interrupt"],
              },
              {
                point: "Dashes isolate and emphasise key words",
                keywords: ["isolate", "emphasis", "emphasise", "never", "highlight", "stress"],
              },
              {
                point: "Reading aloud: pause at dashes, slow down, let the ending land",
                keywords: ["read aloud", "slow", "pause briefly", "aloud", "voice", "pace"],
              },
            ],
            commonError: "Saying the dashes are 'just Dickinson's style' with no effect explained.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-qa-p3-q07",
            extract: "Yet - never - in Extremity,\nIt asked a crumb - of me.",
            question: "Analyse the final two lines. Why is this a powerful ending?",
            marks: 4,
            hint: "Look at 'Yet', 'Extremity' and 'a crumb'.",
            modelAnswer:
              "'Yet' signals a turn: after showing how much hope gives, the speaker notices it has asked for nothing. 'Extremity' suggests the most desperate situations, yet even then hope did not demand payment. 'A crumb' is the smallest possible amount of food for a bird, which emphasises its total generosity. The shift to 'me' makes the ending personal, so the poem ends in quiet gratitude, perhaps even a touch of guilt that we take hope for granted.",
            markScheme: [
              {
                point: "'Yet' as a turn / volta",
                keywords: ["yet", "turn", "volta", "shift", "change"],
              },
              {
                point: "'Extremity' = most desperate situations",
                keywords: ["extremity", "extreme", "desperate", "worst", "danger", "crisis"],
              },
              {
                point: "'a crumb' = smallest possible payment / generosity",
                keywords: ["crumb", "smallest", "tiny", "nothing in return", "generous", "selfless"],
              },
              {
                point: "Personal ending ('me') — gratitude / taking hope for granted",
                keywords: ["personal", "gratitude", "grateful", "granted", "guilt", "of me", "thankful"],
              },
            ],
            commonError: "Paraphrasing ('hope didn't want food') without analysing word choice or the turn.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p3-q08",
            question: "How is the poem STRUCTURED? Explain how it develops from stanza to stanza.",
            marks: 3,
            hint: "Definition → test → personal testimony.",
            modelAnswer:
              "Stanza 1 defines hope, introducing the bird and its never-ending song. Stanza 2 tests it against the 'Gale' and 'storm', showing its strength. Stanza 3 becomes personal ('I've heard it'), offering the speaker's own experience as evidence, and ends with the turn at 'Yet'. The structure works like an argument, moving from an idea to proof to a personal, grateful conclusion.",
            markScheme: [
              {
                point: "Stanza 1 defines / introduces hope as a bird",
                keywords: ["defines", "definition", "introduces", "stanza 1", "first stanza"],
              },
              {
                point: "Stanza 2 tests hope against the storm",
                keywords: ["tests", "storm", "gale", "stanza 2", "second stanza", "hardship"],
              },
              {
                point: "Stanza 3 becomes personal / evidence / ends with a turn",
                keywords: ["personal", "i've heard", "stanza 3", "third stanza", "experience", "evidence"],
              },
            ],
            commonError: "Describing what each stanza says without explaining how the poem builds or develops.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p3-q09",
            question: "Correct this sentence and explain your correction: 'Dickinson says she has heard hope in the chillest land.'",
            marks: 2,
            hint: "Who is the 'I' of the poem?",
            modelAnswer:
              "Corrected: 'The speaker says she has heard hope in \"the chillest land\".' The 'I' of a poem is the speaker or persona, who is not automatically the poet; using 'the speaker' is more accurate and avoids assuming the poem is autobiography.",
            markScheme: [
              {
                point: "Replaces 'Dickinson' with 'the speaker'",
                keywords: ["the speaker", "speaker says", "persona", "the voice"],
              },
              {
                point: "Explains that the speaker is not automatically the poet",
                keywords: ["not the poet", "not automatically", "autobiograph", "persona", "not necessarily", "different from"],
              },
            ],
            commonError: "Keeping 'Dickinson says' because the poem sounds personal.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p3-q10",
            question:
              "Give four pieces of advice to a classmate about how to read and quote this poem aloud during a spoken analysis.",
            marks: 4,
            hint: "Dashes, short quotations, pace, emphasis, eye contact.",
            modelAnswer:
              "First, pause briefly at the dashes so the listener hears Dickinson's hesitations. Second, keep quotations short, like 'a crumb', and embed them in your own sentence rather than reading whole stanzas. Third, slow your pace slightly for key quotations and give important words such as 'never' gentle emphasis. Fourth, look up from your notes after each quotation to make eye contact before explaining its effect.",
            markScheme: [
              { point: "Pause at the dashes", keywords: ["dash", "dashes", "pause", "pausing", "hesitation"] },
              { point: "Keep quotations short and embedded", keywords: ["short", "embed", "brief", "few words", "not whole"] },
              { point: "Pace / emphasis on key words", keywords: ["slow", "emphasis", "emphasise", "stress", "pace"] },
              { point: "Eye contact / look up from notes", keywords: ["eye contact", "look up", "looking up", "notes", "audience"] },
            ],
            commonError: "Giving advice about content (techniques) instead of delivery.",
            guideRef: "oracy-skills",
          },
          {
            id: "spa-qa-p3-q11",
            question:
              "Your teacher asks: 'Why do you think Dickinson chose a small bird to represent hope, rather than something big and powerful?' Write your spoken answer.",
            marks: 5,
            hint: "Think about fragility, song, flight and the 'little Bird' versus the storm.",
            modelAnswer:
              "That's interesting — I think the smallness is the point. A small bird seems fragile, so when the poem says it survives the 'Gale' and that only a very 'sore' storm 'could abash the little Bird', its endurance is more surprising and impressive than if hope were a lion. Birds also sing, which links to hope as an inner 'tune without the words', and they can fly, suggesting hope lifts us up. And a small bird needs very little — just 'a crumb' — which makes the final line about hope asking nothing even more striking. So I think Dickinson shows that hope's power doesn't come from size but from persistence.",
            markScheme: [
              { point: "Small = fragile, so survival is more impressive", keywords: ["fragile", "small", "delicate", "weak", "surprising", "impressive"] },
              { point: "Uses evidence from the storm stanza", keywords: ["gale", "storm", "abash", "little bird", "sore"] },
              { point: "Links song/flight to hope", keywords: ["sing", "song", "tune", "fly", "flight", "lift"] },
              { point: "Links to needing only 'a crumb'", keywords: ["crumb", "needs little", "nothing", "asks nothing"] },
              { point: "Reaches a judgement (power from persistence, not size)", keywords: ["persistence", "not size", "so i think", "endurance", "resilience", "overall"] },
            ],
            commonError: "Answering in general ('birds are nice') without returning to the poem for evidence.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-qa-p3-q12",
            question:
              "Challenge: Both Dickinson's poem and Dunbar's 'Sympathy' use a bird that sings. Compare how the two poets use birdsong. (You may refer to: 'Sympathy' — 'It is not a carol of joy or glee, / But a prayer'.)",
            marks: 6,
            hint: "Similarity first, then a key difference, with evidence from both.",
            modelAnswer:
              "Both poets use birdsong to express something hidden inside a person. In Dickinson's poem the bird is hope itself, singing 'the tune without the words' in the soul, while in 'Sympathy' the caged bird's song expresses the suffering of the speaker, who says 'I know why the caged bird sings'. The key difference is tone: Dickinson's bird is free and generous, sweetest 'in the Gale' and never asking 'a crumb', so the poem is grateful and uplifting. Dunbar's bird is trapped, with 'blood… red on the cruel bars', and its song is 'not a carol of joy or glee, / But a prayer', so birdsong becomes a desperate plea. Interestingly, both show singing as a way of surviving hardship. Overall, Dickinson celebrates the song of hope, whereas Dunbar makes us question whether every song we hear is really happy.",
            markScheme: [
              { point: "States a similarity (song expresses something inner / survival)", keywords: ["both", "similar", "similarly", "inner", "survive", "hardship"] },
              { point: "Analyses Dickinson's bird with evidence", keywords: ["tune without the words", "gale", "crumb", "perches", "soul", "feathers"] },
              { point: "Analyses Dunbar's bird with evidence", keywords: ["cruel bars", "prayer", "carol", "caged", "plea", "blood"] },
              { point: "Identifies a key difference (free vs trapped / hope vs suffering)", keywords: ["whereas", "however", "difference", "free", "trapped", "in contrast"] },
              { point: "Comments on contrasting tone", keywords: ["tone", "grateful", "uplifting", "desperate", "sorrowful", "hopeful"] },
              { point: "Reaches an overall comparative judgement", keywords: ["overall", "ultimately", "celebrates", "question", "in conclusion"] },
            ],
            commonError: "Writing about one poem then the other with no comparison words linking them.",
            guideRef: "follow-up-questions",
          },
        ],
      },
      {
        id: "spa-qa-p4",
        title: "Written Paper 4",
        passage: {
          title: "Where the mind is without fear (Gitanjali 35)",
          source: "Rabindranath Tagore (1861–1941), from Gitanjali (English version, 1912)",
          text:
            "Where the mind is without fear and the head is held high;\nWhere knowledge is free;\nWhere the world has not been broken up into fragments by narrow domestic walls;\nWhere words come out from the depth of truth;\nWhere tireless striving stretches its arms towards perfection;\nWhere the clear stream of reason has not lost its way into the dreary desert sand of dead habit;\nWhere the mind is led forward by thee into ever-widening thought and action—\nInto that heaven of freedom, my Father, let my country awake.",
          note: "Tagore, a Bengali poet, was the first non-European to win the Nobel Prize in Literature (1913). He translated Gitanjali ('Song Offerings') into English himself. India was then under British rule. thee = you (addressing God). Treat this as an unseen poem.",
        },
        questions: [
          {
            id: "spa-qa-p4-q01",
            question: "Give a one-sentence gist of the poem, including who the speaker is addressing.",
            marks: 2,
            hint: "Look at the last line: 'my Father'… 'my country'.",
            modelAnswer:
              "The speaker prays to God ('my Father') that his country will awaken into a 'heaven of freedom', a place of fearless minds, free knowledge, truth and reason.",
            markScheme: [
              { point: "Identifies it as a prayer addressed to God ('my Father' / 'thee')", keywords: ["prayer", "god", "my father", "thee", "prays", "father"] },
              { point: "Content: a wish for the country to awaken into freedom / ideals", keywords: ["country", "freedom", "awake", "nation", "ideal", "free"] },
            ],
            commonError: "Thinking 'my Father' is the speaker's actual parent.",
            guideRef: "first-read",
          },
          {
            id: "spa-qa-p4-q02",
            question: "Analyse the effect of repeating 'Where' at the start of almost every line.",
            marks: 3,
            hint: "Name the technique, then think about rhythm and the sense of building.",
            modelAnswer:
              "The repetition of 'Where' at the start of successive lines is anaphora. It creates a chanting, prayer-like rhythm, appropriate for a poem addressed to God. Each 'Where' adds another ideal, so the list builds steadily like a vision of an ideal country being described piece by piece, creating anticipation that is only resolved in the final line.",
            markScheme: [
              { point: "Identifies anaphora / repetition at line starts", keywords: ["anaphora", "repetition", "repeated", "where"] },
              { point: "Effect: chant / prayer-like rhythm", keywords: ["chant", "prayer", "rhythm", "hymn", "ritual", "incantation"] },
              { point: "Effect: builds a list / anticipation resolved at the end", keywords: ["build", "list", "anticipation", "climax", "vision", "final line"] },
            ],
            commonError: "Naming 'repetition' without explaining what the pattern creates.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p4-q03",
            extract: "Where the world has not been broken up into fragments by narrow domestic walls;",
            question: "What does the image of 'narrow domestic walls' suggest?",
            marks: 3,
            hint: "Zoom in on 'narrow', 'walls' and 'fragments'.",
            modelAnswer:
              "'Walls' suggest barriers that divide people, and 'narrow' implies small-minded thinking. 'Domestic' links them to home, suggesting prejudices that are learned close to home, such as divisions of caste, religion or nation. 'Broken up into fragments' presents a world that should be whole being smashed into pieces, so the speaker hopes for a united world without these divisions.",
            markScheme: [
              { point: "'walls' = barriers / division between people", keywords: ["barrier", "divide", "division", "separate", "walls"] },
              { point: "'narrow' = narrow-minded / prejudice", keywords: ["narrow-minded", "prejudice", "small-minded", "intolerance", "limited"] },
              { point: "'fragments' — the world broken from wholeness; hope for unity", keywords: ["fragments", "broken", "pieces", "unity", "united", "whole"] },
            ],
            commonError: "Reading the walls literally as the walls of a house.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p4-q04",
            extract: "Where the clear stream of reason has not lost its way into the dreary desert sand of dead habit;",
            question: "Analyse the metaphor and the sound effects in this line.",
            marks: 4,
            hint: "Stream vs desert. Then listen to the repeated 'd'.",
            modelAnswer:
              "Tagore uses a vivid metaphor: reason is a 'clear stream' that brings life, while unthinking tradition is a 'desert' that swallows it up. A stream drying into sand suggests that clear thinking can be lost if people simply follow 'dead habit'. The heavy alliteration of 'dreary desert… dead' creates a dull, thudding sound that makes habit feel lifeless, contrasting with the light, flowing 'clear stream'.",
            markScheme: [
              { point: "Identifies the metaphor: reason as a stream", keywords: ["metaphor", "stream", "reason", "water", "river"] },
              { point: "Habit as a desert that swallows/dries it", keywords: ["desert", "sand", "dries", "swallow", "lost its way", "habit"] },
              { point: "Identifies 'd' alliteration", keywords: ["alliteration", "dreary desert", "'d'", "d sound", "dead"] },
              { point: "Explains effect: lifeless/dull vs flowing clarity", keywords: ["dull", "lifeless", "heavy", "thud", "contrast", "flowing"] },
            ],
            commonError: "Identifying alliteration without explaining why the 'd' sound suits 'dead habit'.",
            guideRef: "second-read-annotate",
          },
          {
            id: "spa-qa-p4-q05",
            question: "The whole poem is one long sentence. Explain how this FORM supports its meaning.",
            marks: 3,
            hint: "When does the sentence finally reach its main verb?",
            modelAnswer:
              "The poem is a single sentence made of a long list of 'Where' clauses, and the main request, 'let my country awake', only arrives in the final line. This delay builds tension and anticipation, so the climax feels powerful. The unbroken sentence also suggests a single sustained breath of prayer, and its free-flowing lines, without rhyme or regular metre, could reflect the freedom it longs for.",
            markScheme: [
              { point: "Main request delayed to final line", keywords: ["delay", "final line", "last line", "end", "main verb", "awake"] },
              { point: "Builds tension / anticipation / climax", keywords: ["tension", "anticipation", "climax", "build", "suspense"] },
              { point: "Links form to prayer or freedom (one breath / free verse)", keywords: ["breath", "prayer", "free verse", "freedom", "flowing", "no rhyme"] },
            ],
            commonError: "Noticing it is one sentence but not explaining why that matters.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p4-q06",
            extract: "Into that heaven of freedom, my Father, let my country awake.",
            question: "Why is the final line a powerful ending?",
            marks: 3,
            hint: "It changes the pattern. What new idea is in 'awake'?",
            modelAnswer:
              "The final line breaks the 'Where' pattern, which marks it as the climax and the turn of the poem. The metaphor 'awake' suggests the country is currently asleep, unaware or not yet free, so the prayer is for an awakening. Calling freedom a 'heaven' makes it sacred, the highest possible goal, and 'my country' makes the whole universal vision suddenly personal and national.",
            markScheme: [
              { point: "Breaks the pattern / climax / turn", keywords: ["breaks", "pattern", "climax", "turn", "change", "different"] },
              { point: "'awake' implies the country is asleep / not yet free", keywords: ["asleep", "sleep", "awaken", "unaware", "not yet free", "wake"] },
              { point: "'heaven of freedom' / 'my country' — sacred, personal, national", keywords: ["heaven", "sacred", "holy", "my country", "personal", "national"] },
            ],
            commonError: "Retelling the line without analysing 'awake' or 'heaven'.",
            guideRef: "spot-the-shift",
          },
          {
            id: "spa-qa-p4-q07",
            question:
              "You know the poem was written while India was under British rule. Write two spoken sentences that use this context TENTATIVELY without letting it replace analysis.",
            marks: 2,
            hint: "'Knowing that…, this could suggest…' — then tie it to a word in the poem.",
            modelAnswer:
              "Knowing that Tagore wrote this while India was under British rule, the word 'awake' could suggest a hope for political freedom as well as spiritual freedom. However, the poem never mentions Britain, and its ideals of fearless minds and free knowledge seem to apply to any country, including the speaker's own society.",
            markScheme: [
              { point: "Uses context tentatively, linked to a specific word", keywords: ["could suggest", "perhaps", "might", "awake", "freedom", "knowing that"] },
              { point: "Keeps the focus on the text / acknowledges a wider reading", keywords: ["never mentions", "however", "any country", "universal", "own society", "the poem itself"] },
            ],
            commonError: "Turning the answer into a history lesson that never returns to the poem's words.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-qa-p4-q08",
            question:
              "You have four minutes for a spoken analysis of this poem. Allocate the time across each section of your talk and say what you would cover in each.",
            marks: 4,
            hint: "Thesis, three points, personal response, conclusion.",
            modelAnswer:
              "0:00–0:30 thesis: a prayer for an ideal free country, built through a long list of hopes. 0:30–1:30 language: the stream/desert metaphor and 'narrow domestic walls'. 1:30–2:30 structure: anaphora of 'Where' building to the climax 'let my country awake'. 2:30–3:15 form: one long sentence in free verse, like a single breath of prayer. 3:15–3:45 personal response: which ideal speaks to me today and why. 3:45–4:00 conclusion: return to the thesis — an awakening of minds as much as of a nation.",
            markScheme: [
              { point: "Short opening thesis (about 30 seconds)", keywords: ["thesis", "0:30", "30 seconds", "overview", "introduction"] },
              { point: "Three developed points on language, structure and form", keywords: ["language", "structure", "form", "three points", "metaphor", "anaphora"] },
              { point: "A personal response section", keywords: ["personal", "my response", "my view", "i think", "speaks to me"] },
              { point: "A brief conclusion returning to the thesis", keywords: ["conclusion", "conclude", "return", "4:00", "end"] },
            ],
            commonError: "Spending three minutes on the first point and rushing or skipping the conclusion.",
            guideRef: "planning-the-talk",
          },
          {
            id: "spa-qa-p4-q09",
            question: "Describe a four-step routine for answering a follow-up question, explaining why each step helps.",
            marks: 4,
            hint: "PACE.",
            modelAnswer:
              "Pause: take two or three seconds to think, which stops you rushing into a weak answer. Answer directly: give a clear one-sentence response so the teacher knows your position. Cite the poem: go back to the text for a word or line, because evidence turns an opinion into analysis. Extend or evaluate: add an alternative reading or a judgement, which shows flexible, higher-level thinking.",
            markScheme: [
              { point: "Pause / take thinking time", keywords: ["pause", "think", "breath", "moment", "time to think"] },
              { point: "Answer directly / clearly", keywords: ["answer directly", "clear answer", "directly", "position", "one sentence"] },
              { point: "Cite the poem / return to the text", keywords: ["cite", "quotation", "evidence", "text", "quote", "back to the poem"] },
              { point: "Extend or evaluate / alternative reading", keywords: ["extend", "evaluate", "alternative", "another reading", "judgement", "develop"] },
            ],
            commonError: "Listing the steps without explaining why each one helps.",
            guideRef: "follow-up-questions",
          },
          {
            id: "spa-qa-p4-q10",
            question: "Explain three of the assessment criteria for a spoken poem analysis and what a top-band answer does for each.",
            marks: 3,
            hint: "Choose from understanding, analysis, terminology, personal response, delivery.",
            modelAnswer:
              "Analysis: a top answer explains how language, structure and form create meaning, zooming in on words and exploring connotations rather than retelling. Terminology: it uses precise terms like anaphora, metaphor or volta naturally, always attached to an effect. Delivery: it is fluent, well-paced and signposted, spoken from brief notes with eye contact rather than read from a script.",
            markScheme: [
              { point: "Explains one criterion with top-band detail", keywords: ["understanding", "analysis", "analyse", "connotation", "zoom"] },
              { point: "Explains a second criterion with top-band detail", keywords: ["terminology", "terms", "technical", "vocabulary", "personal response"] },
              { point: "Explains a third criterion with top-band detail", keywords: ["delivery", "fluent", "pace", "eye contact", "signpost", "notes"] },
            ],
            commonError: "Naming criteria without saying what a top answer actually does.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-qa-p4-q11",
            question: "Write a personal response to 'Where the mind is without fear' as you would say it in your talk (about 30–40 seconds).",
            marks: 5,
            hint: "A specific line, your reaction, why, a link to today, and perhaps a change of mind.",
            modelAnswer:
              "What struck me most was the line about 'the dreary desert sand of dead habit'. At first I read the poem as being only about a country gaining freedom, but this line made me realise Tagore is also warning against people trapping themselves — doing things just because they've always been done. I find that challenging, because it applies to me too: it's easy to stop questioning things. It made the poem feel surprisingly modern, as if the 'heaven of freedom' is something every generation has to work for.",
            markScheme: [
              { point: "Names a specific line or phrase", keywords: ["dead habit", "narrow domestic walls", "without fear", "head is held high", "clear stream", "heaven of freedom"] },
              { point: "Explains a personal reaction", keywords: ["struck me", "i find", "moved", "challenging", "made me", "affected"] },
              { point: "Gives a reason linked to meaning", keywords: ["because", "realise", "warning", "suggests", "means"] },
              { point: "Shows a developing view (at first… but now…)", keywords: ["at first", "but now", "changed", "realised", "initially"] },
              { point: "Connects to life today / wider relevance", keywords: ["today", "modern", "applies to me", "every generation", "still", "relevant"] },
            ],
            commonError: "A response that is only 'I liked it because it was inspiring' with no line or reason.",
            guideRef: "assessment-criteria",
          },
          {
            id: "spa-qa-p4-q12",
            question:
              "Challenge: Write a complete developed point on STRUCTURE for a spoken analysis of this poem, followed by a two-sentence conclusion to the whole talk.",
            marks: 6,
            hint: "Signpost → point → embedded evidence → technique → effect → link; then conclude by returning to your thesis with a final thought.",
            modelAnswer:
              "Moving on to structure, the most striking feature is that the whole poem is one long sentence built from a list of 'Where' clauses. This anaphora creates a chant-like, prayerful rhythm, and each line adds another ideal — 'knowledge is free', 'words come out from the depth of truth' — so the vision of the ideal country builds piece by piece. Crucially, the main request is held back until the very last line: 'let my country awake'. Breaking the pattern there makes it a powerful climax, as if the whole poem has been a deep breath before the prayer itself. This supports my idea that the poem is a vision first and a call to action second.\n\nSo, to conclude, Tagore's poem is a prayer for freedom of the mind as much as of a nation. Its building list and delayed climax make that freedom feel like something worth waiting — and working — for.",
            markScheme: [
              { point: "Signposts the structural point", keywords: ["moving on to structure", "turning to structure", "structurally", "my next point", "structure"] },
              { point: "Identifies anaphora / list / one sentence", keywords: ["anaphora", "one long sentence", "list", "where", "single sentence"] },
              { point: "Embeds evidence from the poem", keywords: ["knowledge is free", "depth of truth", "let my country awake", "head is held high", "without fear"] },
              { point: "Explains the effect of the delayed climax", keywords: ["climax", "delay", "held back", "last line", "anticipation", "build"] },
              { point: "Links back to a thesis", keywords: ["supports my", "my idea", "thesis", "this shows", "links to"] },
              { point: "Concludes by returning to the thesis with a final thought", keywords: ["to conclude", "in conclusion", "so, to conclude", "overall", "finally"] },
            ],
            commonError: "Ending the talk with a new point instead of a conclusion that returns to and extends the thesis.",
            guideRef: "planning-the-talk",
          },
        ],
      },
    ],
  },
};
