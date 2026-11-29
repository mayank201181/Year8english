import type { MCQ, Paper } from "../../types";

export const scriptWritingExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "scr-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "scr-mcq-p5-q01",
        question: "What is the 'dramatis personae' at the opening of a playscript?",
        options: [
          "The stage direction instructing every performer on stage to exit at the same time",
          "The dramatic turning point where control shifts suddenly between two speakers",
          "The character list naming who appears in the play, with brief details on each",
          "The list of lighting, sound and prop cues prepared for the technical stage crew",
        ],
        answerIndex: 2,
        hint: "The Latin phrase translates literally as 'the persons of the drama'.",
        explanation:
          "The dramatis personae is the character list at the start of a script introducing who is in the play with a few words about each role. A common trap is confusing this Latin term with 'Exeunt' (meaning several characters exit) or assuming it refers to a dramatic climax.",
        guideRef: "script-conventions",
      },
      {
        id: "scr-mcq-p5-q02",
        question: "In script writing, what does a character's 'idiolect' mean?",
        options: [
          "An individual character's own personal way of speaking",
          "A brief private remark spoken so others on stage do not hear",
          "A speech explaining background facts both characters already know",
          "A single line of Shakespearean verse split between two speakers",
        ],
        answerIndex: 0,
        hint: "Think about what makes one character's voice sound different from every other character's.",
        explanation:
          "An idiolect is an individual's personal way of speaking, built through vocabulary, sentence length, speech habits and what they avoid saying. Students often confuse unfamiliar terminology with speech forms such as an aside or an exposition dump.",
        guideRef: "dialogue-voice",
      },
      {
        id: "scr-mcq-p5-q03",
        extract:
          "JULIET: Speakest thou from thy heart?\nNURSE: And from my soul too;\n(Romeo and Juliet, Act 3 Scene 5)",
        question: "In Shakespeare's drama, what is a 'shared line', and what can it suggest on stage?",
        options: [
          "A line shouted in unison by the entire cast to signal a tense opening moment",
          "A stage direction instructing two actors to cross the stage in the same beat",
          "A proverb repeated word for word by different characters across separate acts",
          "A verse line split between two speakers, showing closeness or sharp interruption",
        ],
        answerIndex: 3,
        hint: "Notice how the second speaker completes the rhythm of the first speaker's verse line.",
        explanation:
          "A shared line occurs when one character finishes another's line of verse, keeping the rhythm unbroken to suggest closeness or a sharp interruption. A common misconception is assuming 'shared' means both actors speak the exact same words aloud in chorus.",
        guideRef: "speech-forms",
      },
      {
        id: "scr-mcq-p5-q04",
        extract: "(Lights fade to cold blue. Distant thunder rolls as a clock strikes twelve.)",
        question: "Which of the four main types of stage direction is shown in this extract?",
        options: [
          "A delivery parenthetical guiding an actor's vocal tone",
          "Technical cues guiding the lighting and sound effects",
          "An entrance and exit instruction for the performers",
          "An embedded stage direction hidden inside dialogue",
        ],
        answerIndex: 1,
        hint: "Ask which department of a theatre production would act on these instructions.",
        explanation:
          "Instructions for lighting changes and sound effects are technical cues, one of the four main kinds of stage direction alongside entrances/exits, movement/action and delivery parentheticals. Calling this an embedded stage direction is a common error because embedded directions live inside spoken dialogue rather than separate brackets.",
        guideRef: "stage-directions",
      },
      {
        id: "scr-mcq-p5-q05",
        extract:
          "OPHELIA: Walk here, Ophelia. Read this, Ophelia. Give these back, Ophelia.\n(Beat.)\nNo one has ever said: speak, Ophelia.",
        question: "What does the short stage direction '(Beat.)' signal to the actor and director?",
        options: [
          "A tiny pause where a thought or feeling shifts before the next line",
          "A loud rhythmic drum effect played from offstage to raise suspense",
          "A sudden burst of rapid overlapping speech between two characters",
          "A sharp blackout closing the scene on an unanswered dramatic question",
        ],
        answerIndex: 0,
        hint: "It is one of the tools playwrights use to slow a scene down for a split second.",
        explanation:
          "A beat is a tiny pause where something shifts internally or emotionally, letting the preceding line sink in before a crucial thought lands. Taking 'beat' literally as a musical drum cue is a common student trap.",
        guideRef: "pace-structure",
      },
      {
        id: "scr-mcq-p5-q06",
        question: "A student drafts a two-page scene in which two classmates happily agree on their holiday plans from beginning to end. What essential dramatic element is missing?",
        options: [
          "A narrator who explains their friendship and backstory to the audience",
          "A lengthy soliloquy delivered alone at the very opening of the scene",
          "Conflict, where a character's want meets an obstacle in its way",
          "A naturalistic set packed with realistic furniture and working props",
        ],
        answerIndex: 2,
        hint: "Think about what is described as the engine of drama.",
        explanation:
          "Conflict — a want meeting an obstacle — is the engine of drama; without it, a scene is just people chatting. Students often mistakenly try to rescue a flat scene by adding a narrator or extra set detail instead of giving the characters competing goals.",
        guideRef: "dramatic-devices",
      },
      {
        id: "scr-mcq-p5-q07",
        question: "Why is 'downstage centre' regarded as the most powerful position an actor can occupy on stage?",
        options: [
          "It moves the performer furthest from the audience to build a sense of mystery",
          "It is close to the audience and central, making the actor impossible to ignore",
          "It elevates the performer physically higher than every other character on stage",
          "It tucks the performer towards the audience's right for secret whispered asides",
        ],
        answerIndex: 1,
        hint: "Combine what 'downstage' means with being right in the centre of the stage map.",
        explanation:
          "Downstage is nearest the audience, so downstage centre puts an actor both close and central, commanding full focus. Confusing downstage with upstage (the back of the stage) or mixing up stage position with height (levels) are frequent exam errors.",
        guideRef: "stagecraft",
      },
      {
        id: "scr-mcq-p5-q08",
        question: "How does Aimé Césaire's play 'A Tempest' (1969) adapt Shakespeare's 'The Tempest'?",
        options: [
          "It preserves Shakespeare's exact verse while relocating the island to outer space",
          "It transforms the plot into a musical about rival teenage gangs in New York",
          "It inserts a missing wedding scene between Miranda and Ferdinand at the close",
          "It retells the island story from Caliban's anti-colonial point of view",
        ],
        answerIndex: 3,
        hint: "Think about which of the three adaptation approaches — modernising, missing scene or flipping viewpoint — Césaire uses.",
        explanation:
          "Aimé Césaire's 'A Tempest' flips the point of view to retell the island story from Caliban's anti-colonial perspective, foregrounding a voice sidelined in the original. Students sometimes confuse it with 'West Side Story' (rival gangs in New York) or Baz Luhrmann's 'Romeo + Juliet' (keeping Shakespeare's words in a modern setting).",
        guideRef: "adapting-shakespeare",
      },
      {
        id: "scr-mcq-p5-q09",
        extract:
          "DEV: Look, I never meant to—\nPRIYA: You never mean to, Dev.\nDEV: If you'd just listen for a second...",
        question: "How do the dash and the ellipsis guide the actors' delivery in this exchange?",
        options: [
          "Both punctuation marks tell the actors to drop their voices to a quiet aside",
          "The dash marks slow hesitation, while the ellipsis shows Priya cutting Dev off",
          "The dash marks Priya interrupting Dev, while the ellipsis shows Dev trailing off",
          "Both punctuation marks instruct the actors to freeze before a sudden blackout",
        ],
        answerIndex: 2,
        hint: "Match each punctuation mark carefully: one stops a speaker abruptly, the other fades out.",
        explanation:
          "In script dialogue, a dash (—) marks a sharp interruption by another speaker, whereas an ellipsis (...) indicates hesitation or trailing off. Reversing the two functions is a very common error when punctuating natural-sounding speech.",
        guideRef: "dialogue-voice",
      },
      {
        id: "scr-mcq-p5-q10",
        question: "In a handwritten exam, you cannot type italics for stage directions. What layout rule should you follow instead?",
        options: [
          "Enclose every stage direction in brackets and stay consistent throughout",
          "Place stage directions inside speech marks so they stand out from dialogue",
          "Write stage directions in capital letters and put spoken lines in brackets",
          "Omit all stage directions completely because only typed scripts require them",
        ],
        answerIndex: 0,
        hint: "Examiners look for clarity and consistency when you cannot use italics.",
        explanation:
          "In handwritten scripts, brackets replace italics for stage directions, and keeping one consistent format across the whole scene makes the script readable for actors and examiners. Putting stage directions in speech marks is a common trap that blurs script layout with story writing.",
        guideRef: "script-conventions",
      },
      {
        id: "scr-mcq-p5-q11",
        question: "Which grammatical person should you use when writing a commentary on your own script, and why?",
        options: [
          "Second person ('You notice...'), to instruct the examiner directly how to react",
          "Third person ('The writer chose...'), because 'I' is forbidden in English exams",
          "Passive voice only ('It was written...'), to keep personal decisions out of sight",
          "First person ('I chose...'), because you are justifying your own creative choices",
        ],
        answerIndex: 3,
        hint: "A reflective commentary explains why you crafted each line and stage direction.",
        explanation:
          "A commentary should be written in the first person ('I chose...', 'I intended...') because it is a personal rationale explaining why you made each creative decision. Many students wrongly force third person ('the writer') out of habit from analytical essays on other authors.",
        guideRef: "writing-commentary",
      },
      {
        id: "scr-mcq-p5-q12",
        question: "Why do theatre audiences usually treat what a character says in a soliloquy as the honest truth?",
        options: [
          "Because soliloquies must always be written in neat rhyming couplets of verse",
          "Because the speaker is alone on stage, with no other character there to deceive",
          "Because a soliloquy is delivered in the present tense like a stage direction",
          "Because dramatic conventions forbid characters from lying at any point in a play",
        ],
        answerIndex: 1,
        hint: "Consider who is listening when a character delivers a soliloquy compared with a conversation.",
        explanation:
          "In a soliloquy, the character is alone on stage speaking their private thoughts aloud, so the audience assumes they have dropped any social mask and are revealing the truth beneath earlier subtext. Confusing a soliloquy with a persuasive monologue spoken to other characters misses why privacy signals honesty.",
        guideRef: "speech-forms",
      },
      {
        id: "scr-mcq-p5-q13",
        question: "How does a minimalist or symbolic set differ from a naturalistic set in theatre stagecraft?",
        options: [
          "A minimalist set uses a few suggestive objects on a bare stage, whereas a naturalistic set recreates a lifelike room",
          "A minimalist set avoids lighting and sound cues completely, whereas a naturalistic set relies mostly on background music",
          "A minimalist set is reserved strictly for light comedies, whereas a naturalistic set is reserved strictly for tragedies",
          "A minimalist set prevents actors from handling any props, whereas a naturalistic set replaces dialogue with real objects",
        ],
        answerIndex: 0,
        hint: "Compare 'a single chair on a bare stage' with 'a realistic kitchen with a working tap'.",
        explanation:
          "A naturalistic set aims for lifelike realism (such as a kitchen with a working tap), while a minimalist or symbolic set strips the stage back to a few meaningful items (like a single chair) so objects and actors carry greater symbolic weight. Assuming minimalism bans props, lighting or serious drama is a common misconception.",
        guideRef: "stagecraft",
      },
      {
        id: "scr-mcq-p5-q14",
        extract: "(HANA has dreaded Friday all week because of the music audition.)",
        question: "Which rewrite best fixes this novel-style stage direction so that it passes the see-or-hear test?",
        options: [
          "(HANA stands in the hall, thinking anxiously about Friday's music audition.)",
          "(HANA remembered how terrified she had felt all week about Friday's test.)",
          "(HANA feels a cold wave of dread whenever she glances towards the calendar.)",
          "(HANA circles Friday on the calendar in red pen, then crosses it out twice.)",
        ],
        answerIndex: 3,
        hint: "Check each option: can an audience sitting in row ten literally see or hear it?",
        explanation:
          "Circling and crossing out Friday on a calendar is a concrete, visible action in the present tense that shows Hana's dread without narrating her mind. Options using 'thinking', 'remembered' or 'feels' fall into the classic exam trap of writing invisible inner states as stage directions.",
        guideRef: "stage-directions",
      },
      {
        id: "scr-mcq-p5-q15",
        extract:
          "(The bell above the shop door jangles, off. Both freeze.)\nMUM: (off) Nia? Is that the delivery?\n(NIA looks at SAM. SAM shakes his head, very slightly.)\nNIA: (calling) Just the wind, Mum!",
        question: "Why does this exchange in 'Saturday Shift' create dramatic irony?",
        options: [
          "Because Nia speaks a private soliloquy while completely alone in the bakery",
          "Because Sam shouts through the closed door that he has left university early",
          "Because the audience sees Sam hiding inside while Mum thinks no one arrived",
          "Because the jangling shop bell signals that the scene takes place in the past",
        ],
        answerIndex: 2,
        hint: "Ask what the audience knows right now that the offstage character does not.",
        explanation:
          "Dramatic irony relies on a knowledge gap: the audience watches Sam silently warn Nia while Mum, offstage, accepts the excuse 'Just the wind'. Students often mislabel any secret or lie as a soliloquy, forgetting that dramatic irony is specifically about what the audience knows that another character does not.",
        guideRef: "dramatic-devices",
      },
      {
        id: "scr-mcq-p5-q16",
        question: "When you modernise a Shakespeare scene for a contemporary setting, what is the 'dramatic core' that you must preserve?",
        options: [
          "The original Elizabethan costumes, props and historic stage design",
          "The central relationships, key conflict and outcome of the scene",
          "Every original archaic pronoun such as 'thou', 'thee' and 'thy'",
          "The exact number of spoken lines found in Shakespeare's script",
        ],
        answerIndex: 1,
        hint: "Think about what remains the same when Juliet and the Nurse become a teenager and a live-in carer in a modern kitchen.",
        explanation:
          "A strong modernisation updates setting and language while keeping the dramatic core — the relationships, central conflict and outcome — so the scene stays recognisable as an adaptation of the source. Believing you must keep Elizabethan clothes or 'thou' confuses modernising with writing a Shakespearean pastiche.",
        guideRef: "adapting-shakespeare",
      },
      {
        id: "scr-mcq-p5-q17",
        question: "Why does the guide recommend covering up the character names in the margin when editing your own script?",
        options: [
          "To test whether each character's voice is distinct enough to tell apart on its own",
          "To check whether every stage direction has been written correctly in the past tense",
          "To prove that the script can be staged smoothly without a dramatis personae list",
          "To confirm that every speaker uses identical sentence lengths and formal vocabulary",
        ],
        answerIndex: 0,
        hint: "Imagine reading the Nurse and Juliet side by side with their names hidden.",
        explanation:
          "Hiding the names checks whether each character has a recognisable idiolect through vocabulary, sentence length and speech habits; if all lines sound interchangeable, the voices need sharpening. Making every character use identical sentence lengths and formality is actually one of the main exam mistakes.",
        guideRef: "dialogue-voice",
      },
      {
        id: "scr-mcq-p5-q18",
        question: "Why does Shakespeare sometimes place the Nurse's lively, comic chatter straight before devastating news?",
        options: [
          "To drain away all tension so the audience stays relaxed for the next scene",
          "To fill stage time while main performers change into darker costumes backstage",
          "To create contrast or juxtaposition, making the drop into tragedy feel steeper",
          "To transform the structure of the play into a light-hearted comedy instead",
        ],
        answerIndex: 2,
        hint: "Think about how lightness right next to darkness makes the darkness feel.",
        explanation:
          "Placing comedy right before tragedy is contrast (or juxtaposition): the cheerful chatter sharpens the emotional drop when disaster hits. A common misconception is thinking comic moments weaken a tragedy, when in fact variety makes painful moments land harder.",
        guideRef: "pace-structure",
      },
      {
        id: "scr-mcq-p5-q19",
        extract: "(They ice side by side, not speaking. Lights fade slowly.)",
        question: "Why is a slow lighting fade more suitable than a sudden blackout for this ending of 'Saturday Shift'?",
        options: [
          "A slow fade informs the audience that the bakery has lost electrical power",
          "A sudden blackout is allowed only when a main character dies on the stage",
          "A slow fade pushes the pace faster towards an explosive verbal argument",
          "A slow fade lets the quiet, unspoken moment linger instead of snapping it shut",
        ],
        answerIndex: 3,
        hint: "Compare the mood of icing buns in silence with the shock of a sudden cliffhanger.",
        explanation:
          "A slow fade lets a tender, lingering image settle with the audience, matching the quiet solidarity of Nia and Sam working side by side. Treating blackouts as mandatory for every ending — or reading a fade literally as a power cut — misses how lighting creates mood and pace.",
        guideRef: "stagecraft",
      },
      {
        id: "scr-mcq-p5-q20",
        question: "In a commentary paragraph built on the CQTEL structure (Choice, Quote, Technique, Effect, Link), what belongs in the 'Quote' step?",
        options: [
          "A quotation from a theatre review praising Shakespeare's original plays",
          "A short quotation from your own script used as evidence for your choice",
          "A complete copy of your entire dialogue so the marker need not look back",
          "A bare list of dramatic terms written without referring to your wording",
        ],
        answerIndex: 1,
        hint: "You treat your own script like a set text that needs textual evidence.",
        explanation:
          "In CQTEL, the Quote step embeds a short quotation from your own script as evidence, just as you quote Shakespeare in a literature essay. Many students mistakenly quote only Shakespeare or list dramatic terms without proving where they appear in their own writing.",
        guideRef: "writing-commentary",
      },
    ],
  },
  {
    id: "scr-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "scr-mcq-p6-q01",
        extract:
          "LIAM: I swear I put the spare key by the kettle, or maybe in my coat pocket, honestly I checked twice before the bus came—\nDAD: Gone.",
        question: "How does the contrast in sentence length develop character voice in this short extract?",
        options: [
          "Liam's long sentence shows calm control, while Dad's single word shows confusion",
          "Liam's run-on sentence conveys panic, while Dad's single word sounds cold and blunt",
          "Both voices sound identical because neither character uses formal archaic language",
          "Dad's clipped single-word reply acts as an exposition dump revealing old backstory",
        ],
        answerIndex: 1,
        hint: "Match how nervous speakers babble against how cold, stern speakers answer.",
        explanation:
          "Sentence length is a powerful voice-building tool: Liam babbles in a breathless run-on sentence that exposes his panic, whereas Dad's single word 'Gone.' projects cold, clipped control. Assuming a shorter line means less authority or confusion misreads how bluntness asserts power.",
        guideRef: "dialogue-voice",
      },
      {
        id: "scr-mcq-p6-q02",
        extract:
          "NURSE: There. A bride. Your mother will weep.\nJULIET: (very still beneath the veil) Yes. I think she will.",
        question: "In a missing scene set after Juliet receives Friar Laurence's potion, why does Juliet's quiet reply hit the audience so powerfully?",
        options: [
          "Because Juliet is happily imagining her mother crying joyful tears at the wedding",
          "Because the Nurse already knows about the potion and shares a joke with Juliet",
          "Because the short exchange speeds up the dialogue through rapid stichomythia",
          "Because dramatic irony reveals the dark truth: the tears will be of grief, not joy",
        ],
        answerIndex: 3,
        hint: "Compare what the Nurse assumes the tears are for with what the audience knows is coming.",
        explanation:
          "Because the audience knows Juliet plans to fake her death with the Friar's potion, dramatic irony turns the Nurse's cheerful remark about happy wedding tears into a chilling foreshadowing of grief. Reading Juliet's 'Yes' at face value misses both the subtext and the audience's foreknowledge.",
        guideRef: "dramatic-devices",
      },
      {
        id: "scr-mcq-p6-q03",
        extract:
          "SCENE 2. The kitchen. Midnight.\n(MAYA sits alone at the table, staring at a sealed envelope.)\nTOM: You didn't open it yet?",
        question: "Which script convention error should be fixed before actors rehearse this opening?",
        options: [
          "Tom's entrance is never marked, so actors do not know when or how he arrives",
          "Maya's and Tom's names should appear in lower-case italics rather than capitals",
          "Tom's spoken line requires speech marks and a reporting clause like 'he asked'",
          "The opening stage direction should be rewritten in the past tense ('sat alone')",
        ],
        answerIndex: 0,
        hint: "Read the opening direction carefully: how many people are actually on stage when Tom speaks?",
        explanation:
          "Scripts must mark every entrance and exit so performers know who is on stage; here Maya is explicitly alone, yet Tom speaks without an '(Enter TOM.)' direction. Adding speech marks or switching to the past tense would introduce classic script-layout mistakes rather than fix the problem.",
        guideRef: "script-conventions",
      },
      {
        id: "scr-mcq-p6-q04",
        question: "During an argument, Character A steps sharply into Character B's personal space until Character B backs against a wall. What does this use of proxemics communicate?",
        options: [
          "That Character A has lost control of the exchange and is trying to apologise",
          "That both characters share equal authority and a deep bond of mutual trust",
          "That closing physical distance can express threat and intimidation, not just warmth",
          "That the director is staging the scene on a bare, minimalist set without props",
        ],
        answerIndex: 2,
        hint: "Remember that moving closer on stage can carry more than one emotional meaning depending on the context.",
        explanation:
          "Proxemics is the use of distance to express relationships: stepping close can signal trust or love, but in a conflict it communicates threat and dominance while the other character retreats. Assuming close physical distance always represents warmth or friendliness is a common trap.",
        guideRef: "stagecraft",
      },
      {
        id: "scr-mcq-p6-q05",
        question: "Why should a scriptwriter avoid placing a delivery parenthetical such as '(angrily)' or '(sadly)' before almost every line of dialogue?",
        options: [
          "Because delivery parentheticals are banned altogether by modern script rules",
          "Because actors are trained to ignore every instruction printed inside brackets",
          "Because all delivery directions belong in a single list at the end of a scene",
          "Because strong dialogue carries its own tone and constant cues crowd out actors",
        ],
        answerIndex: 3,
        hint: "Reserve parentheticals for moments when the spoken words alone could easily be misread.",
        explanation:
          "When dialogue is well crafted, its tone is already clear; crowding nearly every line with '(angrily)' or '(sadly)' shows a lack of trust in the words and actors. Thinking parentheticals are completely forbidden is also a trap, since a single sharp cue like '(sarcastically)' prevents misreading.",
        guideRef: "stage-directions",
      },
      {
        id: "scr-mcq-p6-q06",
        question: "In the five-part structure of a dramatic scene (set-up, complication, escalation, turning point, ending), what happens at the 'turning point'?",
        options: [
          "A key revelation, decision or reversal of power shifts the scene's direction",
          "The scene heading establishes the location, time of day and opening actors",
          "Every remaining question is settled neatly so all dramatic tension drains away",
          "The first small obstacle enters immediately after the opening set-up lines",
        ],
        answerIndex: 0,
        hint: "Think about the peak of the tension graph where something permanently changes.",
        explanation:
          "The turning point is where something shifts — a revelation, decision or reversal of power — driving the scene towards its ending. Students frequently confuse it with the complication (which introduces the initial obstacle earlier) or imagine it resolves all tension calmly.",
        guideRef: "pace-structure",
      },
      {
        id: "scr-mcq-p6-q07",
        question: "A playwright wants a scheming courtier to share a sarcastic private comment with the audience during a crowded banquet, making the audience their secret ally. Which speech form fits best?",
        options: [
          "A soliloquy, because it reveals a character's secret inner thoughts aloud",
          "Stichomythia, because it speeds up sharp back-and-forth conflict at table",
          "An aside, because it is heard by the audience while others on stage miss it",
          "A monologue, because it delivers a long formal speech to the banquet guests",
        ],
        answerIndex: 2,
        hint: "Notice that the room is full of other characters who must not hear the remark.",
        explanation:
          "An aside is spoken to the audience while other characters remain on stage unable to hear it, creating instant dramatic irony and making the audience a confidant. Choosing a soliloquy is the classic distractor here because a soliloquy requires the speaker to be alone on stage.",
        guideRef: "speech-forms",
      },
      {
        id: "scr-mcq-p6-q08",
        question: "In a modern 'Caliban's version' script, a writer uses contemporary everyday English throughout and saves Shakespeare's exact words 'This island's mine' for the closing line. What is the benefit of this blended register?",
        options: [
          "It disguises the fact that the new script adapts a classic Shakespeare play",
          "It keeps dialogue accessible while letting one original line land with force",
          "It converts the modern scene into a strict line-by-line Shakespeare pastiche",
          "It frees the writer from staying consistent with the plot of The Tempest",
        ],
        answerIndex: 1,
        hint: "Think about how contrasting registers make a famous line stand out.",
        explanation:
          "Choosing a blended register deliberately makes the dialogue natural for a modern audience while allowing a single echoed Shakespeare line to strike with special weight and prove knowledge of the source. Calling a single echoed line a full pastiche — or treating blended register as an error — misses this deliberate technique.",
        guideRef: "adapting-shakespeare",
      },
      {
        id: "scr-mcq-p6-q09",
        question: "Which scenario best illustrates external conflict against social rules or circumstances rather than an internal conflict?",
        options: [
          "Hamlet hesitating privately over whether he can bring himself to take revenge",
          "A student sitting alone trying to decide whether to admit a lie or keep quiet",
          "Ophelia torn inside her own mind between loyalty to Hamlet and heavy grief",
          "Juliet resisting her father's order and social pressure to marry Count Paris",
        ],
        answerIndex: 3,
        hint: "Look for an outside force standing in the character's way rather than a battle inside one mind.",
        explanation:
          "External conflict pits a character against another person, society or circumstances — such as Juliet facing her father's command to marry Paris. Choosing Hamlet's or Ophelia's private hesitation falls into the common trap of mistaking internal conflict (within one mind) for external conflict.",
        guideRef: "dramatic-devices",
      },
      {
        id: "scr-mcq-p6-q10",
        extract:
          "I chose to give Juliet the line 'Leave me tonight, Nurse' to separate her from the Nurse. This links to Shakespeare's Romeo and Juliet because Juliet stops trusting her after Act 3 Scene 5.",
        question: "Using the CQTEL structure (Choice, Quote, Technique, Effect, Link), which two elements are missing from this commentary extract?",
        options: [
          "A stated creative choice and a short quotation from the student's own script",
          "A named dramatic technique and the intended effect on the theatre audience",
          "A link to Shakespeare's original play and consistent first-person phrasing",
          "A full retelling of the scene's plot and a list of every minor character",
        ],
        answerIndex: 1,
        hint: "Check each letter of C-Q-T-E-L against the two sentences provided.",
        explanation:
          "The extract includes Choice ('I chose...'), Quote ('Leave me tonight, Nurse') and Link (Act 3 Scene 5), but omits Technique (such as subtext or proxemics) and Effect (how the audience is meant to think or feel). Students often overlook missing audience effect when a paragraph already contains a quote and a Shakespeare link.",
        guideRef: "writing-commentary",
      },
      {
        id: "scr-mcq-p6-q11",
        question: "Why is effective script dialogue described as a 'sharpened version' of real speech rather than a word-for-word transcript?",
        options: [
          "Real speech has filler and repetition, whereas script lines must work hard",
          "Real people in everyday life never interrupt each other or hesitate aloud",
          "Script dialogue must always sound formal and grand like a royal speech",
          "Stage actors struggle to memorise lines containing everyday contractions",
        ],
        answerIndex: 0,
        hint: "Ask what happens if you transcribe five minutes of ordinary unedited conversation verbatim.",
        explanation:
          "Everyday speech wanders and repeats itself ('um' and aimless repetition), so playwrights trim away filler until every line earns its place by revealing character, advancing plot or building tension. Thinking 'sharpened' means artificially formal speech confuses dramatic focus with posh vocabulary.",
        guideRef: "dialogue-voice",
      },
      {
        id: "scr-mcq-p6-q12",
        question: "Shakespeare's Globe Theatre staged plays in open daylight with very little physical scenery. How did this shape the way Shakespeare wrote his scripts?",
        options: [
          "He used coloured lighting washes and sudden blackouts to show night scenes",
          "He opened every act with long naturalistic descriptions of painted backdrops",
          "He built vivid clues into spoken dialogue so words painted time and place",
          "He avoided setting scenes at night or in storms because the stage was bare",
        ],
        answerIndex: 2,
        hint: "Recall how Juliet signals dawn in 'it is not yet near day' without any stage lights.",
        explanation:
          "Because the Globe had daylight and minimal scenery, Shakespeare built time, weather and place directly into the poetry and embedded stage directions so the audience pictured the setting through words. Assuming Elizabethan theatres used modern spotlights or blackouts is a common historical misconception.",
        guideRef: "stagecraft",
      },
      {
        id: "scr-mcq-p6-q13",
        question: "A student writes a missing scene set in Act 4 of 'Hamlet' in which Ophelia confronts Polonius face to face after Hamlet has returned from England. Why does this adaptation lose marks?",
        options: [
          "Because missing scenes are not allowed to centre on sidelined female voices",
          "Because school adaptations must always move the setting into modern times",
          "Because Ophelia is permitted only a few short lines in any stage adaptation",
          "Because it breaks consistency with the original, since Polonius is already dead",
        ],
        answerIndex: 3,
        hint: "Recall the golden rule about established events in the source play.",
        explanation:
          "Strong adaptations may shift viewpoint, setting or language, yet they must stay consistent with the original's established facts; bringing Polonius back to speak with Ophelia after his death contradicts the play. Believing 'you can change anything you like' in an adaptation is a key misconception.",
        guideRef: "adapting-shakespeare",
      },
      {
        id: "scr-mcq-p6-q14",
        question: "What is the most fundamental difference between writing a playscript and writing a short story?",
        options: [
          "A playscript has no narrator, so everything relies on dialogue and stage action",
          "A playscript is simply a story with speech marks cut and names in the margin",
          "A playscript cannot suggest a character's hidden secrets or unspoken feelings",
          "A playscript always uses the past tense to report actions already completed",
        ],
        answerIndex: 0,
        hint: "Think about who explains characters' private thoughts in a novel — and who is missing on stage.",
        explanation:
          "Without a narrator to tell the audience what a character remembers or feels, a scriptwriter must turn inner life into speech, subtext, silence or visible action. Treating a script as just a reformatted story is the #1 misconception that leads to novel-style narration.",
        guideRef: "script-conventions",
      },
      {
        id: "scr-mcq-p6-q15",
        question: "Why can a scene in which characters shout continuously from start to finish actually feel less tense than one that shifts pace?",
        options: [
          "Because theatre audiences cannot hear words clearly whenever actors shout",
          "Because nonstop shouting grows numbing, whereas sudden silence lands harder",
          "Because loud shouting belongs only in a character's solitary soliloquy",
          "Because fast dramatic pace always depends on long uninterrupted speeches",
        ],
        answerIndex: 1,
        hint: "Think about what the guide calls 'the loudest moment of all' after an argument.",
        explanation:
          "Variety controls tension: constant shouting flattens out and numbs the audience, while dropping suddenly into silence after an outburst creates sharp contrast. Assuming louder volume automatically builds greater drama ignores how pacing and stillness heighten impact.",
        guideRef: "pace-structure",
      },
      {
        id: "scr-mcq-p6-q16",
        question: "George Bernard Shaw wrote long, detailed stage directions, whereas Shakespeare wrote very few. What is the main advantage of Shakespeare's sparser approach for theatre companies?",
        options: [
          "It guarantees that every production looks identical across different centuries",
          "It frees actors from needing to plan blocking, proxemics or vocal delivery",
          "It gives actors and directors freedom to reinterpret staging for new audiences",
          "It allows the playwright to control every movement down to the exact gesture",
        ],
        answerIndex: 2,
        hint: "Compare protecting one fixed vision with inviting fresh interpretations.",
        explanation:
          "Sparse stage directions give directors and actors freedom to stage a script in fresh ways for different eras and spaces, whereas detailed directions like Shaw's protect one specific authorial vision. Confusing sparse directions with guaranteed identical performances reverses the two approaches.",
        guideRef: "stage-directions",
      },
      {
        id: "scr-mcq-p6-q17",
        question: "Why can including a brief, honest evaluation of one weakness you would improve actually strengthen your commentary?",
        options: [
          "It fills extra lines when you have forgotten to quote from your own script",
          "It persuades the marker to overlook layout mistakes in your stage directions",
          "It proves that your creative scene needed no careful planning before writing",
          "It shows critical awareness of how scripts work and reflection on your craft",
        ],
        answerIndex: 3,
        hint: "Compare claiming 'my scene is perfect' with pinpointing one specific redrafting improvement.",
        explanation:
          "A brief, specific evaluation shows that you can judge your own writing like a playwright — spotting where tension could rise sooner or a voice could sharpen — which earns credit for reflection. Many students wrongly avoid honest evaluation out of fear that admitting any flaw will automatically lose marks.",
        guideRef: "writing-commentary",
      },
      {
        id: "scr-mcq-p6-q18",
        extract:
          "OPHELIA: ...Rich gifts wax poor when givers prove unkind.\nThere, my lord.\nHAMLET: Ha, ha! are you honest?\nOPHELIA: My lord?\nHAMLET: Are you fair?\nOPHELIA: What means your lordship?",
        question: "How does the sudden shift from Ophelia's measured speech into rapid alternating half-lines change the scene?",
        options: [
          "It slows the rhythm down so Ophelia can explain her feelings calmly in detail",
          "It uses stichomythia like verbal fencing, speeding up pace to unsettle Ophelia",
          "It turns the tense confrontation into a lighthearted comic pause for the court",
          "It signals that Polonius and King Claudius have left their hiding place",
        ],
        answerIndex: 1,
        hint: "Notice how the line lengths collapse the instant Hamlet laughs and fires short questions.",
        explanation:
          "Dropping from longer courteous sentences into stichomythia speeds up the rhythm like a verbal sword fight, showing Hamlet seizing control and unsettling Ophelia. Mistaking short exchanges for a slower, calmer pause reverses the dramatic effect of rapid-fire lines.",
        guideRef: "speech-forms",
      },
      {
        id: "scr-mcq-p6-q19",
        extract:
          "(She holds out a piping bag. After a moment, SAM takes it.)\nNIA: Curly E's. Don't mess them up.\n(They ice side by side, not speaking.)",
        question: "What is the subtext behind Nia handing Sam the piping bag and saying 'Curly E's. Don't mess them up.' at the end of 'Saturday Shift'?",
        options: [
          "She silently accepts he is home and offers solidarity without forcing a confession",
          "She is genuinely furious that Sam has ruined her careful icing on the buns",
          "She has forgotten he left for university and thinks he still works every shift",
          "She is warning Sam that she intends to tell their mother he is hiding inside",
        ],
        answerIndex: 0,
        hint: "Remember that Nia just lied to Mum to protect Sam and knows he admired her curly E's on the banner.",
        explanation:
          "On the surface Nia gives a teasing bakery instruction, but the subtext is quiet forgiveness and alliance: she pulls Sam back into family routine without shaming him. Taking the line literally as anger over icing skills ignores the protective lie she just told for him.",
        guideRef: "dramatic-devices",
      },
      {
        id: "scr-mcq-p6-q20",
        extract:
          "CALIBAN: ...and then I lov'd thee,\nAnd show'd thee all the qualities o' th' isle,\nThe fresh springs, brine-pits, barren place and fertile:\nCurs'd be I that did so!\n(The Tempest, Act 1 Scene 2)",
        question: "How can a writer adapting 'Caliban's version' use these lines from Shakespeare to reshape how the audience views Caliban?",
        options: [
          "To prove that Caliban loathed Prospero from the very first moment they met",
          "To show that Prospero discovered the island's fresh springs all by himself",
          "To highlight Caliban's island knowledge and early trust before his betrayal",
          "To argue that Caliban longs to abandon the island and sail back to Milan",
        ],
        answerIndex: 2,
        hint: "Look closely at 'then I lov'd thee' and what Caliban shared before crying 'Curs'd be I that did so!'",
        explanation:
          "Echoing Caliban's intimate knowledge of the island and early generosity ('then I lov'd thee') helps an adaptation present him as an exploited host rather than a mere monster, sharpening the sense of betrayal. Misreading the curse as proof he always hated Prospero misses the painful contrast between before and after.",
        guideRef: "adapting-shakespeare",
      },
    ],
  },
];
