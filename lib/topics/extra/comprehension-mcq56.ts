import type { MCQ, Paper } from "../../types";

export const comprehensionExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "cmp-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "cmp-mcq-p5-q01",
        question:
          "According to the seven comprehension question types, which pair of tasks does NOT require analysing literary techniques?",
        options: [
          "Language analysis and structural analysis",
          "Evaluation and vocabulary in context",
          "Retrieval and summary",
          "Inference and language analysis",
        ],
        answerIndex: 2,
        hint: "Think about which two tasks ask you only to locate explicit facts or condense relevant points concisely.",
        explanation:
          "Retrieval asks for direct facts stated on the page, and summary asks you to condense relevant points in your own words — neither awards marks for spotting literary techniques. A common student trap is assuming every English exam answer must analyse similes or metaphors, which wastes time on retrieval and summary questions.",
        guideRef: "question-types",
      },
      {
        id: "cmp-mcq-p5-q02",
        question:
          "When you first open an unseen comprehension passage, which reading strategy efficiently reveals the overall gist before you tackle the questions?",
        options: [
          "Skimming the title, the opening and closing paragraphs, and the first line of each paragraph",
          "Close-reading paragraph 1 three times and annotating every verb before glancing further",
          "Scanning immediately for dates and proper nouns without checking what the passage is about",
          "Skipping the opening paragraphs and reading only the final sentence to guess the twist",
        ],
        answerIndex: 0,
        hint: "Remember which fast-reading method gives you the general overview (who, where, what and attitude) before detailed work.",
        explanation:
          "Skimming the title, the first and last paragraphs, and each paragraph's opening sentence quickly gives you the passage's overall gist before you read the questions in detail. Many students fall into the trap of close-reading paragraph 1 slowly or scanning blindly for isolated facts before understanding what the whole text is about.",
        guideRef: "skim-scan-timing",
      },
      {
        id: "cmp-mcq-p5-q03",
        extract:
          "Uncle Lim from the fourth floor shuffled past with his bird cage, glanced upward, and walked a little faster. [...] Then the wind arrived. It came racing across the basketball court, snatching up a plastic bag and a cloud of yellow petals and flinging them against the lift lobby. ('Monsoon')",
        question:
          "A student answering 'What does the wind lift into the air?' writes 'Uncle Lim's bird cage.' Why would this retrieval answer earn zero marks?",
        options: [
          "It fails to identify a literary technique such as personification or onomatopoeia",
          "It copies direct words from the passage instead of paraphrasing the whole sentence",
          "It makes an imaginative inference without embedding a short quotation of one to six words",
          "It grabs a nearby detail from earlier lines rather than what is explicitly linked to the wind",
        ],
        answerIndex: 3,
        hint: "Check carefully which noun is actually connected to the verb 'snatching up' in the extract.",
        explanation:
          "Retrieval demands precise details that directly answer the question; the wind snatches a plastic bag and yellow petals, whereas the bird cage belongs to Uncle Lim earlier in the passage. A classic retrieval trap is grabbing a 'nearby' detail from two lines earlier without checking what the text actually links to the subject of the question.",
        guideRef: "retrieval-inference",
      },
      {
        id: "cmp-mcq-p5-q04",
        extract:
          "It was a clear day, and yet there seemed an intangible pall over the face of things, a subtle gloom that made the day dark, and that was due to the absence of sun. (Jack London, 'To Build a Fire')",
        question:
          "How does Jack London help the reader work out the meaning of 'intangible pall' within this sentence?",
        options: [
          "By repeating the word 'intangible' three times so its sound mirrors the freezing wind",
          "By placing an explanatory definition clue ('a subtle gloom that made the day dark') right after it",
          "By contrasting the gloomy phrase with bright, colourful imagery of summer sunlight overhead",
          "By inserting a direct quotation from the man explaining the meaning to his travelling companion",
        ],
        answerIndex: 1,
        hint: "Look closely at the phrase immediately following the comma after 'face of things'.",
        explanation:
          "London immediately restates 'an intangible pall' with the definition clue 'a subtle gloom that made the day dark', allowing readers to unlock the unfamiliar phrase from surrounding context. Students often panic when meeting an unfamiliar word and skip the rest of the sentence, missing built-in explanation clues placed right next to it.",
        guideRef: "vocab-in-context",
      },
      {
        id: "cmp-mcq-p5-q05",
        extract:
          "Student A: \"Dickens uses a simile, 'solitary as an oyster', which creates a vivid image and makes the reader want to read on.\"\nStudent B: \"The simile 'solitary as an oyster' presents Scrooge as clamped shut inside a hard shell, isolated and secretive, yet hints that something precious may lie buried within him.\"",
        question:
          "Why would Student B score significantly higher than Student A on a language analysis question?",
        options: [
          "Student B copies out a longer quotation from the passage to prove closer reading",
          "Student B lists more literary terminology and names three different word classes",
          "Student B explains specific connotations and effects rather than relying on vague stock phrases",
          "Student B summarises the plot of the whole chapter instead of focusing on one image",
        ],
        answerIndex: 2,
        hint: "Think about the 'Why' part of WHAT-HOW-WHY analysis and what empty phrases fail to explain.",
        explanation:
          "Student B earns the 'Why' marks by unpacking what the oyster shell suggests about Scrooge's closed-off nature and hidden potential. A very common exam mistake — seen in Student A — is using generic filler like 'creates a vivid image' or 'makes the reader want to read on', which could be pasted onto almost any sentence and earns little credit.",
        guideRef: "language-analysis",
      },
      {
        id: "cmp-mcq-p5-q06",
        extract:
          "Exam question: 'How has the writer structured the passage to build tension from start to finish? (6 marks)'",
        question:
          "Which student point genuinely analyses STRUCTURE rather than slipping into language analysis?",
        options: [
          "The verb 'snatching' creates a violent image of the sudden gust attacking the playground",
          "The focus narrows from the wide afternoon sky to a single raindrop on Mei's wrist, building pressure",
          "The simile 'like dirty laundry' gives the gathering storm clouds grimy, oppressive connotations",
          "The onomatopoeic word 'hissing' helps the reader hear heavy rain striking the hot tarmac road",
        ],
        answerIndex: 1,
        hint: "Remember: language is about individual words and imagery, whereas structure is about order, shifts in focus and shape.",
        explanation:
          "Tracking how the narrative 'camera' zooms in from the wide sky to a single drop on Mei's wrist analyses structural focus and progression. One of the costliest exam mistakes is analysing verbs, similes or onomatopoeia in a structure question, because word-level imagery belongs to language analysis rather than structure.",
        guideRef: "structure",
      },
      {
        id: "cmp-mcq-p5-q07",
        extract:
          "In 1977 the government launched a ten-year clean-up. [...] It is also the best news our city has had in years. ('The Otters Who Came Back')",
        question:
          "Why do non-fiction writers frequently place verifiable facts directly beside judgement words such as 'best', 'awful' or 'simple'?",
        options: [
          "To make their personal opinions sound as solid and indisputable as established facts",
          "To turn a persuasive article into a completely neutral reference text with no viewpoint",
          "To conceal the historical dates so readers must rely on inference instead of retrieval",
          "To avoid using any figurative language or persuasive techniques elsewhere in the piece",
        ],
        answerIndex: 0,
        hint: "Think about how combining a checkable date with a strong judgement affects a reader's trust.",
        explanation:
          "Writers deliberately blend checkable facts (like the 1977 clean-up) with value judgements ('the best news') so their opinions borrow the authority of fact and feel harder to question. Students are often fooled by this blend into labelling the whole passage 'factual', missing the persuasive judgement words hidden alongside real dates.",
        guideRef: "non-fiction-viewpoint",
      },
      {
        id: "cmp-mcq-p5-q08",
        question:
          "A student is writing a 4-mark summary of the problems caused by light pollution in an article. Which habit will COST them time and marks?",
        options: [
          "Highlighting only the points that directly match the question's specific focus",
          "Condensing long explanations into concise points written in fresh vocabulary",
          "Aiming for roughly one clear, relevant point for each mark available",
          "Including vivid quotations from the article and analysing the writer's metaphors",
        ],
        answerIndex: 3,
        hint: "Recall the golden rule of summary: select, condense, own words — and what must be left out.",
        explanation:
          "A summary must be concise, written in your own words, and completely free of quotations, language analysis or personal opinions. A widespread misconception is that packing a summary with the 'best quotations' impresses examiners, when copying quotations actually loses marks and wastes precious time.",
        guideRef: "summary-evaluation",
      },
      {
        id: "cmp-mcq-p5-q09",
        question:
          "An exam task begins: 'A student remarked that the narrator seems reckless rather than brave. To what extent do you agree?' Which question type is this?",
        options: [
          "Summary, because it requires condensing the narrator's journey into a brief paragraph",
          "Evaluation, because it invites a supported judgement weighing up a viewpoint about the text",
          "Retrieval, because it asks you to locate explicit facts stated directly on the page",
          "Vocabulary in context, because it tests the dictionary meaning of the word 'reckless'",
        ],
        answerIndex: 1,
        hint: "Look closely at the command phrase 'To what extent do you agree?'",
        explanation:
          "Phrases such as 'To what extent do you agree?', 'How far do you agree?' and 'How effective...?' signal an evaluation question asking for a reasoned judgement supported by evidence and a counter-view. Students sometimes mistake a quoted student statement for a summary prompt and merely retell events instead of judging the claim.",
        guideRef: "question-types",
      },
      {
        id: "cmp-mcq-p5-q10",
        extract:
          "Nobody ever stopped him in the street to say, with gladsome looks, 'My dear Scrooge, how are you?' [...] Even the blind men's dogs appeared to know him; and when they saw him coming on, would tug their owners into doorways and up courts. (Charles Dickens, A Christmas Carol)",
        question:
          "Which student inference about Scrooge is BEST supported by the clues in this extract, without inventing unsupported claims?",
        options: [
          "Scrooge secretly weeps every evening because he regrets quarrelling with childhood friends",
          "Scrooge once worked as a dog trainer who mistreated stray animals along London's streets",
          "Scrooge's unkindness is so unmistakable that both townspeople and animals instinctively avoid him",
          "Scrooge enjoys hosting cheerful street gatherings whenever neighbours pause to greet him",
        ],
        answerIndex: 2,
        hint: "Ask yourself which deduction follows logically from the actual clues on the page rather than guesswork.",
        explanation:
          "Because nobody stops to greet Scrooge and even blind men's dogs pull their owners away, we can logically deduce that his harshness is extreme and universally sensed. A major misconception is treating inference as wild guessing — claiming Scrooge secretly weeps or trained dogs invents backstory with zero textual evidence.",
        guideRef: "retrieval-inference",
      },
      {
        id: "cmp-mcq-p5-q11",
        extract:
          "We knew that poor Oates was walking to his death, but though we tried to dissuade him, we knew it was the act of a brave man and an English gentleman. (Captain Scott's journal, March 1912)",
        question:
          "Using context clues and the prefix 'dis-' (away from / opposite), what does 'dissuade' mean in Scott's sentence?",
        options: [
          "To try to persuade someone not to carry out a planned action",
          "To force someone angrily out of a shelter during a severe blizzard",
          "To praise someone warmly for selecting a dangerous polar route",
          "To guide someone carefully along a safe path back to base camp",
        ],
        answerIndex: 0,
        hint: "Notice the contrasting word 'but' — Scott's team knew Oates was walking to his death, so what did they try to do first?",
        explanation:
          "The root relates to 'persuade' and the prefix 'dis-' reverses it, while the context ('walking to his death, but though we tried...') confirms the team urged Oates NOT to leave the tent. Students who ignore the prefix 'dis-' or misread 'but though' often guess the opposite meaning, thinking the men encouraged or forced him out.",
        guideRef: "vocab-in-context",
      },
      {
        id: "cmp-mcq-p5-q12",
        extract:
          "The cold within him froze his old features, nipped his pointed nose, shrivelled his cheek, stiffened his gait. (Charles Dickens, A Christmas Carol)",
        question:
          "Why is the verb 'nipped' more effective here than a plainer verb such as 'touched' when describing Scrooge?",
        options: [
          "It suggests the winter breeze feels gentle and soothing against Scrooge's face",
          "It proves that Scrooge suffers only from outdoor snowstorms rather than inner coldness",
          "It establishes a regular rhyming pattern with the surrounding nouns 'nose' and 'cheek'",
          "It conveys a sharp, pinching bite that subtly echoes Scrooge's tight-fisted, penny-pinching greed",
        ],
        answerIndex: 3,
        hint: "Think about the physical action of a 'nip' and how it connects to Scrooge's stingy personality.",
        explanation:
          "Unlike the neutral verb 'touched', 'nipped' suggests a sharp, tight, pinching bite, linking the physical chill on Scrooge's face to his mean, penny-pinching character. Students often miss single-word connotations like 'nipped' because they look only for obvious similes and overlook how precise verbs reinforce characterisation.",
        guideRef: "language-analysis",
      },
      {
        id: "cmp-mcq-p5-q13",
        question:
          "Which combination of features is most characteristic of a persuasive SPEECH rather than a diary, letter or feature article?",
        options: [
          "Direct address to listeners, rhetorical questions, deliberate repetition and a call to action",
          "A bold headline, a brief standfirst summary beneath it and quoted eyewitness reactions",
          "Dated first-person entries recording private reflections on daily hardships and weather",
          "A postal address, a formal greeting at the top and a polite sign-off to one recipient",
        ],
        answerIndex: 0,
        hint: "Picture someone standing in front of a live audience trying to move them to think or act differently.",
        explanation:
          "Speeches are crafted to be heard aloud and stir listeners, so they rely on direct address, rhetorical questions, repetition and a clear call to action. Students often confuse non-fiction forms — mistaking headlines and standfirsts (article features) or dated entries (diary features) for speech conventions.",
        guideRef: "non-fiction-viewpoint",
      },
      {
        id: "cmp-mcq-p5-q14",
        question:
          "Halfway through a timed comprehension paper, you get stuck on a tricky 2-mark vocabulary question. What is the smartest exam-management move?",
        options: [
          "Spend ten extra minutes re-reading the whole passage from line 1 until inspiration strikes",
          "Skip the question permanently and refuse to return even if you finish the paper early",
          "Leave a clear space, move on to protect time for higher-mark questions, and return at the end",
          "Copy out the entire surrounding paragraph hoping the examiner spots the right meaning inside it",
        ],
        answerIndex: 2,
        hint: "Think about how many minutes a 2-mark task deserves compared with an 8- or 10-mark question later.",
        explanation:
          "Following the minutes-per-mark rule, a 2-mark question should take roughly two minutes; leaving a gap and moving on prevents you from starving high-mark analysis or evaluation questions of time, and you can revisit it during your final check. A common trap is getting stubbornly stuck on a small question and sacrificing 8–10 marks later.",
        guideRef: "skim-scan-timing",
      },
      {
        id: "cmp-mcq-p5-q15",
        extract:
          "Opening: 'The key still stuck. Ah Ma's key had always stuck.'\nEnding: 'Then he went back to the door, fought with the key — up, left, a hard shove — and locked it carefully behind him. Some things, he decided, you keep.' ('Number 47')",
        question:
          "Why does repeating the stubborn key at the end of a story create a satisfying cyclical structure instead of feeling repetitive?",
        options: [
          "It hides the resolution from the reader so the plot ends on an unexplained cliffhanger",
          "It echoes the opening detail while highlighting how the character's understanding has shifted",
          "It jumps suddenly back into the distant past to introduce brand-new childhood backstory",
          "It speeds up the physical action into frantic panic through rapid dialogue between characters",
        ],
        answerIndex: 1,
        hint: "Compare how Daniel feels when unlocking the door at the start with his final thought ('Some things, he decided, you keep').",
        explanation:
          "A cyclical ending deliberately mirrors the opening while revealing growth or emotional change — here the same stubborn key now feels like something precious to honour and preserve rather than a mere nuisance. Students often confuse cyclical structure with a cliffhanger or assume repeating an image means nothing has progressed.",
        guideRef: "structure",
      },
      {
        id: "cmp-mcq-p5-q16",
        extract:
          "Had we lived, I should have had a tale to tell of the hardihood, endurance, and courage of my companions which would have stirred the heart of every Englishman. (Captain Scott, 'Message to the Public', 1912)",
        question:
          "Beyond simply recording expedition events, what dual purpose is most evident in this extract from Scott's 'Message to the Public'?",
        options: [
          "To entertain young readers with comic exaggeration and light-hearted understatement",
          "To advise future polar tourists on practical routes and affordable winter clothing",
          "To argue bitterly against rival explorers by accusing them of breaking expedition rules",
          "To honour his companions' bravery and move British readers to remember and support their families",
        ],
        answerIndex: 3,
        hint: "Notice who Scott imagines reading his words ('every Englishman') and the emotional effect he wants ('stirred the heart').",
        explanation:
          "Non-fiction texts often combine purposes: here Scott informs posterity of his team's endurance while aiming to stir national pride and compassion so the public will honour them and care for their dependents. A common misconception is assuming journals only record private facts, overlooking Scott's conscious public purpose.",
        guideRef: "non-fiction-viewpoint",
      },
      {
        id: "cmp-mcq-p5-q17",
        extract:
          "The cold within him froze his old features, nipped his pointed nose... A frosty rime was on his head... He carried his own low temperature always about with him; he iced his office in the dog-days; and didn't thaw it one degree at Christmas. (Charles Dickens, A Christmas Carol)",
        question:
          "When a reader zooms out across this entire paragraph to notice how winter imagery ('froze', 'frosty rime', 'iced', 'thaw') runs continuously throughout, which technique are they identifying?",
        options: [
          "A one-line cliffhanger that accelerates narrative pace",
          "A cyclical structure that returns to the opening setting",
          "An extended metaphor sustained across the passage to represent emotional cruelty",
          "A neutral factual report explaining Victorian winter weather conditions",
        ],
        answerIndex: 2,
        hint: "What do we call a single figurative comparison developed across several lines or an entire paragraph?",
        explanation:
          "When one figurative comparison — here equating Scrooge's heartlessness with freezing cold — is sustained across a whole paragraph, it forms an extended metaphor. Students often zoom in on single words but forget to zoom out to patterns, or mistakenly call repeated imagery a cyclical structure instead of an extended metaphor.",
        guideRef: "language-analysis",
      },
      {
        id: "cmp-mcq-p5-q18",
        extract:
          "He was quick and alert in the things of life, but only in the things, and not in the significances. (Jack London, 'To Build a Fire')",
        question:
          "A question asks you to explain 'in your own words' what this sentence says about the man. Which answer genuinely paraphrases it without reusing the text's key words?",
        options: [
          "He noticed practical surface facts rapidly, yet failed to grasp their deeper meaning or danger",
          "He was quick and alert about everyday things, though not about their true significances",
          "He moved clumsily across the trail because he forgot to check his pocket watch on the bank",
          "He stayed alert to practical life and thought deeply about every deeper significance around him",
        ],
        answerIndex: 0,
        hint: "Check which answer expresses the exact same idea while replacing key words like 'quick', 'alert', 'things' and 'significances'.",
        explanation:
          "Genuine paraphrasing translates every key idea into fresh vocabulary ('practical surface facts rapidly' / 'failed to grasp their deeper meaning'). A frequent exam mistake is keeping the passage's key words ('quick', 'alert', 'things', 'significances') and changing only tiny connecting words, which fails 'in your own words' criteria.",
        guideRef: "retrieval-inference",
      },
      {
        id: "cmp-mcq-p5-q19",
        extract:
          "Question: \"'To Build a Fire' makes the reader feel sympathy rather than frustration towards the unnamed man.\" How far do you agree? (10 marks)",
        question:
          "Which opening sentence sets up the strongest top-band evaluation response?",
        options: [
          "I completely agree with this statement because the man is definitely freezing and miserable throughout.",
          "In this passage, Jack London uses repetition, personification, adjectives and short sentences effectively.",
          "First, the man turns off the Yukon trail at nine o'clock, pauses on a steep bank and checks his watch.",
          "I partly agree: while the harsh, sunless setting invites sympathy, the man's lack of imagination makes his carelessness frustrating.",
        ],
        answerIndex: 3,
        hint: "Remember that 'how far' invites a judgement of degree that leaves room to weigh up both sides.",
        explanation:
          "A top-band evaluation opens with a nuanced verdict ('I partly agree') that directly answers the question and previews a balanced counter-view. Examiners penalise one-sided 'I completely agree' openings with no counter-argument, as well as openings that merely list techniques or retell the plot.",
        guideRef: "summary-evaluation",
      },
      {
        id: "cmp-mcq-p5-q20",
        extract:
          "Prompt 1: 'What colours are the clouds in paragraph 2? (1 mark)'\nPrompt 2: 'What does Mei's decision to wait at the void deck past five o'clock suggest about her trust in her brother? (3 marks)'",
        question:
          "How do the reading skills required by Prompt 1 and Prompt 2 differ?",
        options: [
          "Prompt 1 requires evaluating the writer's viewpoint, while Prompt 2 asks for a concise summary",
          "Prompt 1 tests explicit retrieval of a stated detail, while Prompt 2 requires inferring meaning from clues",
          "Prompt 1 asks for language analysis of connotations, while Prompt 2 tests scanning for a single date",
          "Prompt 1 requires paraphrasing in your own words, while Prompt 2 asks you to track structural shifts",
        ],
        answerIndex: 1,
        hint: "Compare the command words ('What colours are...' vs 'What does... suggest') and the marks offered.",
        explanation:
          "Prompt 1 (1 mark) asks for a single explicit fact stated on the page (retrieval), whereas Prompt 2 (3 marks) uses the word 'suggest' to signal inference — deducing implicit meaning using clues and explanation. Misreading an inference prompt as simple retrieval often leads students to write one brief fact and throw away two explanation marks.",
        guideRef: "question-types",
      },
    ],
  },
  {
    id: "cmp-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "cmp-mcq-p6-q01",
        question:
          "In a 60-minute paper worth 50 marks (with 10 minutes set aside for reading), a student spends 12 minutes perfecting a 4-mark retrieval task. What is the main consequence of this timing mistake?",
        options: [
          "Examiners automatically award bonus marks for extra polish on early retrieval answers",
          "They lose roughly 8 minutes needed for high-mark analysis or evaluation questions later",
          "They gain extra checking time because early retrieval points double as final summaries",
          "The remaining questions shrink in mark value to match the shorter time left on the clock",
        ],
        answerIndex: 1,
        hint: "Apply the one-minute-per-mark rule to see how much time was overspent on those 4 marks.",
        explanation:
          "At roughly one minute per mark, a 4-mark retrieval task should take about 4 minutes; spending 12 minutes steals 8 crucial minutes from big 8- or 10-mark questions at the end of the paper. Students often linger on early questions because they feel easy and safe, not realising you can never earn more than 4 marks on a 4-mark question.",
        guideRef: "skim-scan-timing",
      },
      {
        id: "cmp-mcq-p6-q02",
        extract:
          "No beggars implored him to bestow a trifle, no children asked him what it was o'clock, no man or woman ever once in all his life inquired the way to such and such a place, of Scrooge. (Charles Dickens, A Christmas Carol)",
        question:
          "In this sentence, how do the connotations of 'implored' go further than a neutral synonym like 'asked'?",
        options: [
          "'Implored' suggests casual, cheerful conversation exchanged politely between close neighbours on the street",
          "'Implored' carries legal authority, hinting that beggars had official permission to stop passers-by",
          "'Implored' suggests loud, aggressive threats, making Scrooge seem courageous for refusing to listen",
          "'Implored' conveys urgent, desperate pleading, showing Scrooge is too harsh even for starving beggars",
        ],
        answerIndex: 3,
        hint: "Contrast the emotional intensity of begging desperately with simply asking an ordinary question.",
        explanation:
          "While 'implored' denotes asking, its connotations of desperate, urgent pleading heighten the hyperbole: if even starving beggars will not plead with Scrooge for a tiny coin, his coldness must be terrifying. Students who rely only on basic denotation treat 'implored' and 'asked' as interchangeable and miss the emotional weight Dickens creates.",
        guideRef: "vocab-in-context",
      },
      {
        id: "cmp-mcq-p6-q03",
        extract:
          "Paragraph 3 describes an empty, silent shophouse with bare glass jars on the counter.\nParagraph 4 begins: 'He was seven the first time she let him behind the counter. He remembered the jars glowing like lanterns...' ('Number 47')",
        question:
          "What is the main structural effect of inserting this flashback immediately after describing the silent, empty room?",
        options: [
          "It supplies warm backstory and creates sharp contrast between the lively past and the empty present",
          "It resolves the ending early so the reader no longer needs to finish the closing paragraphs",
          "It introduces a second narrator who disagrees with Daniel's memory of the old shophouse",
          "It speeds up the physical action into an urgent chase across the busy city streets",
        ],
        answerIndex: 0,
        hint: "Compare the sensory mood of the bare jars in paragraph 3 with the 'glowing' jars in paragraph 4.",
        explanation:
          "A flashback jumps back in time to fill in backstory and sharpen contrast — placing the bright, bustling childhood memory right beside the silent present makes Ah Ma's absence feel far more poignant. A common structural mistake is treating a flashback as mere background summary without explaining the emotional contrast created by its placement.",
        guideRef: "structure",
      },
      {
        id: "cmp-mcq-p6-q04",
        extract:
          "Question: 'What can you infer about the man's experience in the Yukon? Use evidence from the text.' (Jack London, 'To Build a Fire')",
        question:
          "Which sentence demonstrates the strongest exam habit for embedding evidence in an inference answer?",
        options: [
          "He is new, shown in: \"It was not because he was long used to it. He was a newcomer in the land, a chechaquo, and this was his first winter.\"",
          "He must be a seasoned polar veteran, although no line in the passage explicitly states his background or journeys.",
          "Calling him 'a chechaquo' on 'his first winter' implies his lack of local experience blinds him to the Yukon's real danger.",
          "Because London calls the trail 'little-travelled', we should copy out the whole opening paragraph without explaining clues.",
        ],
        answerIndex: 2,
        hint: "Look for short embedded quotations (1–6 words) paired with a clear explanation of what the clue reveals.",
        explanation:
          "Strong inference answers embed short, targeted quotations ('a chechaquo', 'his first winter') smoothly inside a sentence and explain what they deduce from them. Copying out whole multi-sentence chunks wastes time and fails to pinpoint the exact evidence, while guessing without clues breaks the core rule of inference.",
        guideRef: "retrieval-inference",
      },
      {
        id: "cmp-mcq-p6-q05",
        question:
          "A vocabulary-in-context question is worth 2 marks instead of 1 mark: 'Explain what the word \"laboured\" suggests in Scott's sentence.' What earns the second mark?",
        options: [
          "Adding what the word implies in context (exhausting, painful struggle) after giving its clear meaning",
          "Listing five unrelated dictionary meanings of the word from different historical centuries",
          "Commenting on the paragraph structure and counting how many sentences follow the quotation",
          "Copying out the complete journal entry from start to finish in neat handwriting",
        ],
        answerIndex: 0,
        hint: "Remember how a 2-mark vocabulary question builds on a basic 1-mark definition.",
        explanation:
          "On a 2-mark vocabulary question, the first mark rewards an accurate meaning in context (worked extremely hard) and the second rewards explaining what that choice suggests (gruelling, punishing physical effort that deepens Scott's bitterness). Many students stop after writing a single one-word synonym and leave the second mark unclaimed.",
        guideRef: "question-types",
      },
      {
        id: "cmp-mcq-p6-q06",
        extract:
          "Draft X: \"The writer uses personification, a simile, a list, onomatopoeia, short sentences and pathetic fallacy to describe the storm.\"\nDraft Y: \"The personification 'The palm trees bowed' makes the wind seem like an unstoppable ruler forcing nature into submission, heightening Mei's vulnerability.\"",
        question:
          "According to mark-scheme principles for language analysis, why does Draft Y earn far more credit than Draft X?",
        options: [
          "Draft Y avoids naming any literary terminology at all so the paragraph sounds conversational",
          "Draft Y focuses strictly on the author's biography rather than the words on the page",
          "Draft Y covers the entire passage in chronological order without zooming in on specific words",
          "Draft Y explores a precise quotation and its effect in depth instead of merely listing technique labels",
        ],
        answerIndex: 3,
        hint: "Recall the misconception about whether naming more literary terms automatically produces a higher mark.",
        explanation:
          "Marks in language analysis come primarily from explaining effects: two techniques analysed deeply will always outscore six techniques merely listed without quotation or explanation. Draft X falls straight into the 'feature-spotting' trap — piling up technical terms while saying nothing about how the words affect the reader.",
        guideRef: "language-analysis",
      },
      {
        id: "cmp-mcq-p6-q07",
        extract:
          "Great God! this is an awful place and terrible enough for us to have laboured to it without the reward of priority. (Captain Scott's journal, 17 January 1912)",
        question:
          "A classmate insists that Scott's words 'this is an awful place' must be a FACT because almost everyone agrees the South Pole is harsh. Why is your classmate mistaken?",
        options: [
          "Because anything written in a first-person diary automatically counts as fictional storytelling",
          "Because historical statements written before 1950 can no longer be checked by modern readers",
          "Because 'awful' is a personal value judgement that cannot be proved objectively, even if widely shared",
          "Because facts only appear in newspaper headlines and never exist inside explorers' journals",
        ],
        answerIndex: 2,
        hint: "Apply the 'Check it or Challenge it' test: does popularity turn a value judgement into a verifiable fact?",
        explanation:
          "A fact can be checked and proved true or false (such as temperature or distance), whereas 'awful' is a judgement word that remains an opinion no matter how many people agree with it. One of the most stubborn misconceptions in non-fiction reading is assuming that a widely shared opinion becomes a fact.",
        guideRef: "non-fiction-viewpoint",
      },
      {
        id: "cmp-mcq-p6-q08",
        extract:
          "Task: 'In your own words, summarise the practical solutions the writer proposes to reduce light pollution. (3 marks)' ('Switch Off the Sky')",
        question:
          "Which student bullet point should be CUT because it falls outside the specific focus of this summary task?",
        options: [
          "Aiming streetlights downwards with shields so illumination stays on pathways",
          "Explaining that migrating birds lose their way around illuminated city skyscrapers",
          "Turning off lighting inside empty office blocks once staff leave for the night",
          "Reducing the brightness of huge outdoor advertising displays after midnight",
        ],
        answerIndex: 1,
        hint: "Check the exact target of the question: is it asking for PROBLEMS caused by light pollution or SOLUTIONS?",
        explanation:
          "Disoriented migrating birds are a PROBLEM caused by artificial light, not a proposed solution, so including that point wastes space and earns zero marks on a solutions-only summary. A frequent exam mistake is summarising the whole article indiscriminately instead of filtering strictly for the question's stated focus.",
        guideRef: "summary-evaluation",
      },
      {
        id: "cmp-mcq-p6-q09",
        extract:
          "The palm trees bowed. A door slammed somewhere above. And the first drop landed on Mei's wrist: fat, warm, heavy as a coin.\n\nThen another. Then a thousand. ('Monsoon')",
        question:
          "How do sentence length and focus work together at this turning point in 'Monsoon'?",
        options: [
          "Long, dreamy sentences slow the scene to a standstill while the camera pans smoothly over the whole city",
          "Extended dialogue pauses the action so Uncle Lim can explain Singapore's monsoon seasons in detail",
          "A sudden flashback interrupts the rainfall to describe Mei's peaceful childhood memories indoors",
          "Short sentences accelerate the pace as the focus zooms tightly onto a single raindrop before the downpour erupts",
        ],
        answerIndex: 3,
        hint: "Notice how brisk the sentences become and how close the narrative 'camera' moves before 'Then a thousand.'",
        explanation:
          "Short, punchy sentences speed up the pace while the camera zooms into a close-up of one drop on Mei's wrist, making the sudden explosion into 'a thousand' feel immediate and dramatic. Students often notice short sentences without connecting them to pace or shifts in focus, missing how structure drives reader tension.",
        guideRef: "structure",
      },
      {
        id: "cmp-mcq-p6-q10",
        extract:
          "Every day we have been ready to start for our depot 11 miles away, but outside the door of the tent it remains a scene of whirling drift. (Captain Scott's journal, 29 March 1912)",
        question:
          "The word 'drift' has several meanings in English. Which definition makes sense when swapped back into Scott's sentence?",
        options: [
          "Wind-blown snow swirling and piling violently through the air",
          "The main point or general meaning of a speaker's lengthy argument",
          "A slow, gentle floating movement along a calm summer river",
          "A gradual change in someone's personal opinion over several years",
        ],
        answerIndex: 0,
        hint: "Test each candidate meaning beside the adjective 'whirling' and the phrase 'outside the door of the tent'.",
        explanation:
          "Substituting 'wind-blown snow' fits 'whirling', 'outside the door of the tent', and the continuous gale trapping Scott's party. A common vocabulary trap is grabbing the first familiar dictionary meaning of a multi-meaning word ('floating gently' or 'the gist of an argument') without testing whether it makes sense in context.",
        guideRef: "vocab-in-context",
      },
      {
        id: "cmp-mcq-p6-q11",
        question:
          "You have reached an 8-mark question asking how a writer uses language in lines 18–26. Which reading speed and method fits this job best?",
        options: [
          "Skimming rapidly across the whole passage from title to conclusion to check the overall topic",
          "Close-reading lines 18–26 two or three times slowly while annotating key words and connotations",
          "Scanning solely for proper nouns and dates outside lines 18–26 to gather extra background facts",
          "Reading the final line once at full speed so you can guess the writer's attitude immediately",
        ],
        answerIndex: 1,
        hint: "Remember the three reading speeds: skimming for gist, scanning for a detail, and a third slower speed for analysis.",
        explanation:
          "Language analysis requires switching down to close reading: slowing right down, re-reading the named lines two or three times, and annotating high-value words and patterns. Students who try to answer analysis questions at skimming speed miss subtle connotations and end up writing thin, superficial points.",
        guideRef: "skim-scan-timing",
      },
      {
        id: "cmp-mcq-p6-q12",
        extract:
          "Dear Editor,\nI write to urge the town council to rethink its proposal to pave over the community pond. While commuters rightly value convenient parking, erasing a thriving habitat for twenty extra bays is deeply short-sighted.\nYours faithfully, A. Tan",
        question:
          "Which combination of form, audience and viewpoint is accurately identified in this short non-fiction extract?",
        options: [
          "A private diary entry written for family members with an amused, nostalgic viewpoint",
          "A humorous travel account written for tourists with a neutral, purely factual viewpoint",
          "A formal persuasive letter to a newspaper editor expressing a critical viewpoint against the plan",
          "A dramatic speech delivered to commuters celebrating the benefits of extra car parking",
        ],
        answerIndex: 2,
        hint: "Check the greeting and sign-off, who is being addressed, and the writer's verdict ('deeply short-sighted').",
        explanation:
          "The greeting ('Dear Editor') and formal sign-off ('Yours faithfully') identify a formal letter aimed at the editor and readers, while 'urge' and 'deeply short-sighted' reveal a critical, persuasive viewpoint. Students often misread an acknowledged counter-argument ('While commuters rightly value...') as agreement with the plan instead of a setup for rebuttal.",
        guideRef: "non-fiction-viewpoint",
      },
      {
        id: "cmp-mcq-p6-q13",
        question:
          "In a 10-mark evaluation response ('How far do you agree...?'), what is the purpose of introducing a paragraph with 'However...' or 'On the other hand...'?",
        options: [
          "To contradict your opening verdict completely so the examiner cannot tell what you think",
          "To step away from the passage and share personal anecdotes unrelated to the writer's text",
          "To pad out the word count by repeating the exact same quotations already analysed earlier",
          "To weigh up a credible opposing interpretation fairly before showing why your overall verdict stands",
        ],
        answerIndex: 3,
        hint: "Think about what separates a top-band balanced evaluation from a one-sided rant.",
        explanation:
          "Using 'However...' or 'On the other hand...' demonstrates mature judgement by acknowledging evidence for the opposing side before explaining why your overall verdict is more convincing. Many students fear that mentioning a counter-view weakens their argument, when examiners actually look for balanced weighing-up in the highest band.",
        guideRef: "summary-evaluation",
      },
      {
        id: "cmp-mcq-p6-q14",
        extract:
          "It was a steep bank, and he paused for breath at the top, excusing the act to himself by looking at his watch. It was nine o'clock. There was no sun nor hint of sun, though there was not a cloud in the sky. (Jack London, 'To Build a Fire')",
        question:
          "Which statement about this extract is an EXPLICIT retrieval detail rather than an inference?",
        options: [
          "The man feels embarrassed about admitting physical exhaustion even when nobody is watching",
          "There is not a single cloud in the sky, yet there is no sun at nine o'clock",
          "The man's quiet pride will eventually cause him to ignore serious warnings on the trail",
          "Jack London wants readers to feel uneasy about the eerie darkness of the Yukon morning",
        ],
        answerIndex: 1,
        hint: "Distinguish what is written plainly on the page from what you have to deduce between the lines.",
        explanation:
          "The cloudless, sunless nine-o'clock sky is stated directly on the lines (explicit retrieval), whereas the man's embarrassment, future downfall and the eerie mood are all deduced between the lines (inference). Students often blur the two skills, writing speculative guesses on retrieval questions or copying plain facts without deduction on inference questions.",
        guideRef: "retrieval-inference",
      },
      {
        id: "cmp-mcq-p6-q15",
        extract:
          "Had we lived, I should have had a tale to tell of the hardihood, endurance, and courage of my companions which would have stirred the heart of every Englishman. (Captain Scott, 'Message to the Public')",
        question:
          "Using the surrounding list ('endurance, and courage') and the root word 'hardy', what does 'hardihood' mean in this context?",
        options: [
          "Physical toughness and resilience in facing severe hardship",
          "Reckless cruelty shown towards weaker companions on a journey",
          "Stubborn refusal to follow written instructions or polar maps",
          "Quiet sadness felt after returning home from an expedition",
        ],
        answerIndex: 0,
        hint: "Look at the positive companion virtues grouped alongside 'hardihood' in Scott's triplet.",
        explanation:
          "Paired with 'endurance' and 'courage' and built from 'hardy', 'hardihood' clearly means toughness and resilience under harsh conditions. A frequent trap with unfamiliar words ending in '-hood' or containing 'hard' is guessing a negative trait like 'harshness' or 'cruelty' without checking the admiring tone of the surrounding list.",
        guideRef: "vocab-in-context",
      },
      {
        id: "cmp-mcq-p6-q16",
        question:
          "Which student plan shows the strongest way to organise a 6-mark structure answer about an unseen fiction extract?",
        options: [
          "Retell every single plot event from start to finish without mentioning focus, pace or endings",
          "Pick three dramatic adjectives at random from different paragraphs and discuss their connotations",
          "Track the text in order — opening, middle shift in focus, climax and ending — explaining why each choice grips the reader",
          "Write one paragraph observing that the writer divides the passage into paragraphs with full stops",
        ],
        answerIndex: 2,
        hint: "Recall how the guide advises moving through a passage ('At the start... then... by the end...') and what structure actually means.",
        explanation:
          "Tracking the extract chronologically from opening to middle shifts to ending — and explaining WHY each structural move engages the reader — earns top marks. Students regularly drop marks by retelling the plot, writing vague remarks that 'the text has paragraphs', or jumping randomly across word-level adjectives.",
        guideRef: "structure",
      },
      {
        id: "cmp-mcq-p6-q17",
        extract:
          "...every advertising screen shouting at an empty street at 3 a.m. is wasting electricity — and stealing something precious. ('Switch Off the Sky')",
        question:
          "How do the verbs 'shouting' and 'stealing' work together to strengthen the writer's persuasive argument here?",
        options: [
          "They provide neutral scientific measurements of electrical wattage and brightness at 3 a.m.",
          "They personify the screens as noisy, criminal intruders robbing citizens of the night sky",
          "They create a peaceful, soothing atmosphere that celebrates the city's vibrant nightlife",
          "They signal that the passage is an imaginative fairy tale rather than real-world non-fiction",
        ],
        answerIndex: 1,
        hint: "Notice what kind of human behaviour 'shouting' and 'stealing' attribute to lifeless neon screens.",
        explanation:
          "Both verbs personify advertising screens as obnoxious, thieving figures aggressively robbing residents of darkness and stars, making waste feel morally wrong rather than merely inconvenient. A common misconception is assuming non-fiction only presents dry facts, causing students to overlook powerful figurative verbs in persuasive articles.",
        guideRef: "language-analysis",
      },
      {
        id: "cmp-mcq-p6-q18",
        question:
          "Why does the comprehension guide advise underlining line references such as 'lines 12–20' and reading the questions BEFORE your second, closer read?",
        options: [
          "Because examiners award extra marks when you include surprise evidence taken from outside those lines",
          "Because highlighting the line numbers lets you skip skimming the whole passage for gist altogether",
          "Because marking the lines removes any need to check multi-part questions during the final minutes",
          "Because targeting those exact lines focuses your close reading and avoids losing marks on uncredited evidence",
        ],
        answerIndex: 3,
        hint: "Think about what happens to an otherwise accurate answer if its quotation comes from line 25 instead of lines 12–20.",
        explanation:
          "Examiners award zero marks for points taken from outside a specified line range, so underlining line references and reading the questions before your second read keeps your annotations tightly on target. Answering from the wrong paragraph or line range is one of the most preventable ways to throw away easy marks.",
        guideRef: "skim-scan-timing",
      },
      {
        id: "cmp-mcq-p6-q19",
        extract:
          "Question: 'Explain what \"intangible\" means as used in line 6. (1 mark)'\nStudent answer: 'Jack London starts the passage with setting and then shifts the focus to the man's watch to build suspense.'",
        question:
          "What exam error has this student made before writing their response?",
        options: [
          "They gave a concise synonym without explaining how the passage is structured",
          "They forgot to include a balanced counter-view weighing up both sides of a debate",
          "They misread the question type, writing a structure comment for a vocabulary-in-context prompt",
          "They copied out a long quotation instead of paraphrasing the whole passage in their own words",
        ],
        answerIndex: 2,
        hint: "Match what the prompt actually asks ('Explain what... means') against what the student wrote about.",
        explanation:
          "The prompt asks for vocabulary in context ('Explain what \"intangible\" means'), yet the student wrote about openings and shifts in focus — a structure answer that scores zero here. Identifying the exact question type from the command word before writing prevents answering a different question from the one on the paper.",
        guideRef: "question-types",
      },
      {
        id: "cmp-mcq-p6-q20",
        extract:
          "Nobody ever stopped him in the street... No beggars implored him... Even the blind men's dogs appeared to know him; and when they saw him coming on, would tug their owners into doorways. (Charles Dickens, A Christmas Carol)",
        question:
          "A reader claims: 'This paragraph proves that Scrooge feels deeply lonely and sad.' Which evaluative judgement handles the evidence most skilfully?",
        options: [
          "Partly convincing: the evidence proves Scrooge is totally isolated from everyone, yet gives no clue that he feels sad or desires company",
          "Completely convincing: Dickens states explicitly in the opening sentence that Scrooge weeps whenever neighbours walk past",
          "Completely wrong: the dogs wagging their tails prove that animals and strangers actually enjoy greeting Scrooge",
          "Partly convincing: because Dickens uses first-person narration, Scrooge openly confesses his sorrow to the reader",
        ],
        answerIndex: 0,
        hint: "Ask yourself the difference between being 'alone' (a visible fact) and feeling 'lonely' (an inner emotion).",
        explanation:
          "Skilful evaluation tests every claim strictly against the evidence: Dickens clearly proves Scrooge is completely shunned and alone, yet never hints that Scrooge regrets this isolation or feels lonely. Students often fall into the trap of accepting an appealing claim ('completely convincing') without checking whether the text actually supports the emotional half of the statement.",
        guideRef: "summary-evaluation",
      },
    ],
  },
];
