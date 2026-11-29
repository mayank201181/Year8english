import type { MCQ, Paper } from "../../types";

export const romeoAndJulietExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "rj-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "rj-mcq-p5-q01",
        question:
          "Why does Shakespeare place the secret wedding (Act 2 Scene 6) directly before the fatal street brawl (Act 3 Scene 1)?",
        options: [
          "To show Prince Escalus has already lifted his warning of death",
          "To contrast peak joy with sudden violence so the audience stays tense",
          "To suggest Friar Laurence staged the brawl to test Romeo's devotion",
          "To signal that the exposition only begins after the secret marriage",
        ],
        answerIndex: 1,
        hint: "Think about how alternating calm and violent scenes affects the audience's emotions.",
        explanation:
          "Putting the happiest moment straight next to the deadliest scene heightens dramatic tension so the audience never relaxes. A common trap is assuming the exposition starts in Act 3, when the exposition is Act 1 (1.1 to 1.5) and 3.1 is the turning point.",
        guideRef: "plot-structure",
      },
      {
        id: "rj-mcq-p5-q02",
        question:
          "Which description accurately matches the rhyme scheme and rhythm of the Prologue?",
        options: [
          "Seven pairs of consecutive couplets (AABB CCDD EEFF GG) in four-beat lines",
          "Unrhymed blank verse alternating freely between eight- and twelve-syllable lines",
          "Two quatrains and a six-line ending (ABBA ABBA CDE CDE) in loose prose",
          "Three quatrains and a closing couplet (ABAB CDCD EFEF GG) in iambic pentameter",
        ],
        answerIndex: 3,
        hint: "Recall the pattern of a Shakespearean sonnet: 4 + 4 + 4 + 2 lines, with five da-DUM beats per line.",
        explanation:
          "The Prologue is a Shakespearean sonnet: three alternating-rhyme quatrains (ABAB CDCD EFEF) plus a closing couplet (GG) in ten-syllable iambic pentameter. Students often confuse it with unrhymed blank verse because most dialogue elsewhere in the play uses blank verse.",
        guideRef: "prologue-sonnet",
      },
      {
        id: "rj-mcq-p5-q03",
        extract:
          "The fearful passage of their death-marked love,\nAnd the continuance of their parents' rage,",
        question:
          "What is the primary effect of the compound adjective 'death-marked' in these lines from the Prologue?",
        options: [
          "It presents their love as branded for destruction from the very start",
          "It implies the lovers only meet after visiting the Capulet family tomb",
          "It proves both teenagers consciously want to die before they even meet",
          "It reveals their parents have carved physical warnings on Verona's city walls",
        ],
        answerIndex: 0,
        hint: "Think of something branded or stamped with a mark before its journey even begins.",
        explanation:
          "Calling their love 'death-marked' makes it sound branded for doom from the outset, joining the Prologue's semantic field of conflict and death. A common misreading is thinking the lovers already wish to die; the phrase reflects fate and the feud, not a death wish.",
        guideRef: "prologue-sonnet",
      },
      {
        id: "rj-mcq-p5-q04",
        question:
          "Both Mercutio and Paris are kinsmen of Prince Escalus rather than Montagues or Capulets. What does their eventual fate prove about the feud?",
        options: [
          "That Prince Escalus secretly favours the Capulets whenever fighting breaks out",
          "That only servants and young lovers are endangered by noble family quarrels",
          "That the families' hatred drags in and kills even neutral outsiders",
          "That royal relatives are legally shielded from the dangers of street duels",
        ],
        answerIndex: 2,
        hint: "Ask yourself why Shakespeare makes people outside both houses suffer and die.",
        explanation:
          "Because Mercutio and Paris belong to neither feuding household yet both are killed, Shakespeare shows that the 'ancient grudge' poisons the whole city and harms neutral people. Students often mistakenly think Mercutio is a Montague because he is Romeo's friend.",
        guideRef: "characters",
      },
      {
        id: "rj-mcq-p5-q05",
        question:
          "How does Juliet's character change between Act 1 and Act 4?",
        options: [
          "She starts as a defiant runaway and slowly submits to her father's wishes",
          "She stays passive, letting the Nurse and Friar make every major choice",
          "She starts out hating Romeo at the ball and refuses to forgive him later",
          "She grows from an obedient daughter into the play's most decisive and courageous figure",
        ],
        answerIndex: 3,
        hint: "Compare her dutiful attitude to her mother in Act 1 with her actions in 2.2 and 4.3.",
        explanation:
          "Juliet begins as a dutiful girl not yet fourteen, yet she proposes the marriage plan in 2.2, defies patriarchal pressure in 3.5, and bravely drinks the potion alone in 4.3. Treating her as passive overlooks how often she takes practical control while Romeo acts on impulse.",
        guideRef: "characters",
      },
      {
        id: "rj-mcq-p5-q06",
        question:
          "In what way do Friar Laurence and the Nurse play a strikingly similar role in the lovers' downfall?",
        options: [
          "Both help the lovers at first, yet both fail or abandon them at crucial moments",
          "Both try to block the secret wedding and report the couple to Prince Escalus",
          "Both belong to the Montague household and plot to stop Juliet marrying Paris",
          "Both openly confront Lord Capulet in Act 3 Scene 5 to reveal the secret marriage",
        ],
        answerIndex: 0,
        hint: "Think about what the Nurse advises in 3.5 and what the Friar does in the tomb in 5.3.",
        explanation:
          "Both adults initially help Romeo and Juliet, yet the Nurse betrays Juliet's trust by urging her to marry Paris in 3.5, while the Friar devises a secretive, risky potion scheme and flees the tomb in 5.3. Students often assume the Friar is wholly reliable just because he is well-meaning.",
        guideRef: "characters",
      },
      {
        id: "rj-mcq-p5-q07",
        question:
          "Rosaline is discussed at length in Act 1 Scene 1, yet she never appears on stage. What does her absence suggest about Romeo's infatuation with her?",
        options: [
          "That Rosaline is secretly engaged to Paris and barred from attending the feast",
          "That Shakespeare accidentally left her subplot unfinished after introducing Juliet",
          "That Romeo is more absorbed in performing the moody Petrarchan lover than in Rosaline herself",
          "That Romeo's devotion to Rosaline is far deeper and more enduring than his feeling for Juliet",
        ],
        answerIndex: 2,
        hint: "Consider whether Romeo cares more about Rosaline herself or about his own dramatic sighs and darkness.",
        explanation:
          "Keeping Rosaline offstage highlights that she matters far less than Romeo's theatrical pose of unrequited heartbreak. A common mistake is thinking her absence is an unfinished plot thread or treating his rehearsed Petrarchan melancholy as deeper than his love for Juliet.",
        guideRef: "love",
      },
      {
        id: "rj-mcq-p5-q08",
        question:
          "How do Lord and Lady Capulet's views of marriage contrast with Mercutio's and the Nurse's attitudes to love?",
        options: [
          "The Capulets insist on poetic love matches, while Mercutio and the Nurse want wealthy deals",
          "The Capulets treat marriage as a social and financial deal, while Mercutio and the Nurse treat love as physical and comic",
          "The Capulets view romance as a sacred religious pilgrimage, while Mercutio and the Nurse condemn passion as sinful",
          "The Capulets urge Juliet to remain single forever, while Mercutio and the Nurse push her to wed Paris in Act 1",
        ],
        answerIndex: 1,
        hint: "Think about why Capulet welcomes Paris as a match, and what kinds of jokes Mercutio and the Nurse make.",
        explanation:
          "Shakespeare surrounds the lovers with contrasting viewpoints: the Capulets approach marriage as a deal for status and money, whereas Mercutio and the Nurse make bawdy jokes reducing love to physical desire. Confusing the Capulets' outlook with Romeo and Juliet's sacred religious imagery mixes up two opposite views of love.",
        guideRef: "love",
      },
      {
        id: "rj-mcq-p5-q09",
        extract:
          "Who is already sick and pale with grief\nThat thou, her maid, art far more fair than she.",
        question:
          "In Act 2 Scene 2, Romeo links the moon to the goddess Diana. Why is this mythological allusion significant?",
        options: [
          "Diana was goddess of chastity, so rejecting the moon signals leaving behind cold love for Rosaline",
          "Diana was goddess of war, so attacking the pale moon shows Romeo plans to duel Tybalt at dawn",
          "Diana was goddess of marriage, so mocking the moon hints Romeo refuses to marry Juliet secretly",
          "Diana was goddess of the ocean, so mentioning the pale moon foreshadows Romeo fleeing Italy by sea",
        ],
        answerIndex: 0,
        hint: "Remember what Rosaline had sworn to remain, and which goddess symbolised that vow.",
        explanation:
          "In classical myth Diana was the virgin goddess of the moon and chastity; urging Juliet ('the sun') to outshine the pale moon implies Romeo is leaving behind Rosaline's cold, chaste rejection. Treating the lines as mere decorative nature poetry misses this pointed contrast with Act 1.",
        guideRef: "balcony-scene",
      },
      {
        id: "rj-mcq-p5-q10",
        extract:
          "It is too rash, too unadvised, too sudden,\nToo like the lightning, which doth cease to be\nEre one can say 'It lightens.'",
        question:
          "How does Shakespeare's repetition of the word 'too' shape the audience's impression of Juliet here?",
        options: [
          "It creates a calm, measured rhythm showing she feels completely relaxed in the orchard",
          "It mocks Romeo's speech by echoing the clichéd Petrarchan oxymorons he used for Rosaline",
          "It reveals she is annoyed with Romeo for climbing the orchard wall later than promised",
          "It builds an urgent tricolon (extended to four) conveying her rising anxiety about haste",
        ],
        answerIndex: 3,
        hint: "Count how many times 'too' strikes like an anxious drumbeat across these lines.",
        explanation:
          "Repeating 'too' across a list of three ('too rash, too unadvised, too sudden') plus a fourth ('Too like the lightning') accelerates the rhythm and exposes Juliet's realistic fear that they are rushing too fast. Students often spot only the lightning simile and overlook how the repeated adverb builds tension.",
        guideRef: "balcony-scene",
      },
      {
        id: "rj-mcq-p5-q11",
        question:
          "How does Mercutio's death in Act 3 Scene 1 transform the genre and mood of the play?",
        options: [
          "It turns a bleak revenge tragedy into a cheerful comedy centred on the wedding",
          "It ends the witty, almost comic world of Acts 1 and 2 and shifts the play into tragedy",
          "It shocks both families into immediate peace so Acts 4 and 5 become calm family drama",
          "It removes all dramatic irony because every citizen finally learns of the secret marriage",
        ],
        answerIndex: 1,
        hint: "Think about what kind of energy Mercutio brings to Acts 1 and 2, and what vanishes when he dies.",
        explanation:
          "Acts 1 and 2 contain lively wit, banter and romantic hope; when Mercutio dies, that comic world dies with him and tragedy takes over permanently. A frequent misconception is assuming the whole play is uniformly dark from the first act, overlooking this deliberate mid-play genre shift.",
        guideRef: "conflict-turning-point",
      },
      {
        id: "rj-mcq-p5-q12",
        extract:
          "I am peppered, I warrant, for this world.\nA plague o' both your houses!",
        question:
          "Why does Mercutio's dying curse resonate so powerfully across the second half of the play?",
        options: [
          "Because he secretly bribes an apothecary to poison the Capulet household before dying",
          "Because he aims his anger solely at the Capulets, clearing the Montagues of all blame",
          "Because he repeats it three times and it seems fulfilled when a plague quarantine traps Friar John",
          "Because Prince Escalus turns the curse into a new law banishing every Capulet citizen",
        ],
        answerIndex: 2,
        hint: "Think about the disease named in the curse and what later stops the Friar's message in Act 5.",
        explanation:
          "Mercutio repeats 'A plague o' both your houses!' three times, blaming both families equally, and ironically a real plague quarantine later halts Friar John's message, sealing both children's deaths. Students often misremember the curse as targeting only Tybalt's family rather than 'both your houses'.",
        guideRef: "conflict-turning-point",
      },
      {
        id: "rj-mcq-p5-q13",
        extract:
          "Thy beauty hath made me effeminate\nAnd in my temper softened valour's steel.",
        question:
          "What does the metaphor 'softened valour's steel' reveal about attitudes to honour and masculinity in Verona?",
        options: [
          "That courage is equated with hard metal and fighting, while love is feared as weakening",
          "That Romeo's sword blade had been poorly forged and bent during his duel with Tybalt",
          "That Veronese noblemen believed love made a soldier fiercer and deadlier in combat",
          "That Romeo praises Juliet's beauty for teaching him to reject violent revenge forever",
        ],
        answerIndex: 0,
        hint: "Consider why Romeo compares courage ('valour') to steel, and why he sees softness as a disgrace.",
        explanation:
          "Comparing courage to hardened steel exposes Verona's violent honour code, where refusing to fight looks unmanly ('effeminate') and love is blamed for making a man weak. Reading 'steel' literally as a faulty weapon misses Romeo's internal conflict between love and masculine reputation.",
        guideRef: "conflict-turning-point",
      },
      {
        id: "rj-mcq-p5-q14",
        question:
          "Which statement offers the most balanced critical conclusion about fate and free will in Romeo and Juliet?",
        options: [
          "Fate alone causes every tragedy, because no character makes any meaningful choice after the Prologue",
          "Fate and choice work together: bad timing presses in, while hatred, haste and adult errors give disaster its opening",
          "Free will has no influence over the feud, because Prince Escalus commands both households to fight in Act 1",
          "Neither fate nor free will shapes the ending, since the deaths happen only because Juliet forgets to drink the potion",
        ],
        answerIndex: 1,
        hint: "Look for an evaluation that explains how external bad luck and character decisions reinforce each other.",
        explanation:
          "The strongest reading recognises that Shakespeare intertwines fate (the 'star-crossed' opening, the plague quarantine) with free will (the feud, Romeo's revenge, Capulet's rush, the Friar's risky plan). Choosing an all-or-nothing stance ignores half the play's evidence.",
        guideRef: "fate-time",
      },
      {
        id: "rj-mcq-p5-q15",
        extract: "Wisely and slow. They stumble that run fast.",
        question:
          "Why is Friar Laurence's proverb-like warning in Act 2 Scene 3 deeply ironic across the rest of the play?",
        options: [
          "Because Romeo obeys the advice strictly and waits two full years before proposing",
          "Because the Friar refuses to wed the couple and reports them to Lord Montague",
          "Because the Friar is literally warning Romeo not to trip outside his monastery door",
          "Because the Friar ignores his own counsel, rushing into a secret wedding and a risky potion scheme",
        ],
        answerIndex: 3,
        hint: "Compare what Friar Laurence preaches in 2.3 with what he actually agrees to do by 2.6 and 4.1.",
        explanation:
          "Although the Friar urges caution, he agrees to marry the teenagers that very afternoon and later invents a high-risk secret potion plot, stumbling through the exact haste he criticises. Taking 'stumble' literally misses both the proverb metaphor and the Friar's self-contradiction.",
        guideRef: "fate-time",
      },
      {
        id: "rj-mcq-p5-q16",
        extract:
          "Hang thee, young baggage, disobedient wretch!\nI tell thee what: get thee to church o' Thursday...\nSpeak not; reply not; do not answer me.",
        question:
          "How does Shakespeare's clustering of imperatives in Act 3 Scene 5 present Lord Capulet's power over Juliet?",
        options: [
          "The polite invitations suggest he wants Juliet to negotiate the wedding calmly with Paris",
          "The hesitant clauses reveal he feels ashamed of breaking his promise from Act 1 Scene 2",
          "The relentless commands silence Juliet completely and expose tyrannical patriarchal control",
          "The comic exaggerations reassure the audience he never intends to carry out his threats",
        ],
        answerIndex: 2,
        hint: "Look closely at the grammatical mood of 'Hang thee', 'get thee', 'Speak not' and 'reply not'.",
        explanation:
          "Piling up harsh imperatives ('get thee', 'Speak not; reply not; do not answer me') leaves Juliet no voice and shows that Capulet's fatherly warmth vanishes the moment she defies him. Dismissing his fury as comic exaggeration ignores the real Elizabethan danger of being disowned.",
        guideRef: "family-patriarchy",
      },
      {
        id: "rj-mcq-p5-q17",
        question:
          "What bitter irony lies at the heart of the 'youth versus age' theme in Romeo and Juliet?",
        options: [
          "The young characters invent the feud in Act 1, while the parents stay peaceful throughout",
          "The older generation sees itself as wiser and controlling, yet their own inherited feud destroys the young",
          "The young lovers reconcile both feuding households peacefully before anyone loses their life",
          "The older generation urges the teenagers to elope secretly while the young lovers insist on following strict tradition",
        ],
        answerIndex: 1,
        hint: "Ask who started and maintained the 'ancient grudge', and who ends up paying the price for it.",
        explanation:
          "Although the older generation tries to control the passionate young, the tragedy stems from the parents' long-standing feud, and they only learn the lesson after their children are dead. Blaming only youthful haste misses Shakespeare's indictment of the elders.",
        guideRef: "family-patriarchy",
      },
      {
        id: "rj-mcq-p5-q18",
        question:
          "How did the staging conditions of Elizabethan open-air theatres encourage Shakespeare's rich imagery of sun, moon, stars and night?",
        options: [
          "Plays ran in daylight on a bare stage, so spoken imagery had to conjure night and starlight",
          "Elizabethan playhouses depended on bright electric stage lamps that failed during evening scenes",
          "Royal censors required every tragedy to include astronomical references in at least three acts",
          "Performances always began at midnight in darkness, so actors had to describe daytime aloud",
        ],
        answerIndex: 0,
        hint: "Think about what time of day public performances took place and how much scenery was on stage.",
        explanation:
          "Because Elizabethan public theatres staged plays in natural daylight on a nearly bare stage, Shakespeare used vivid poetic imagery of night, moon, stars and sunrise to build the setting in the audience's imagination. Assuming Elizabethan theatres used artificial lighting or midnight shows is a common historical anachronism.",
        guideRef: "context-ending",
      },
      {
        id: "rj-mcq-p5-q19",
        extract:
          "See what a scourge is laid upon your hate,\nThat heaven finds means to kill your joys with love.",
        question:
          "What is Prince Escalus forcing Lord Capulet and Lord Montague to confront in these lines from Act 5 Scene 3?",
        options: [
          "That both fathers bribed Friar Laurence to poison Count Paris outside the tomb",
          "That both fathers loved their children too indulgently and failed to discipline them",
          "That their children's deaths are heaven's punishment for their hate, destroying their 'joys' through love",
          "That both noble households were secretly conspiring together to overthrow the Prince and seize Verona",
        ],
        answerIndex: 2,
        hint: "A 'scourge' is a whip used for punishment, and the parents' 'joys' are their children.",
        explanation:
          "The Prince presents the lovers' deaths as heaven's whip ('scourge') punishing the families' hate through the paradox of killing their 'joys' (children) 'with love'. A common misreading is thinking 'kill your joys with love' means the parents loved their children too much.",
        guideRef: "context-ending",
      },
      {
        id: "rj-mcq-p5-q20",
        question:
          "In the five-part tragic structure of Romeo and Juliet, which stretch of the play forms the 'falling action' leading towards catastrophe?",
        options: [
          "Act 1 Scene 1 to Act 1 Scene 5, where the brawl and feast establish the conflict",
          "Act 2 Scene 2 to Act 2 Scene 6, where the couple meet in the orchard and wed",
          "Act 3 Scene 1 on its own, where midday heat erupts into Mercutio's and Tybalt's deaths",
          "Act 3 Scene 2 to Act 5 Scene 2, from the news of Romeo's banishment through the forced Paris match, the potion and the failed message",
        ],
        answerIndex: 3,
        hint: "Falling action comes after the turning point (3.1) and before the final tomb catastrophe (5.3).",
        explanation:
          "In Shakespeare's five-part structure, 1.1 to 1.5 is the exposition, Act 2 is rising action, 3.1 is the climax/turning point, 3.2 to 5.2 is the falling action towards disaster, and 5.3 is the catastrophe and resolution. Students frequently confuse falling action with the rising action of Act 2 or the turning point itself.",
        guideRef: "plot-structure",
      },
    ],
  },
  {
    id: "rj-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "rj-mcq-p6-q01",
        question:
          "Why is it significant that Shakespeare never reveals what originally sparked the feud between the Montagues and Capulets?",
        options: [
          "It implies the quarrel began days before Act 1 when Romeo gatecrashed the feast",
          "It proves Prince Escalus invented the rivalry to divide Verona's richest houses",
          "It exposes how senseless inherited hatred is, outliving its forgotten original cause",
          "It suggests the rivalry is merely a practical joke shared by the household servants",
        ],
        answerIndex: 2,
        hint: "Think about what it says about hatred when nobody can even remember how it started.",
        explanation:
          "By leaving the 'ancient grudge' unexplained, Shakespeare stresses the senselessness of violence kept alive out of habit and pride long after its cause is forgotten. A common trap is thinking Romeo's gatecrashing in 1.5 starts the feud, when brawling erupts in the opening scene.",
        guideRef: "plot-structure",
      },
      {
        id: "rj-mcq-p6-q02",
        extract:
          "Is now the two hours' traffic of our stage;\nThe which if you with patient ears attend,\nWhat here shall miss, our toil shall strive to mend.",
        question:
          "What is the main effect of the Chorus calling the play 'the two hours' traffic of our stage' near the end of the Prologue?",
        options: [
          "It reminds spectators they are watching a live performance, focusing them on how the tragedy unfolds",
          "It informs the audience that every fictional event inside Verona lasts for exactly two hours",
          "It apologises in advance because the acting company forgot several scenes and must improvise",
          "It pictures Verona's narrow streets being jammed with noblemen's carriages during the opening brawl",
        ],
        answerIndex: 0,
        hint: "In Shakespeare's English, 'traffic' meant business or activity, and the Chorus is addressing theatregoers directly.",
        explanation:
          "Referring openly to 'our stage' breaks the illusion to remind the audience this is a crafted drama lasting about two hours in performance, inviting them to watch how the doomed plot unfolds. Students often mistake 'two hours' for the story's timeline (which is about four days) or read 'traffic' in the modern sense of road vehicles.",
        guideRef: "prologue-sonnet",
      },
      {
        id: "rj-mcq-p6-q03",
        extract: "Where civil blood makes civil hands unclean.",
        question:
          "Why is Shakespeare's repetition of the word 'civil' ironic in this line from the Prologue?",
        options: [
          "Because foreign soldiers from Mantua are the only people shedding blood in Verona",
          "Because 'civil' meant cowardly in Elizabethan English, mocking citizens who avoid duels",
          "Because the fighting stays privately indoors so Verona's public squares stay spotless",
          "Because 'civil' suggests polite citizens, yet those very neighbours stain their hands with murder",
        ],
        answerIndex: 3,
        hint: "Consider two meanings of 'civil': belonging to fellow citizens, and being polite or well-behaved.",
        explanation:
          "Repeating 'civil' highlights the horror of fellow citizens murdering each other, while playing ironically on 'civil' meaning polite and well-mannered—the opposite of bloodstained ('unclean') hands. Focusing on only one meaning, or guessing it means cowardly, misses Shakespeare's sharp social criticism.",
        guideRef: "prologue-sonnet",
      },
      {
        id: "rj-mcq-p6-q04",
        question:
          "Which character dies offstage of grief after Romeo's banishment, bringing the tragedy's total death toll to six?",
        options: [
          "The Nurse, overcome by remorse after Juliet stops trusting her advice",
          "Lady Montague, whose death is reported by her husband in Act 5 Scene 3",
          "Benvolio, broken-hearted after failing to prevent the fight in Act 3 Scene 1",
          "Rosaline, shocked upon discovering that Romeo has secretly married a Capulet",
        ],
        answerIndex: 1,
        hint: "Think of a worried parent who does not know about the secret marriage and cannot bear her son's exile.",
        explanation:
          "Lord Montague reports in 5.3 that Lady Montague died of grief over Romeo's exile, making six deaths alongside Mercutio, Tybalt, Paris, Romeo and Juliet. Students often count only the five violent deaths or guess Benvolio dies simply because he stops appearing after Act 3.",
        guideRef: "characters",
      },
      {
        id: "rj-mcq-p6-q05",
        question:
          "Why does Shakespeare place Benvolio ('good will') directly opposite Tybalt (mocked as 'Prince of Cats') in Act 1 Scene 1?",
        options: [
          "To establish dramatic foils: Benvolio's peacemaking throws Tybalt's fiery hatred into sharp relief",
          "To show that the Montague and Capulet cousins had been loyal boyhood friends before the brawl",
          "To prove Benvolio is actually a deadlier and more vengeful swordsman than Tybalt when provoked",
          "To suggest both cousins want to end the feud swiftly so Romeo can court Juliet safely",
        ],
        answerIndex: 0,
        hint: "Contrast Benvolio's 'I do but keep the peace' with Tybalt's 'peace? I hate the word'.",
        explanation:
          "Placing peacemaker Benvolio directly against hot-headed Tybalt creates dramatic foils that crystallise the play's tension between harmony and hatred from the opening scene. Thinking Benvolio joins the brawl to attack Capulets—or forgetting Romeo has not even met Juliet yet in 1.1—misreads the scene.",
        guideRef: "characters",
      },
      {
        id: "rj-mcq-p6-q06",
        extract:
          "O brawling love, O loving hate...\nFeather of lead, bright smoke, cold fire, sick health",
        question:
          "Beyond showing Romeo's confusion over Rosaline, what wider dramatic purpose do these Act 1 Scene 1 oxymorons serve?",
        options: [
          "They prove Romeo fought recklessly in the street brawl and regrets wounding Tybalt",
          "They show Juliet has already rejected Romeo's courtship before the Capulet ball",
          "They sound rehearsed while tangling love with violence ('brawling', 'hate'), hinting at tragedy ahead",
          "They reveal Romeo is sarcastically mocking Benvolio for trying to keep the peace in Verona's streets",
        ],
        answerIndex: 2,
        hint: "Notice both how artificial the long list sounds and which violent words appear right after the street brawl.",
        explanation:
          "The string of Petrarchan oxymorons makes Romeo sound as though he is performing being lovesick, yet pairing 'love' with 'brawling' and 'hate' immediately after the street fight foreshadows how love and violence will stay entangled. Students sometimes assume Romeo took part in the 1.1 brawl, when he actually missed it while moping over Rosaline.",
        guideRef: "love",
      },
      {
        id: "rj-mcq-p6-q07",
        extract:
          "My only love sprung from my only hate!\nToo early seen unknown, and known too late!",
        question:
          "How do the language and structure of Juliet's closing couplet in Act 1 Scene 5 connect to the play's wider themes?",
        options: [
          "The playful punning and relaxed rhythm show Juliet treats the feud as a game",
          "The antithesis of 'love' and 'hate' pairs opposites, while 'too late' foreshadows fatal timing",
          "The extended religious metaphor compares Romeo's touch to a pilgrim worshipping at a holy shrine",
          "The pathetic fallacy mirrors a fierce thunderstorm breaking outside the Capulet ballroom",
        ],
        answerIndex: 1,
        hint: "Look at the sharp opposition in the first line and the warning about timing at the end of the second.",
        explanation:
          "Juliet's balanced antithesis ('love'/'hate') and reversed phrasing ('seen unknown, and known too late') sound like a sorrowful proverb, with 'too late' anticipating the tragic mistiming of Act 5. A common trap is confusing this couplet with the earlier religious extended metaphor of the shared sonnet.",
        guideRef: "love",
      },
      {
        id: "rj-mcq-p6-q08",
        extract:
          "Young men's love then lies\nNot truly in their hearts, but in their eyes.",
        question:
          "What criticism of Romeo is Friar Laurence voicing in this remark from Act 2 Scene 3?",
        options: [
          "That Romeo wants to marry Juliet secretly solely to inherit the Capulet estate",
          "That young noblemen cannot weep genuine tears whenever their friends are hurt",
          "That Romeo has been deceitfully courting both Rosaline and Juliet at once",
          "That young men's affection is fickle and based on looks rather than lasting feeling",
        ],
        answerIndex: 3,
        hint: "Contrast what 'hearts' symbolise with what 'eyes' represent when someone switches crushes overnight.",
        explanation:
          "By opposing 'hearts' (lasting devotion) to 'eyes' (superficial attraction), the Friar warns that Romeo's abrupt switch from Rosaline to Juliet looks like shallow infatuation. Taking 'lies in their eyes' literally as weeping or assuming Romeo cares about Capulet money misreads the Friar's critique.",
        guideRef: "love",
      },
      {
        id: "rj-mcq-p6-q09",
        extract:
          "'Tis but thy name that is my enemy.\nThou art thyself, though not a Montague.",
        question:
          "How does the outcome of the whole play challenge Juliet's idealistic claim that a family name is 'no part of thee'?",
        options: [
          "Romeo legally drops his surname before Act 3, which immediately stops Tybalt fighting",
          "Prince Escalus outlaws both family names after the feast, proving Juliet completely right",
          "Verona refuses to separate person from label, so the family names directly fuel the fatal violence",
          "Juliet rejects Romeo in Act 3 because he refuses to surrender his Montague inheritance",
        ],
        answerIndex: 2,
        hint: "Ask whether Tybalt, Capulet and Verona ever allow Romeo and Juliet to escape their surnames.",
        explanation:
          "While Juliet argues movingly that identity lies beneath a label, Verona proves her tragically wrong: Tybalt recognises Romeo's name as a mortal offence, and the feud attached to 'Montague' and 'Capulet' destroys them. Assuming Juliet's romantic philosophy wins over Verona misses the play's tragic realism.",
        guideRef: "balcony-scene",
      },
      {
        id: "rj-mcq-p6-q10",
        extract: "Arise, fair sun, and kill the envious moon,",
        question:
          "Why might a perceptive analytical paragraph offer a darker, alternative reading of the verb 'kill' in this romantic speech?",
        options: [
          "Inserting violent diction into a love speech hints that love and death are fused in Verona",
          "It proves Romeo is already planning to murder Count Paris before sunrise breaks",
          "It reveals Romeo dislikes meeting Juliet at night and insists on meeting at midday",
          "It shows Romeo has abandoned formal blank verse in favour of light-hearted comic prose",
        ],
        answerIndex: 0,
        hint: "Think about what feels unsettling about a deadly verb appearing in the middle of a love speech.",
        explanation:
          "Even at the height of romance, Shakespeare slips the violent verb 'kill' into Romeo's praise, reminding the audience that love in this tragedy is shadowed by death from the start. Students often treat the balcony scene as purely tender romance and miss darker word-level clues that earn top marks.",
        guideRef: "balcony-scene",
      },
      {
        id: "rj-mcq-p6-q11",
        question:
          "How does dramatic irony intensify the confrontation when Tybalt calls Romeo 'a villain' and Romeo answers peacefully in Act 3 Scene 1?",
        options: [
          "Only Tybalt knows about the marriage, so he tries to trick Romeo into breaking the truce",
          "Neither the audience nor Mercutio knows why Romeo stays calm, creating a mystery",
          "Romeo already knows Mercutio intends to betray him to the Capulets before fighting",
          "We know Romeo now sees Tybalt as kinsman, while Mercutio sees only cowardice and fights instead",
        ],
        answerIndex: 3,
        hint: "Compare what the audience witnessed in Act 2 Scene 6 with what Mercutio and Tybalt know in 3.1.",
        explanation:
          "We know Romeo has just married Tybalt's cousin, which makes his peaceful refusal noble and poignant, while Mercutio's ignorance leads him to view it as 'vile submission' and draw his sword. Confusing dramatic irony with a mystery where the audience is also in the dark is a common error.",
        guideRef: "conflict-turning-point",
      },
      {
        id: "rj-mcq-p6-q12",
        extract:
          "No, 'tis not so deep as a well, nor so wide as a church door, but 'tis enough, 'twill serve.",
        question:
          "What does Mercutio's dark understatement about his wound reveal about his character in Act 3 Scene 1?",
        options: [
          "That he genuinely believes the scratch is harmless and expects to recover by morning",
          "That he keeps his sharp, mocking wit even while dying, making his loss more poignant",
          "That he is forgiving Tybalt publicly and praising his opponent's restraint with a sword",
          "That he abandons his humour immediately and begs Romeo to fetch a Veronese surgeon at once",
        ],
        answerIndex: 1,
        hint: "Look closely at the grim final clause ''tis enough, 'twill serve' alongside his earlier humour.",
        explanation:
          "Mercutio measures his fatal wound with ironic comedy—smaller than a well or church door, yet 'enough' to kill him—showing he dies as wittily as he lived. Misreading the understatement as optimism that he will survive misses the bitter finality of ''twill serve'.",
        guideRef: "conflict-turning-point",
      },
      {
        id: "rj-mcq-p6-q13",
        question:
          "In Arthur Brooke's 1562 source poem, the story spans roughly nine months, whereas Shakespeare squeezes the play into about four days. What is the main effect of this compression?",
        options: [
          "It presents the lovers' courtship as slow, cautious and steadily approved by both houses",
          "It creates room for a long comic subplot following Romeo's everyday life in Mantua",
          "It implies Romeo and Juliet had secretly exchanged letters for months before the feast",
          "It gives the tragedy unstoppable pace and makes rushing a fatal flaw",
        ],
        answerIndex: 3,
        hint: "Think about what squeezing nine months of events from Sunday to early Thursday morning does to tension.",
        explanation:
          "Compressing nine months into roughly four days accelerates every decision—meeting, marrying, killing and dying—so the tragedy feels unstoppable and haste becomes a central theme. A well-known misconception is believing the lovers spend months together before their deaths.",
        guideRef: "fate-time",
      },
      {
        id: "rj-mcq-p6-q14",
        extract:
          "These violent delights have violent ends\nAnd in their triumph die, like fire and powder,\nWhich as they kiss consume.",
        question:
          "What is the effect of repeating 'violent' alongside the simile 'like fire and powder' right before the secret wedding?",
        options: [
          "It celebrates the wedding joyfully by comparing the couple's happiness to festive fireworks",
          "It suggests Friar Laurence trusts the marriage to disarm Tybalt and end Verona's feud",
          "It links intense passion with sudden self-destruction, foreshadowing that their joy will burn out fatally",
          "It implies that Romeo and Juliet are quarrelling angrily with one another inside the Friar's cell",
        ],
        answerIndex: 2,
        hint: "Ask what happens the exact instant fire meets gunpowder ('powder').",
        explanation:
          "Repeating 'violent' links passionate 'delights' directly to 'violent ends', while fire meeting gunpowder ('as they kiss consume') creates an explosive warning that foreshadows their deaths. Reading the image as joyful celebration ignores both 'die' and 'consume'.",
        guideRef: "fate-time",
      },
      {
        id: "rj-mcq-p6-q15",
        question:
          "How would an Elizabethan audience's response to Lord Capulet's rage in Act 3 Scene 5 likely differ from a modern audience's response?",
        options: [
          "Elizabethans expected filial obedience and might partly understand Capulet, while modern audiences see him as a bully",
          "Elizabethans would cheer Juliet for defying arranged marriage, while modern audiences expect fathers to choose every groom",
          "Both audiences would view Capulet as weak because mothers held full legal control over noble marriages in Verona",
          "Neither audience would notice a change in Capulet, since he already threatens to disown Juliet in Act 1 Scene 2",
        ],
        answerIndex: 0,
        hint: "Think about Elizabethan patriarchal expectations of filial obedience versus modern beliefs about choosing a partner.",
        explanation:
          "In patriarchal Elizabethan England, wealthy fathers routinely arranged marriages, so first audiences might have seen Juliet's refusal as shocking disobedience even while finding Capulet's street-starvation threats harsh; modern audiences side overwhelmingly with Juliet. Claiming he threatened her in 1.2 is false—there he said her consent mattered.",
        guideRef: "family-patriarchy",
      },
      {
        id: "rj-mcq-p6-q16",
        extract:
          "How if, when I am laid into the tomb,\nI wake before the time that Romeo\nCome to redeem me? There's a fearful point!",
        question:
          "Juliet pictures suffocating beside her ancestors' bones and 'bloody Tybalt', yet she still drinks the potion. What does this primarily show about her?",
        options: [
          "That she is too young and sheltered to realise anything could go wrong with the plan",
          "That she has remarkable courage, confronting vivid terror alone rather than betraying Romeo",
          "That she swallows the Friar's vial accidentally after mistaking it for ordinary medicine",
          "That she hopes the potion will kill her instantly so she can punish Lord Capulet for arranging the match",
        ],
        answerIndex: 1,
        hint: "Consider whether courage means feeling no fear, or acting decisively despite terrifying fears.",
        explanation:
          "Juliet's nightmarish imagery proves she grasps every horrifying risk clearly; choosing to drink anyway reveals extraordinary courage and fierce loyalty in complete isolation. Dismissing her act as youthful naivety ignores how thoroughly she weighs each danger first.",
        guideRef: "family-patriarchy",
      },
      {
        id: "rj-mcq-p6-q17",
        extract: "If all else fail, myself have power to die.",
        question:
          "What does Juliet's quiet declaration at the close of Act 3 Scene 5 expose about a young woman's place in patriarchal Verona?",
        options: [
          "That abandoned by every household ally, her only remaining agency is control over her own life",
          "That Juliet has claimed legal command of the Capulet estate after standing up to her father",
          "That she intends to challenge Count Paris to a sword duel before the ceremony on Thursday",
          "That she expects Lady Capulet and the Nurse to step in and halt the wedding at the last minute",
        ],
        answerIndex: 0,
        hint: "Look at the word 'power' and notice what is the one thing Juliet says she still has power to do.",
        explanation:
          "Stripped of support from all three household adults and denied the right to refuse Paris, Juliet recognises that only her 'power to die' remains under her control—a sharp indictment of patriarchal oppression. Thinking the Nurse or Lady Capulet will rescue her overlooks their abandonment earlier in 3.5.",
        guideRef: "family-patriarchy",
      },
      {
        id: "rj-mcq-p6-q18",
        question:
          "Why did setting Romeo and Juliet in Verona, Italy work so effectively for Shakespeare's Elizabethan English audience?",
        options: [
          "Because English theatregoers viewed Italy as a quiet, orderly country where duelling never occurred",
          "Because Shakespeare grew up in Verona and copied the tragedy straight from private family diaries",
          "Because Elizabethan law banned playwrights from staging tragedies set outside Catholic Italy",
          "Because Italy evoked passion, hot tempers and duelling, letting Shakespeare stage violence safely abroad",
        ],
        answerIndex: 3,
        hint: "Think about what Italy symbolised to Elizabethan England, and why foreign settings were handy for sensitive subjects.",
        explanation:
          "To Elizabethan audiences, Italy evoked intense romance, hot blood, duelling and Catholic priests, letting Shakespeare stage street violence and secret marriages safely abroad. Believing Shakespeare lived in Verona or invented the story himself ignores his English source, Arthur Brooke's 1562 poem.",
        guideRef: "context-ending",
      },
      {
        id: "rj-mcq-p6-q19",
        extract:
          "The sun for sorrow will not show his head. ...\nFor never was a story of more woe\nThan this of Juliet and her Romeo.",
        question:
          "How do imagery and form work together in the Prince's closing speech to conclude the tragedy?",
        options: [
          "Bright morning sunshine and relaxed prose reassure spectators that Verona has already healed",
          "Pathetic fallacy makes the hidden sun mirror mourning, while the final couplet neatly frames the play",
          "A newly shared sonnet between Lord Montague and Lord Capulet celebrates the defeat of the feud",
          "The Prince settles all debate over blame by naming Friar Laurence as the sole culprit to be executed",
        ],
        answerIndex: 1,
        hint: "Spot how the weather mirrors human sadness, and look at the rhyme of the play's final two lines.",
        explanation:
          "The sun hiding 'for sorrow' uses pathetic fallacy to darken the morning's 'glooming peace', and the neat closing couplet ('woe'/'Romeo') mirrors the Prologue's formal framing. Students often assume the Prince assigns final blame, yet 'Some shall be pardoned, and some punishèd' leaves judgement open.",
        guideRef: "context-ending",
      },
      {
        id: "rj-mcq-p6-q20",
        question:
          "In a literature exam, which sentence analyses Shakespeare's plot structure rather than merely retelling the story?",
        options: [
          "First Tybalt kills Mercutio, then Romeo kills Tybalt in revenge, and afterwards the Prince banishes Romeo to Mantua.",
          "Romeo gets really furious after his friend dies, so he chases Tybalt through Verona and stabs him out of anger.",
          "Shakespeare puts Mercutio's and Tybalt's deaths at the midpoint (3.1) so romance collapses abruptly into tragedy.",
          "Shakespeare uses structure in Act 3 Scene 1 and also uses foreshadowing, dramatic irony and a turning point.",
        ],
        answerIndex: 2,
        hint: "Look for a sentence that treats the play as Shakespeare's deliberate design and explains its effect on the audience.",
        explanation:
          "Explaining why Shakespeare places key events at the midpoint and how this shapes audience response is genuine structural analysis. Listing 'First... then... afterwards...' is pure plot retelling, treating Romeo as a real person ignores writer's craft, and name-dropping techniques without analysing their effect earns no credit.",
        guideRef: "plot-structure",
      },
    ],
  },
];
