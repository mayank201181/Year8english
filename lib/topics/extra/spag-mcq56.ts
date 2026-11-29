import type { MCQ, Paper } from "../../types";

export const spagExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "spg-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "spg-mcq-p5-q01",
        extract: "The museum curator lifted the remarkably delicate vase from its display case.",
        question: "In this extract, what word class is 'remarkably', and which word does it modify?",
        options: [
          "An adjective modifying the noun 'vase'",
          "An adverb modifying the verb 'lifted'",
          "An adverb modifying the adjective 'delicate'",
          "A determiner specifying how many vases were lifted",
        ],
        answerIndex: 2,
        hint: "Ask what 'remarkably' tells us more about: how the curator lifted, or how delicate the vase was?",
        explanation:
          "'Remarkably' tells us how delicate the vase is, so it is an adverb modifying the adjective 'delicate'. A common student misconception is assuming adverbs only modify verbs, which tempts readers into linking 'remarkably' to 'lifted' or mislabelling it as an adjective simply because it sits before a noun.",
        guideRef: "word-classes",
      },
      {
        id: "spg-mcq-p5-q02",
        extract:
          "Version 1: 'Until the footsteps faded completely down the corridor, Maya held her breath behind the curtain.'\nVersion 2: 'Maya held her breath behind the curtain until the footsteps faded completely down the corridor.'",
        question: "How does placing the subordinate clause at the start in Version 1 alter the effect for the reader?",
        options: [
          "It delays the main action ('Maya held her breath') to build suspense before revealing what she does",
          "It turns the sentence from a compound sentence into a complex sentence",
          "It upgrades 'Until the footsteps faded completely down the corridor' into a main clause",
          "It speeds up the rhythm by removing the need for any internal punctuation",
        ],
        answerIndex: 0,
        hint: "Compare which piece of information the reader meets first in each version.",
        explanation:
          "Fronting a subordinate clause holds back the main clause ('Maya held her breath'), making the reader wait and heightening suspense; it also requires a comma straight after the opening clause. Students often mistakenly think moving a clause to the front turns it into a main clause or changes the sentence type, when both versions are complex.",
        guideRef: "phrases-clauses",
      },
      {
        id: "spg-mcq-p5-q03",
        extract: "Check the clasp on your helmet before crossing the suspension bridge.",
        question: "Which sentence function does this line perform, and what grammatical clue shows it?",
        options: [
          "A statement, because it ends with a full stop rather than an exclamation mark",
          "A minor sentence, because no written subject appears before the verb",
          "An exclamation, because it warns of danger on a high bridge",
          "A command (imperative), because it opens with the base verb 'Check' to instruct the reader",
        ],
        answerIndex: 3,
        hint: "Think about the four sentence functions: statements, questions, commands and exclamations.",
        explanation:
          "Opening directly with the base verb 'Check' instructs the reader to act, making it a command (imperative) with an understood subject ('you'). Two frequent traps are assuming every sentence ending in a full stop must be a statement, or mistaking an imperative for a verbless minor sentence because 'you' is not written out.",
        guideRef: "sentence-types",
      },
      {
        id: "spg-mcq-p5-q04",
        extract: "The well-known explorer — exhausted after six weeks at sea — finally reached harbour.",
        question: "How do the roles of the hyphen in 'well-known' and the pair of dashes around 'exhausted after six weeks at sea' differ?",
        options: [
          "The hyphen and the dashes share the exact same job, marking informal parenthesis",
          "The hyphen joins words into a compound adjective; the dashes mark dramatic parenthesis",
          "The hyphen separates two main clauses, while the dashes introduce a formal explanation",
          "The hyphen marks missing letters in a contraction, while the dashes show spoken dialogue",
        ],
        answerIndex: 1,
        hint: "Compare the length and job of each mark: one glues words together, while the other fences off extra information.",
        explanation:
          "A hyphen (-) is shorter and joins words together ('well-known'), whereas a pair of dashes (—) separates parts of a sentence to fence off dramatic, removable parenthesis. A common mistake is treating hyphens and dashes as interchangeable marks with the same grammatical function.",
        guideRef: "semicolons-colons-dashes",
      },
      {
        id: "spg-mcq-p5-q05",
        question: "Which sentence punctuates the linking adverb 'therefore' accurately between two main clauses?",
        options: [
          "The bridge was closed for repairs; therefore, commuters had to take the ferry.",
          "The bridge was closed for repairs, therefore, commuters had to take the ferry.",
          "The bridge was closed for repairs, therefore commuters had to take the ferry.",
          "The bridge was closed for repairs therefore, commuters had to take the ferry.",
        ],
        answerIndex: 0,
        hint: "Like 'however' and 'moreover', 'therefore' is an adverb rather than a conjunction.",
        explanation:
          "Because 'therefore' is an adverb and not a conjunction, it cannot join two main clauses with a comma; a semicolon (or full stop) must precede it, followed by a comma. Writing ', therefore,' or ', therefore' between two main clauses is a classic comma splice, tempting students who confuse 'therefore' with the coordinating conjunction 'so'.",
        guideRef: "commas",
      },
      {
        id: "spg-mcq-p5-q06",
        question: "Which sentence uses 'who's' and 'whose' accurately?",
        options: [
          "Whose going to tell the coach who's whistle was left on the pitch?",
          "Who's going to tell the coach who's whistle was left on the pitch?",
          "Who's going to tell the coach whose whistle was left on the pitch?",
          "Whose going to tell the coach whose whistle was left on the pitch?",
        ],
        answerIndex: 2,
        hint: "Try expanding each gap to 'who is' or 'who has'. Where it fails, drop the apostrophe.",
        explanation:
          "'Who's' contracts 'who is' ('Who is going to tell...'), while 'whose' shows belonging ('whose whistle') and takes no apostrophe. Students frequently write 'who's whistle' because they associate apostrophes with possession, forgetting that possessive pronouns such as 'whose', 'its' and 'theirs' never take an apostrophe.",
        guideRef: "apostrophes-speech",
      },
      {
        id: "spg-mcq-p5-q07",
        extract:
          "Paragraph 1 explains how winter ferry cancellations cut island residents off from schools and clinics.\nParagraph 2 opens: '___, the town council has proposed funding a backup hovercraft service.'",
        question: "Which discourse marker best opens Paragraph 2 to signal a cause-and-effect link with Paragraph 1?",
        options: [
          "Conversely",
          "Consequently",
          "Furthermore",
          "Firstly",
        ],
        answerIndex: 1,
        hint: "Paragraph 2 presents a direct result of the problem described in Paragraph 1.",
        explanation:
          "'Consequently' signals cause and effect, linking the council's proposal directly to the isolation caused by cancellations. A frequent student slip is picking 'Furthermore' (which adds another similar point) or 'Conversely' (which introduces an opposite view) without checking the exact logical relationship between the paragraphs.",
        guideRef: "paragraphing-tiptop",
      },
      {
        id: "spg-mcq-p5-q08",
        extract: "The old lighthouse is being restored by local volunteers this spring.",
        question: "Which description of the tense and voice in this extract is accurate?",
        options: [
          "Past tense and passive voice, because passive verbs always describe completed past events",
          "Present tense and active voice, because local volunteers are carrying out the restoration",
          "Past tense and active voice, because the participle 'restored' ends in the letters -ed",
          "Present tense and passive voice, because the subject receives the action ('is being restored')",
        ],
        answerIndex: 3,
        hint: "Check who the grammatical subject is and what tense the auxiliary verb 'is being' uses.",
        explanation:
          "The passive is formed from a form of 'be' ('is being', present tense) plus the past participle ('restored'), with the receiver ('The old lighthouse') as the subject. A widespread misconception is thinking the passive voice is the same as the past tense, or assuming that mentioning 'by local volunteers' turns a sentence back into the active voice.",
        guideRef: "tense-agreement-voice",
      },
      {
        id: "spg-mcq-p5-q09",
        question: "The words 'erupt', 'disrupt' and 'bankrupt' all contain the Latin root 'rupt'. What core meaning links them?",
        options: [
          "To speak or declare aloud",
          "To look or inspect carefully",
          "To break or burst",
          "To carry across a distance",
        ],
        answerIndex: 2,
        hint: "Think about what happens to a volcano when it erupts or a meeting when someone disrupts it.",
        explanation:
          "The Latin root 'rupt' means 'break' or 'burst': a volcano breaks open when it erupts, an interruption breaks into a conversation, and someone who is bankrupt has broken finances. Students sometimes mix up Latin roots, confusing 'rupt' with 'dict' (say), 'spect' (look) or 'port' (carry).",
        guideRef: "vocabulary-register",
      },
      {
        id: "spg-mcq-p5-q10",
        extract:
          "Although the ferry might be delayed by fog, all passengers must remain inside the terminal until staff have inspected the gangway.",
        question: "Which word in this extract is a modal verb expressing strong obligation?",
        options: [
          "must",
          "might",
          "have",
          "remain",
        ],
        answerIndex: 0,
        hint: "Distinguish between a modal verb showing possibility, a modal verb showing duty, and an ordinary auxiliary verb.",
        explanation:
          "'Must' is a modal verb expressing strict obligation—passengers have no choice. Tempting distractors include 'might' (also a modal verb, but expressing possibility rather than obligation), 'have' (a helping auxiliary verb, not a modal) and 'remain' (the main verb that 'must' supports).",
        guideRef: "word-classes",
      },
      {
        id: "spg-mcq-p5-q11",
        question: "Which of these brief sentences is a complex sentence?",
        options: [
          "Stop right there by the gate!",
          "Rain poured, yet we played on.",
          "Midnight on the empty pier.",
          "Before dawn breaks, we leave.",
        ],
        answerIndex: 3,
        hint: "Count the clauses and check whether one begins with a subordinating conjunction rather than a FANBOYS word.",
        explanation:
          "'Before dawn breaks, we leave.' combines a subordinate clause ('Before dawn breaks') with a main clause ('we leave'), making it complex despite having only five words. A classic misconception is thinking complex sentences have to be long, or confusing the compound sentence 'Rain poured, yet we played on.' with a complex one because it contains two clauses.",
        guideRef: "sentence-types",
      },
      {
        id: "spg-mcq-p5-q12",
        extract: "During the sudden downpour, the rusty iron gate slammed shut while the lantern swung wildly.",
        question: "Which group of words from this sentence is a prepositional phrase?",
        options: [
          "the rusty iron gate",
          "During the sudden downpour",
          "while the lantern swung wildly",
          "the rusty iron gate slammed shut",
        ],
        answerIndex: 1,
        hint: "Look for a unit starting with a preposition and containing NO subject doing a verb.",
        explanation:
          "'During the sudden downpour' opens with the preposition 'During' and has no verb, so it is a prepositional phrase. Students frequently confuse it with 'while the lantern swung wildly', which also gives time information but contains a subject ('the lantern') and verb ('swung'), making that part a subordinate clause.",
        guideRef: "phrases-clauses",
      },
      {
        id: "spg-mcq-p5-q13",
        question: "Which sentence avoids wrongly putting apostrophes on plurals and possessive pronouns?",
        options: [
          "In the 1990s, our family collected vinyl records, and those old sleeves are still ours.",
          "In the 1990's, our family collected vinyl records, and those old sleeves are still ours.",
          "In the 1990s, our family collected vinyl record's, and those old sleeves are still our's.",
          "In the 1990s, our family collected vinyl records, and those old sleeves are still our's.",
        ],
        answerIndex: 0,
        hint: "Apostrophes mark omission or noun possession—never ordinary plurals, decades or words like 'ours'.",
        explanation:
          "Decades ('1990s'), plural nouns ('records') and possessive pronouns ('ours', 'theirs', 'hers') never take an apostrophe. A widespread error is inserting an apostrophe before an 's' in years ('1990's') or in 'our's' because 'ours' indicates belonging.",
        guideRef: "apostrophes-speech",
      },
      {
        id: "spg-mcq-p5-q14",
        question: "Which sentence uses Standard English pronoun case accurately?",
        options: [
          "The stage manager divided the spare scripts between Leo and I before rehearsal.",
          "Me and Leo divided the spare scripts before rehearsal.",
          "The stage manager gave the spare scripts to Leo and I before rehearsal.",
          "The stage manager divided the spare scripts between Leo and me before rehearsal.",
        ],
        answerIndex: 3,
        hint: "After a preposition such as 'between' or 'to', test the sentence without 'Leo and'.",
        explanation:
          "'Between' is a preposition, so the pronoun following it takes the object form 'me' ('between Leo and me'). Many students hypercorrect to 'between Leo and I' or 'to Leo and I' because 'I' sounds posher, even though you would never say 'to I'; meanwhile, 'Me and Leo' wrongly uses the object pronoun as the subject.",
        guideRef: "tense-agreement-voice",
      },
      {
        id: "spg-mcq-p5-q15",
        extract: "The exhausted climbers carrying heavy rucksacks up the icy ridge, finally spotted the shelter.",
        question: "Why is the comma placed after 'ridge' an error in this sentence?",
        options: [
          "It creates a comma splice between two complete main clauses in the sentence",
          "It splits a long subject from its verb purely for an unnecessary breath pause",
          "It should be replaced by a semicolon to balance the opening noun phrase",
          "It fails to introduce a proper list of items carried up the icy ridge",
        ],
        answerIndex: 1,
        hint: "Find the single subject and the single main verb ('spotted')—are there two clauses here?",
        explanation:
          "Commas follow grammatical boundaries, not breathing pauses; here a lone comma divides the subject ('The exhausted climbers carrying heavy rucksacks up the icy ridge') from its verb ('spotted'). Students often insert a breath-pause comma after a long subject, or misdiagnose any stray comma as a comma splice even when there is only one clause.",
        guideRef: "commas",
      },
      {
        id: "spg-mcq-p5-q16",
        question: "Which sentence uses a colon accurately to introduce a list?",
        options: [
          "The survival kit includes: a whistle, a foil blanket and water tablets.",
          "In the survival kit you will find: a whistle, a foil blanket and water tablets.",
          "The survival kit contains three vital items: a whistle, a foil blanket and water tablets.",
          "Because the trek is remote: pack a whistle, a foil blanket and water tablets.",
        ],
        answerIndex: 2,
        hint: "Check whether the words BEFORE the colon can stand alone as a complete main clause.",
        explanation:
          "'The survival kit contains three vital items' is a complete main clause that sets up the list after the colon. The most common student trap is putting a colon immediately after a verb ('includes:', 'you will find:') or after a subordinate clause ('Because the trek is remote:'), none of which can stand alone before a colon.",
        guideRef: "semicolons-colons-dashes",
      },
      {
        id: "spg-mcq-p5-q17",
        extract:
          "Paragraph 1: Inside the noisy school canteen, Priya spread her revision cards across the sticky bench and tried to memorise the dates.\nParagraph 2: Across the road in the quiet public library, Dev was already sketching his essay plan.",
        question: "Using TiPToP, which two changes justify starting Paragraph 2 here?",
        options: [
          "A change of Place (canteen to library) and a change of Person (Priya to Dev)",
          "A change of Time (morning to evening) and a change of Topic (history to art)",
          "A change of Person speaking in dialogue and a change of Time",
          "No TiPToP trigger applies, so both sentences belong in a single paragraph",
        ],
        answerIndex: 0,
        hint: "Check whether time jumps forward, or whether the scene shifts location and character.",
        explanation:
          "Paragraph 2 moves to a new Place ('Across the road in the quiet public library') and focuses on a new Person ('Dev'). A common misreading is assuming 'already' signals a jump in Time, when it actually shows that both events are happening at the same moment in different places.",
        guideRef: "paragraphing-tiptop",
      },
      {
        id: "spg-mcq-p5-q18",
        question: "Which version punctuates this single interrupted spoken sentence accurately?",
        options: [
          "“When the fog lifts.” whispered Tariq, “we will cross the cove.”",
          "“When the fog lifts,” whispered Tariq. “We will cross the cove.”",
          "“When the fog lifts,” whispered Tariq, “we will cross the cove.”",
          "“When the fog lifts,” Whispered Tariq, “We will cross the cove.”",
        ],
        answerIndex: 2,
        hint: "Read the spoken words together: 'When the fog lifts, we will cross the cove.' Is that one sentence or two?",
        explanation:
          "Because Tariq speaks one continuous complex sentence, a comma goes inside the first closing speech marks, 'whispered' stays lower case, a comma follows 'Tariq', and 'we' resumes in lower case. Students often mistakenly put a full stop after 'Tariq' and capitalise 'We', which leaves 'When the fog lifts' stranded as a fragment.",
        guideRef: "apostrophes-speech",
      },
      {
        id: "spg-mcq-p5-q19",
        extract: "The stage curtains parted slowly; the orchestra struck its opening chord.",
        question: "What sentence type is this extract, and why?",
        options: [
          "A complex sentence, because a semicolon subordinates the second clause to the first",
          "A compound sentence, because two main clauses of equal weight are joined by a semicolon",
          "A simple sentence, because no coordinating conjunction from FANBOYS appears",
          "A fused sentence, because there is no linking word between the two halves",
        ],
        answerIndex: 1,
        hint: "Can both halves stand alone as equal sentences, and what punctuation mark links them?",
        explanation:
          "A compound sentence joins two main clauses of equal weight either with a FANBOYS coordinating conjunction or with a semicolon. Students frequently assume a compound sentence must contain 'and' or 'but', or mistakenly label any sentence with a semicolon 'complex' because the punctuation looks sophisticated.",
        guideRef: "sentence-types",
      },
      {
        id: "spg-mcq-p5-q20",
        question:
          "Choose the correct pair of words to complete this sentence: 'Everyone in the choir agreed to ___ the revised timetable ___ two pupils who had swimming trials.'",
        options: [
          "except / accept",
          "accept / accept",
          "except / except",
          "accept / except",
        ],
        answerIndex: 3,
        hint: "One word is a verb meaning 'to receive or agree to'; the other means 'apart from'.",
        explanation:
          "'Accept' is the verb meaning to agree to or receive ('agreed to accept'), whereas 'except' means 'apart from' ('except two pupils'). Because the two words sound almost identical in speech, swapping 'accept' and 'except' is a persistent proofreading trap.",
        guideRef: "vocabulary-register",
      },
    ],
  },
  {
    id: "spg-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "spg-mcq-p6-q01",
        question: "Word class depends on a word's job in its sentence. In which sentence does 'running' function as an adjective?",
        options: [
          "The goalkeeper was running towards the far goalpost.",
          "Clear running water poured from the mossy stone spout.",
          "Morning running helped Priya build stamina for cross-country.",
          "Running down the steps, Leo nearly dropped his folder.",
        ],
        answerIndex: 1,
        hint: "Look for the sentence where 'running' describes a noun directly.",
        explanation:
          "In 'Clear running water', 'running' describes the noun 'water' (telling us what kind of water it is), so it acts as an adjective. Many students fall into the trap of labelling every '-ing' word a verb automatically, overlooking how 'running' can work as a verb ('was running'), a noun ('Morning running') or an adjective depending on context.",
        guideRef: "word-classes",
      },
      {
        id: "spg-mcq-p6-q02",
        extract:
          "Somewhere below, a dog began to bark, and the lift, which had been humming all evening, groaned to a halt between floors. Darkness.",
        question: "In this extract from 'Power Cut', why is placing the minor sentence 'Darkness.' straight after the long sentence so effective?",
        options: [
          "It introduces a dramatic action verb that speeds up movement inside the dark flat",
          "It balances the extract because the opening sentence is also a brief simple sentence",
          "It demonstrates that minor sentences belong in every line of a suspenseful narrative",
          "The drop from a long sentence to a verbless word creates a jolt mirroring the blackout",
        ],
        answerIndex: 3,
        hint: "Notice the sharp contrast in length and the absence of any verb in 'Darkness.'",
        explanation:
          "Following a long, detailed sentence (which layers a compound clause with an embedded relative clause) with the one-word verbless minor sentence 'Darkness.' stops the reader dead, imitating the sudden blackout and freezing the scene. Students sometimes claim minor sentences create fast action, forgetting that having no verb actually creates stillness and atmosphere.",
        guideRef: "sentence-types",
      },
      {
        id: "spg-mcq-p6-q03",
        extract:
          "As Lena stepped onto the creaking wooden jetty, she suddenly remembered the storm that had shattered the boathouse three winters earlier.",
        question: "Why is shifting from 'remembered' to 'had shattered' effective rather than a tense-consistency error?",
        options: [
          "It uses the past perfect deliberately to mark a flashback to an earlier event",
          "It moves the clause into the passive voice to make the storm seem mysterious",
          "It shifts the story into the present tense so the memory feels more immediate",
          "It is an accidental tense drift that should be corrected to the verb 'shatters'",
        ],
        answerIndex: 0,
        hint: "Did the storm shatter the boathouse at the same moment Lena stepped onto the jetty, or years before?",
        explanation:
          "While writers should avoid careless drifting between past and present tense, shifting into the past perfect ('had shattered') for a reason—such as a flashback to an earlier event—keeps the timeline clear. A common student mistake is assuming every tense change in a story is automatically wrong and flattening flashbacks or drifting into present tense instead.",
        guideRef: "tense-agreement-voice",
      },
      {
        id: "spg-mcq-p6-q04",
        extract: "The violinist whose bow snapped mid-concert finished the piece without flinching.",
        question: "What grammatical unit is 'whose bow snapped mid-concert', and what job does it do?",
        options: [
          "A prepositional phrase explaining where the concert took place",
          "The main clause of the sentence, because it contains the dramatic verb 'snapped'",
          "A relative clause that describes the noun 'violinist' by identifying which one",
          "A non-finite clause, because it has no subject or tense of its own",
        ],
        answerIndex: 2,
        hint: "Look at the opening word 'whose' and check which noun the clause gives more information about.",
        explanation:
          "'Whose bow snapped mid-concert' begins with the relative pronoun 'whose' and identifies which violinist is meant, making it a defining relative clause. Students often miss relative clauses that start with 'whose' instead of 'who' or 'which', or wrongly pick 'bow snapped' as the main clause because the action sounds dramatic.",
        guideRef: "phrases-clauses",
      },
      {
        id: "spg-mcq-p6-q05",
        question: "Which sentence uses commas accurately to mark removable extra information (parenthesis)?",
        options: [
          "My aunt, a marine biologist in Kuching studies coral reefs.",
          "My aunt a marine biologist in Kuching, studies coral reefs.",
          "My aunt, a marine biologist, in Kuching studies coral reefs.",
          "My aunt, a marine biologist in Kuching, studies coral reefs.",
        ],
        answerIndex: 3,
        hint: "Check that removing everything between the pair of commas leaves a smooth, complete main clause.",
        explanation:
          "Parenthesis requires a matched pair of commas at both ends of the removable phrase ('a marine biologist in Kuching'), leaving 'My aunt studies coral reefs.' A very common slip is putting only one comma (either opening or closing the parenthesis without completing the pair), which awkwardly cuts the subject off from its verb.",
        guideRef: "commas",
      },
      {
        id: "spg-mcq-p6-q06",
        extract:
          "Sentence 1: 'The harbour ferry (built in 1968) still crosses the strait four times a day.'\nSentence 2: 'The harbour ferry — built in 1968 — still crosses the strait four times a day.'",
        question: "How does choosing brackets in Sentence 1 change the tone compared with the pair of dashes in Sentence 2?",
        options: [
          "Brackets make 'built in 1968' essential so the sentence collapses if it is removed",
          "Brackets present the date as a quieter, understated aside, whereas dashes draw sharper, more dramatic attention to it",
          "Brackets create an informal interruption, whereas dashes are reserved strictly for quiet footnotes",
          "Brackets mark parenthesis, whereas dashes turn Sentence 2 into a compound sentence",
        ],
        answerIndex: 1,
        hint: "Think about how brackets 'whisper' extra detail while dashes interrupt more loudly.",
        explanation:
          "Both brackets and pairs of dashes enclose removable parenthesis, but brackets feel quieter—like a whispered factual aside—whereas dashes feel more dramatic and emphatic. Students frequently assume both marks produce the exact same tone, or mistakenly think dashes join two main clauses here even though 'built in 1968' is not a main clause.",
        guideRef: "semicolons-colons-dashes",
      },
      {
        id: "spg-mcq-p6-q07",
        question: "Which sentence punctuates dialogue accurately when the reporting clause comes BEFORE the spoken words?",
        options: [
          "The lifeguard shouted, “Stay inside the yellow flags!”",
          "The lifeguard shouted “Stay inside the yellow flags”!",
          "The lifeguard shouted, “stay inside the yellow flags!”",
          "The lifeguard shouted. “Stay inside the yellow flags!”",
        ],
        answerIndex: 0,
        hint: "Check three rules: comma after the reporting clause, capital letter to open speech, and punctuation inside the closing speech marks.",
        explanation:
          "When the reporting clause comes first, place a comma before the opening speech marks, begin the speech with a capital letter, and keep the exclamation mark inside the closing speech marks. Common student mistakes include placing the exclamation mark outside the closing quote or wrongly ending the reporting clause with a full stop.",
        guideRef: "apostrophes-speech",
      },
      {
        id: "spg-mcq-p6-q08",
        extract:
          "For forty minutes we combed the wet undergrowth beside the canal, peering beneath tangled roots, calling the terrier's name until our throats ached and listening to every rustle in the reeds.\n\nThen the collar bell chimed right behind us.",
        question: "Why does isolating 'Then the collar bell chimed right behind us.' as a one-sentence paragraph increase its impact?",
        options: [
          "It follows the rule that every exciting sentence in fiction deserves its own paragraph",
          "It replaces the need for a topic sentence by summarising the entire canal search",
          "The surrounding white space forces a pause, sharpening the contrast with the long search",
          "It signals an extended flashback to an earlier scene before the terrier went missing",
        ],
        answerIndex: 2,
        hint: "Consider how the page looks around a lone sentence and how that affects reading pace.",
        explanation:
          "Used rarely and deliberately after longer paragraphs, a one-sentence paragraph creates white space that makes the reader pause, sharpening the contrast so the sudden turn lands with maximum impact. A common pitfall is overusing one-line paragraphs throughout a story, which destroys the contrast and makes the writing feel choppy.",
        guideRef: "paragraphing-tiptop",
      },
      {
        id: "spg-mcq-p6-q09",
        question: "Adding the suffix '-ify' to 'simple' produces 'simplify', and adding '-ise' to 'modern' produces 'modernise'. What word class do these suffixes form?",
        options: [
          "Verbs, naming the action or process of making something simple or modern",
          "Adjectives, because they continue to describe nouns like 'simple' and 'modern'",
          "Abstract nouns, because they name concepts that cannot be touched",
          "Adverbs, because they explain the manner in which an action happens",
        ],
        answerIndex: 0,
        hint: "Try placing 'to' in front of each new word ('to simplify', 'to modernise').",
        explanation:
          "Suffixes frequently change a word's class, and '-ify' and '-ise' turn adjectives or nouns into verbs ('to simplify', 'to modernise'). Students often make the mistake of assuming a derived word stays in the same word class as its root ('simple' and 'modern' are adjectives), rather than checking what job the suffixed word performs.",
        guideRef: "vocabulary-register",
      },
      {
        id: "spg-mcq-p6-q10",
        question: "Which sentence uses 'quite', 'quiet', 'then' and 'than' accurately?",
        options: [
          "The hall was quiet still at first; then the applause grew louder than thunder.",
          "The hall was quite still at first; than the applause grew louder than thunder.",
          "The hall was quite still at first; then the applause grew louder then thunder.",
          "The hall was quite still at first; then the applause grew louder than thunder.",
        ],
        answerIndex: 3,
        hint: "'Then' shows time, 'than' makes a comparison, and 'quite' modifies an adjective such as 'still'.",
        explanation:
          "'Quite' modifies 'still' (fairly/completely), 'then' marks sequence in time after the semicolon, and 'than' makes the comparison ('louder than thunder'). Students frequently slip up by writing 'quiet' instead of 'quite' (especially in a sentence about sound) or using 'then' instead of 'than' in comparisons.",
        guideRef: "vocabulary-register",
      },
      {
        id: "spg-mcq-p6-q11",
        question: "Which sentence follows Standard English subject–verb agreement accurately?",
        options: [
          "Either the strikers or the goalkeeper are attending the press briefing.",
          "Either the strikers or the goalkeeper is attending the press briefing.",
          "Nobody in the three Year 8 classes were able to solve the final riddle.",
          "The bouquet of tropical orchids smell wonderful in the hallway.",
        ],
        answerIndex: 1,
        hint: "With 'either...or', match the verb to the nearer subject; remember that 'nobody' and 'bouquet' are singular.",
        explanation:
          "With 'either...or', the verb agrees with the nearer subject ('the goalkeeper', singular), so 'is' is right. Common traps are letting the earlier plural noun ('strikers') control the verb, or letting nearby plural nouns ('classes', 'orchids') pull singular subjects ('Nobody', 'bouquet') into plural verbs.",
        guideRef: "tense-agreement-voice",
      },
      {
        id: "spg-mcq-p6-q12",
        extract: "Every swimmer collected a towel from the bench, though that blue one by the door is yours.",
        question: "Which word from this extract is a determiner?",
        options: [
          "yours",
          "from",
          "Every",
          "though",
        ],
        answerIndex: 2,
        hint: "A determiner sits in front of a noun to say which one or how many—it does not stand alone.",
        explanation:
          "'Every' comes directly before the noun 'swimmer' to specify how many, so it is a determiner. A tempting distractor is 'yours', which indicates possession but stands alone in place of a noun phrase, making it a pronoun rather than a determiner (whereas 'your' before a noun would be a determiner); 'from' is a preposition and 'though' is a conjunction.",
        guideRef: "word-classes",
      },
      {
        id: "spg-mcq-p6-q13",
        extract:
          "Notice A: 'Cyclists who ride without lights will be fined.'\nNotice B: 'Cyclists, who ride without lights, will be fined.'",
        question: "Suppose you are a cyclist who ALWAYS uses bright front and rear lights. Why would Notice B alarm you much more than Notice A?",
        options: [
          "Notice A uses a defining clause, so it threatens to fine every cyclist regardless of lights",
          "Notice B uses commas purely for a polite breathing pause, leaving the rule completely unclear",
          "Notice B narrows the penalty down to a much smaller group of cyclists than Notice A does",
          "Notice B's commas make the clause non-defining, implying all cyclists ride unlit and face fines",
        ],
        answerIndex: 3,
        hint: "Test removing the clause inside commas in Notice B: who is left as the subject of 'will be fined'?",
        explanation:
          "In Notice B, the commas turn 'who ride without lights' into removable, non-defining extra information about cyclists in general, so the core message is 'Cyclists will be fined'—meaning all cyclists. Students often mistakenly think commas narrow a group down or make no difference to meaning, when removing the commas (Notice A) is what restricts the fine only to unlit cyclists.",
        guideRef: "commas",
      },
      {
        id: "spg-mcq-p6-q14",
        extract: "We searched the harbour, the pier and every boathouse along the coast. But the skiff had vanished.",
        question: "A classmate insists 'But the skiff had vanished.' is ungrammatical because a sentence may never start with 'But'. What is the best advice?",
        options: [
          "Starting with 'But' is grammatical and works well when used sparingly for sharp emphasis",
          "Your classmate is right: 'But' is strictly forbidden at the start of any English sentence",
          "Placing 'But' at the front turns 'the skiff had vanished' into an incomplete fragment",
          "You should open nearly every sentence in a story with 'And' or 'But' for brisk pacing",
        ],
        answerIndex: 0,
        hint: "Check whether 'But' is a coordinating or subordinating conjunction, and recall the rule about deliberate emphasis.",
        explanation:
          "Opening a sentence with 'And' or 'But' is completely grammatical and has been used by great writers for centuries to create punchy emphasis after a full stop, provided it is done sparingly and on purpose. A persistent school myth teaches that starting with 'And' or 'But' is always an error, confusing coordinating conjunctions with subordinating conjunctions that leave a fragment.",
        guideRef: "sentence-types",
      },
      {
        id: "spg-mcq-p6-q15",
        extract: "Startled by the sudden bang, the pigeons erupted from the roof tiles.",
        question: "Why can 'Startled by the sudden bang' NOT stand alone as a main clause?",
        options: [
          "It contains no verb form of any kind, making it a plain noun phrase instead",
          "It begins with a subordinating conjunction that forces it to rely on a main clause",
          "It is a non-finite '-ed' clause lacking a subject or tense, so it needs a main clause",
          "It contains only five words, which is far too brief to form a complete sentence",
        ],
        answerIndex: 2,
        hint: "Look at the '-ed' verb form 'Startled': does this opener have its own subject or show past/present tense by itself?",
        explanation:
          "'Startled by the sudden bang' is a non-finite clause built on an '-ed' participle with no subject or tense of its own; it relies on 'the pigeons erupted...' to complete the sentence and takes a comma as a fronted opener. Students often confuse non-finite openers with verb-free phrases or assume brevity alone prevents a clause from standing independently.",
        guideRef: "phrases-clauses",
      },
      {
        id: "spg-mcq-p6-q16",
        question:
          "While drafting an analytical essay, a student packs three separate arguments—characterisation, setting and ending—into a single 25-line paragraph. According to essay paragraphing guidance, what is the main weakness?",
        options: [
          "Analytical essays require every quotation to sit alone in its own one-sentence paragraph",
          "Analytical essays should devote one paragraph to one main point, led by a clear topic sentence and structured with PEEL",
          "TiPToP applies only to creative stories, so formal essays should avoid paragraph breaks altogether",
          "Long unbroken paragraphs automatically impress examiners as long as discourse markers appear inside them",
        ],
        answerIndex: 1,
        hint: "Remember how topic sentences, TiPToP ('Topic') and PEEL work together in essays.",
        explanation:
          "In essays, each new Topic (main point) deserves its own paragraph starting with a clear topic sentence and developed through PEEL (Point, Evidence, Explain, Link). A frequent exam mistake is cramming multiple ideas into a wall of text in the belief that longer paragraphs look more sophisticated, when in fact they obscure the line of argument.",
        guideRef: "paragraphing-tiptop",
      },
      {
        id: "spg-mcq-p6-q17",
        question: "A journalist is listing three prize-winners together with their home towns. Which sentence punctuates the list accurately?",
        options: [
          "The medals went to Priya, Penang, Daniel, Bristol, and Kenji, Osaka.",
          "The medals went to; Priya, Penang; Daniel, Bristol; and Kenji, Osaka.",
          "The medals went to Priya; Penang, Daniel; Bristol, and Kenji; Osaka.",
          "The medals went to Priya, Penang; Daniel, Bristol; and Kenji, Osaka.",
        ],
        answerIndex: 3,
        hint: "Each item already contains an internal comma separating name and town—use semicolons only BETWEEN the complete items.",
        explanation:
          "When list items already contain commas ('Priya, Penang'), semicolons separate the items clearly so the reader sees three pairs rather than six separate entries. Common traps include using only commas (which blurs who lives where), slipping a semicolon straight after 'to', or reversing the commas and semicolons.",
        guideRef: "semicolons-colons-dashes",
      },
      {
        id: "spg-mcq-p6-q18",
        extract: "Before the performance begins, remember to thank your partner Maya.",
        question: "How would inserting a comma between 'partner' and 'Maya' change the meaning of this sentence?",
        options: [
          "It makes 'Maya' direct address, showing Maya is being spoken to rather than named as partner",
          "It creates a comma splice by separating two complete main clauses without a conjunction",
          "It turns 'Maya' into a non-defining relative clause adding detail about the performance",
          "It signals to the reader that the speaker has more than one partner waiting backstage",
        ],
        answerIndex: 0,
        hint: "Compare 'Let's eat Grandma!' with 'Let's eat, Grandma!'—who is being addressed when the comma appears?",
        explanation:
          "Adding a comma before 'Maya' marks direct address: the speaker is talking TO Maya and reminding her to thank her own partner, whereas without the comma Maya IS the partner. Students often underestimate direct-address commas, assuming they are optional pauses rather than grammatical signals that change who is being spoken to.",
        guideRef: "commas",
      },
      {
        id: "spg-mcq-p6-q19",
        question: "Which sentence uses every apostrophe accurately?",
        options: [
          "Its been a wet morning, so the womens' tournament has moved indoors.",
          "It's been a wet morning, so the womens' tournament has moved indoors.",
          "It's been a wet morning, so the women's tournament has moved indoors.",
          "Its been a wet morning, so the women's tournament has moved indoors.",
        ],
        answerIndex: 2,
        hint: "Remember that 'it's' can expand to 'it has', and check whether the plural 'women' ends in s.",
        explanation:
          "'It's' contracts 'It has' ('It has been a wet morning'), and 'women' is an irregular plural that does not end in s, so possession takes ''s' ('women's'). Two classic traps appear in the wrong options: rejecting 'It's' because 'It is been' sounds wrong, and writing 'womens'' simply because 'women' is plural.",
        guideRef: "apostrophes-speech",
      },
      {
        id: "spg-mcq-p6-q20",
        extract:
          "In a Year 8 short story, two Singaporean cousins say, “Wait lah, don't rush, we still got time to makan first,” while the surrounding narration remains in Standard English.",
        question: "Why is this writer's inclusion of Singlish a skilful choice rather than a grammatical error?",
        options: [
          "Because exam essays and formal reports actively expect Singlish particles such as 'lah' and 'makan'",
          "Because Singlish dialogue adds authentic voice, while narration code-switches to Standard English",
          "Because Singlish has no grammatical rules, freeing character dialogue from speech punctuation rules",
          "Because creative writing should stay in an informal register regardless of audience or purpose",
        ],
        answerIndex: 1,
        hint: "Think about the difference between dialect in fictional speech and register in formal tasks, and remember the term 'code-switching'.",
        explanation:
          "Singlish is a rule-governed, expressive variety that signals identity and belonging; using it inside character dialogue brings authenticity while code-switching back to Standard English maintains clear narration. A common misconception is dismissing dialects like Singlish as 'broken English' unsuitable even for fiction—or, conversely, assuming informal dialect fits formal exam essays too.",
        guideRef: "vocabulary-register",
      },
    ],
  },
];
