import type { MCQ, Paper } from "../../types";

export const hamletExtraMcqPapers: Paper<MCQ>[] = [
  {
    id: "ham-mcq-p5",
    title: "MCQ Paper 5",
    questions: [
      {
        id: "ham-mcq-p5-q01",
        question: "In Act 2, what explanation does Polonius propose for Hamlet's strange behaviour at Elsinore?",
        options: [
          "That Hamlet has seen his dead father's ghost on the castle battlements",
          "That Hamlet is secretly plotting with Fortinbras to invade Denmark",
          "That Hamlet has gone mad with love after Ophelia rejected him",
          "That Hamlet is only pretending to be mad to test King Claudius",
        ],
        answerIndex: 2,
        hint: "Think about which member of Polonius's own family he immediately blames for Hamlet's condition.",
        explanation:
          "Polonius convinces himself that Hamlet is lovesick after Ophelia obeyed her father's order to reject him. Choosing that Hamlet is pretending to be mad is a common trap because the audience knows about his 'antic disposition', whereas Polonius only suspects a hidden 'method' later.",
        guideRef: "plot-overview",
      },
      {
        id: "ham-mcq-p5-q02",
        question: "How does Horatio's loyalty to Hamlet contrast with that of Rosencrantz and Guildenstern?",
        options: [
          "Horatio is Hamlet's calm, trustworthy friend from Wittenberg, whereas Rosencrantz and Guildenstern spy on him for Claudius",
          "Horatio reports Hamlet's secrets to Polonius, whereas Rosencrantz and Guildenstern warn Hamlet about the poisoned duel",
          "Horatio leaves Elsinore for Paris in Act 1, whereas Rosencrantz and Guildenstern guard Gertrude's private chamber",
          "Horatio is Hamlet's cousin from Norway, whereas Rosencrantz and Guildenstern are night guards on the castle walls",
        ],
        answerIndex: 0,
        hint: "Compare how each friend treats Hamlet's trust when Claudius asks for information.",
        explanation:
          "Horatio remains Hamlet's one steadfast, trustworthy confidant from the university of Wittenberg, while old school friends Rosencrantz and Guildenstern agree to spy for the king. Students often mix up Horatio with the guards on the walls or confuse Laertes's stay in Paris with Horatio's background.",
        guideRef: "characters",
      },
      {
        id: "ham-mcq-p5-q03",
        question: "Which earlier play set the Elizabethan revenge tragedy pattern, borrowing from the Roman playwright Seneca, that Shakespeare adapts in Hamlet?",
        options: [
          "The Mousetrap, the tragic play performed by the visiting actors inside Elsinore",
          "The First Folio, a revenge play staged by Richard Burbage at the Globe in 1623",
          "A Roman comedy by Seneca that banned ghosts, madness and bloody endings on stage",
          "The Spanish Tragedy, an influential Elizabethan revenge play by Thomas Kyd",
        ],
        answerIndex: 3,
        hint: "Recall the playwright who wrote a famous late-1580s drama featuring a ghost, delay and a play within a play.",
        explanation:
          "Thomas Kyd's The Spanish Tragedy (c.1587) established the English revenge tragedy blueprint using Senecan conventions such as a ghost, madness, delay and a bloody ending. A frequent trap is picking The Mousetrap, which is the fictional play staged inside Hamlet rather than a real Elizabethan model.",
        guideRef: "context",
      },
      {
        id: "ham-mcq-p5-q04",
        extract: "So excellent a king; that was, to this,\nHyperion to a satyr;",
        question: "What contrast does Hamlet create in his Act 1 Scene 2 soliloquy by comparing his father and Claudius to 'Hyperion' and a 'satyr'?",
        options: [
          "He portrays both brothers as heroic warriors who ruled Denmark equally well",
          "He elevates his father as a radiant sun-god while degrading Claudius as a lustful half-goat creature",
          "He praises Claudius for bringing warmth to Denmark after his father's harsh reign",
          "He compares his father to a biblical serpent and Claudius to a watchful court adviser",
        ],
        answerIndex: 1,
        hint: "Think about the mythological figures: one represents light and majesty, the other represents crude appetite.",
        explanation:
          "Hyperion is the Greek sun-god and a satyr is a lustful half-man, half-goat creature, so the allusion reveals Hamlet's reverence for his father and physical disgust at Claudius. A common misconception is linking the serpent image to old King Hamlet, when in fact the Ghost later calls Claudius the serpent.",
        guideRef: "soliloquies",
      },
      {
        id: "ham-mcq-p5-q05",
        question: "In Act 1 Scene 2, Hamlet insists his black clothes are merely 'the trappings and the suits of woe' while real grief 'passeth show'. What irony emerges soon afterwards?",
        options: [
          "Despite despising outward pretence at court, Hamlet soon adopts his own performance by pretending to be mad",
          "Hamlet immediately discards his mourning clothes to win Claudius's approval at the wedding feast",
          "Hamlet confesses to Horatio that he was only acting depressed to test his mother's loyalty",
          "Hamlet refuses to use theatrical trickery or disguise at any point for the rest of the play",
        ],
        answerIndex: 0,
        hint: "Compare Hamlet's hatred of false appearances in 1.2 with the disguise he announces at the end of Act 1.",
        explanation:
          "Hamlet begins as the most honest voice at Elsinore, rejecting empty outward 'show', yet after meeting the Ghost he decides to put on an 'antic disposition'. Many students miss this irony and assume Hamlet rejects all pretence throughout the entire play, forgetting both his feigned madness and The Mousetrap.",
        guideRef: "appearance-reality",
      },
      {
        id: "ham-mcq-p5-q06",
        extract: "the whole ear of Denmark\nIs by a forged process of my death\nRankly abused",
        question: "How does Shakespeare extend the motif of poison beyond the literal murder of old King Hamlet?",
        options: [
          "Claudius poisons Elsinore's wells to stop Fortinbras's soldiers from marching through Denmark",
          "Marcellus warns the other guards that the castle battlements are filled with toxic fumes",
          "Just as Claudius poured poison into the old king's ear, his false cover story infects the whole nation with lies",
          "Hamlet spreads poisoned gossip about Polonius to turn the Danish court against Ophelia",
        ],
        answerIndex: 2,
        hint: "Notice the bodily image repeated in 'the whole ear of Denmark' and link it to how the king died.",
        explanation:
          "Shakespeare turns poison into a motif for deception: Claudius murdered the king through his ear, and his fabricated story about a snakebite 'Rankly abused' the ears of the entire kingdom. Students often treat poison purely as a literal plot device and miss how lies themselves act as corruption.",
        guideRef: "corruption-mortality",
      },
      {
        id: "ham-mcq-p5-q07",
        extract: "GHOST: The serpent that did sting thy father's life\nNow wears his crown.",
        question: "How does the Ghost's metaphor of the 'serpent' sharpen the theme of appearance versus reality?",
        options: [
          "It confirms the court's rumour that a real venomous snake slipped into the royal orchard",
          "It implies that Polonius plotted the poisoning before secretly handing the throne to Claudius",
          "It warns Hamlet that the Ghost itself may be an evil demon wearing his father's armour",
          "It overturns the official snakebite story to reveal that the hidden predator now sits visibly on the throne",
        ],
        answerIndex: 3,
        hint: "Contrast the public story given to Denmark with the figure who is now wearing royal splendour.",
        explanation:
          "The Ghost repurposes the cover story of a snakebite into a metaphor evoking the devil in Eden, exposing the shocking gap between Claudius's royal appearance and his murderous reality. A common error is taking the serpent literally as a real snake rather than seeing it as a metaphor for Claudius.",
        guideRef: "appearance-reality",
      },
      {
        id: "ham-mcq-p5-q08",
        question: "How does a dramatic monologue differ from both a soliloquy and an aside?",
        options: [
          "A monologue is whispered privately to the audience while the rest of the stage is completely empty",
          "A monologue is a long speech addressed to other characters on stage, whereas a soliloquy is spoken alone and an aside is brief",
          "A monologue is always written in rhyming couplets, whereas soliloquies and asides are always spoken in prose",
          "A monologue is reserved exclusively for villains like Claudius, whereas only tragic heroes speak soliloquies",
        ],
        answerIndex: 1,
        hint: "Check both the length of the speech and whether other characters on stage are meant to hear it.",
        explanation:
          "A monologue is an extended speech delivered to other characters on stage, unlike a soliloquy (private thoughts spoken alone) or an aside (a short remark unheard by other characters). A classic exam slip is labelling every long speech—such as 'What a piece of work is a man!'—a soliloquy even when listeners are present.",
        guideRef: "soliloquies",
      },
      {
        id: "ham-mcq-p5-q09",
        question: "Which set of details provides the strongest evidence that Hamlet's madness begins as a calculated act?",
        options: [
          "He shouts 'Get thee to a nunnery' at Ophelia and leaps wildly into her open grave in Act 5",
          "He stabs straight through the tapestry in his mother's closet without checking who is hiding there",
          "He tells Horatio his plan, remarks he is 'but mad north-north-west', and aims sharp insults at Polonius",
          "He sings fractured songs to the court and hands out rosemary and pansies with symbolic meanings",
        ],
        answerIndex: 2,
        hint: "Look for moments that reveal self-awareness, forward planning and controlled wit.",
        explanation:
          "Telling Horatio beforehand, claiming he is only mad in one compass direction ('north-north-west'), and mocking Polonius with clever wordplay all show conscious control. Students often confuse evidence of genuine instability—like killing Polonius on impulse or Ophelia's flower scene—with evidence of feigned madness.",
        guideRef: "madness-and-women",
      },
      {
        id: "ham-mcq-p5-q10",
        question: "Why is the popular image of Hamlet holding Yorick's skull while speaking 'To be, or not to be' factually incorrect?",
        options: [
          "'To be, or not to be' takes place in Act 3 Scene 1 with no skull, whereas Yorick's skull appears in the graveyard in Act 5 Scene 1",
          "Hamlet never touches a skull on stage; Horatio is the only character who speaks to Yorick's remains",
          "'To be, or not to be' is spoken in Act 1 Scene 2 immediately after Hamlet's father is buried",
          "Yorick is still alive as the court jester in Act 3 and only dies during the final duel in Act 5",
        ],
        answerIndex: 0,
        hint: "Separate the famous Act 3 soliloquy inside the castle from the Act 5 scene with the gravediggers.",
        explanation:
          "Posters and cartoons often merge the play's two most iconic moments, misleading students into putting them in the same scene. In Shakespeare's text, 'To be, or not to be' occurs in Act 3 Scene 1 before Hamlet meets Ophelia, while Yorick's skull appears two acts later in Act 5 Scene 1.",
        guideRef: "to-be-or-not-to-be",
      },
      {
        id: "ham-mcq-p5-q11",
        extract: "For who would bear the whips and scorns of time,\nThe oppressor's wrong, the proud man's contumely,\nThe pangs of despised love, the law's delay,",
        question: "What is the primary effect of Shakespeare's use of listing in these lines from 'To be, or not to be'?",
        options: [
          "It proves that Hamlet is troubled solely by Ophelia's refusal to see him",
          "It creates a lively, humorous pace to lighten the mood before the players perform",
          "It shows that Denmark's legal courts have already put Claudius on trial for regicide",
          "It piles up a relentless catalogue of worldly injustices so that enduring life feels crushing",
        ],
        answerIndex: 3,
        hint: "Notice how each new hardship adds weight onto the previous one without pause.",
        explanation:
          "Listing grievance after grievance—cruel tyrants, arrogant insults, rejected love and slow justice—creates a cumulative weight that makes human suffering feel unbearable. A common trap is reducing the entire list to Hamlet's heartbreak over Ophelia, which ignores how broad and universal his catalogue is.",
        guideRef: "to-be-or-not-to-be",
      },
      {
        id: "ham-mcq-p5-q12",
        question: "Why is Act 3 regarded as the major turning point in the five-act structure of Hamlet?",
        options: [
          "The Ghost first appears to the guards and reveals that Claudius poisoned old King Hamlet",
          "The Mousetrap confirms Claudius's guilt, Hamlet spares him at prayer, and Hamlet fatally stabs Polonius",
          "Claudius and Laertes secretly arrange the sharpened, poisoned sword and poisoned drink for the duel",
          "Hamlet returns from sea, reflects on Yorick's skull, and gives his dying voice to Fortinbras",
        ],
        answerIndex: 1,
        hint: "Think about the middle act in which Hamlet tests the king and makes his fateful mistake in Gertrude's closet.",
        explanation:
          "Act 3 pivots the entire tragedy: Claudius storms out of The Mousetrap, Hamlet misses his chance to kill him in the prayer scene, and his rash murder of Polonius unleashes the catastrophe. Students often confuse the Act 1 Ghost revelation or the Act 4 duel conspiracy with the structural turning point.",
        guideRef: "plot-overview",
      },
      {
        id: "ham-mcq-p5-q13",
        question: "In the Elsinore character web, why does Polonius's death widen the tragedy far beyond the royal family?",
        options: [
          "Polonius was the uncle of Prince Fortinbras, provoking Norway to launch an immediate invasion",
          "Polonius was the only eyewitness who had watched Claudius pour poison in the royal orchard",
          "Polonius had been secretly training Horatio to replace Claudius as the next Danish king",
          "Polonius is the father of both Ophelia and Laertes, so killing him shatters their family too",
        ],
        answerIndex: 3,
        hint: "Look closely at Polonius's two children and what happens to each of them in Acts 4 and 5.",
        explanation:
          "Because Polonius is father to Ophelia and Laertes, Hamlet's mistake triggers Ophelia's madness and drowning while turning Laertes into Hamlet's deadly rival. Students sometimes forget the family ties linking Polonius's household to the royal plot and mistakenly tie Polonius to Norway or the orchard murder.",
        guideRef: "characters",
      },
      {
        id: "ham-mcq-p5-q14",
        question: "What event in Act 4 Scene 4 triggers Hamlet's self-critical soliloquy 'How all occasions do inform against me, / And spur my dull revenge!'?",
        options: [
          "He watches Fortinbras's army marching to fight over 'a little patch of ground' and feels shamed by their decisiveness",
          "He overhears Gertrude admitting to Claudius that she helped conceal old King Hamlet's murder",
          "He discovers Ophelia's drowned body beside the willow brook before sailing for England",
          "He sees Claudius abruptly halt The Mousetrap and rush out of the court hall",
        ],
        answerIndex: 0,
        hint: "Think about which Norwegian foil crosses Hamlet's path on the way to England.",
        explanation:
          "Seeing Fortinbras lead thousands of soldiers over a worthless strip of land forces Hamlet to confront his own inaction despite having far greater cause for revenge. A frequent mix-up is placing this soliloquy straight after The Mousetrap in Act 3 instead of during Hamlet's journey in Act 4 Scene 4.",
        guideRef: "revenge-and-delay",
      },
      {
        id: "ham-mcq-p5-q15",
        extract: "CLAUDIUS: There's such divinity doth hedge a king",
        question: "Why is Claudius's appeal to the divine right of kings when Laertes storms the palace in Act 4 Scene 5 deeply ironic?",
        options: [
          "Elizabethan audiences did not believe monarchs had any connection to God's will",
          "Laertes is actually defending Claudius against an attack by Fortinbras's Norwegian army",
          "Claudius claims God protects anointed kings even though he gained the crown by committing regicide himself",
          "Claudius has not yet been crowned King of Denmark when Laertes confronts him",
        ],
        answerIndex: 2,
        hint: "Remember how Claudius obtained the throne he now claims is protected by heaven.",
        explanation:
          "Under the divine right of kings, regicide was a grave sin against God, so Claudius cynically hides behind the very sacred protection he violated when he murdered old King Hamlet. A common mistake is thinking Elizabethans rejected divine right, when in reality that belief is what gives Claudius's hypocrisy its sting.",
        guideRef: "context",
      },
      {
        id: "ham-mcq-p5-q16",
        extract: "LAERTES: To hell, allegiance!",
        question: "How does Laertes's reaction to his father's murder contrast with Hamlet's response to the Ghost's command?",
        options: [
          "Laertes patiently gathers proof through a court performance, whereas Hamlet strikes without waiting",
          "Laertes instantly rejects loyalty and seeks violent revenge, whereas Hamlet doubts, tests and delays",
          "Laertes refuses to harm anyone inside a sacred building, whereas Hamlet kills Claudius while he prays",
          "Laertes leaves Denmark for Wittenberg to reflect, whereas Hamlet raises an army against Claudius",
        ],
        answerIndex: 1,
        hint: "Compare what each son does immediately after hearing his father has been killed.",
        explanation:
          "Laertes bursts into Elsinore swearing 'To hell, allegiance!' and ready to kill without hesitation, serving as a sharp foil to Hamlet's careful testing and long delay. Students sometimes reverse the two characters' attitudes to sacred ground, forgetting it is Hamlet who spares Claudius at prayer.",
        guideRef: "revenge-and-delay",
      },
      {
        id: "ham-mcq-p5-q17",
        question: "How does Shakespeare use Ophelia's breakdown in Act 4 as a foil to Hamlet's 'antic disposition'?",
        options: [
          "Ophelia's madness is helpless and undeniably genuine, throwing Hamlet's chosen, witty performance into sharp contrast",
          "Ophelia fakes madness to expose Claudius's guilt, whereas Hamlet refuses to pretend to be unwell",
          "Ophelia recovers her reason before Act 5, whereas Hamlet stays completely insane until he dies",
          "Ophelia's madness drives her to attack Claudius, whereas Hamlet never harms anyone impulsively",
        ],
        answerIndex: 0,
        hint: "Compare who chooses to act strangely and who genuinely loses control from grief.",
        explanation:
          "Ophelia's grief-stricken songs and flower-giving reveal real, powerless madness, contrasting with Hamlet's controlled 'antic disposition'—at least at first. Claiming that Ophelia is faking her madness is a classic misconception that misses how Shakespeare contrasts the two characters.",
        guideRef: "madness-and-women",
      },
      {
        id: "ham-mcq-p5-q18",
        question: "How does Hamlet escape Claudius's Act 4 plot to have him executed upon reaching England?",
        options: [
          "Horatio intercepts the royal ship in port and destroys Claudius's sealed orders",
          "Gertrude secretly swaps Claudius's letters for a royal pardon before Hamlet sails",
          "Fortinbras captures the vessel at sea and escorts Hamlet safely back to Elsinore",
          "Hamlet escapes via pirates during the voyage and makes his way back to Denmark",
        ],
        answerIndex: 3,
        hint: "Recall the unexpected sea encounter mentioned in the Act 5 plot overview.",
        explanation:
          "During the voyage to England, Hamlet escapes via pirates and returns to Denmark in Act 5, while Rosencrantz and Guildenstern are sent to their deaths instead. Students often guess that loyal Horatio or Gertrude rescued him because the pirate episode happens offstage and is easy to overlook.",
        guideRef: "plot-overview",
      },
      {
        id: "ham-mcq-p5-q19",
        question: "Which option accurately quotes Hamlet's famous exclamation upon holding the court jester's skull in Act 5 Scene 1?",
        options: [
          "'Alas, poor Yorick! I knew him well.'",
          "'Alas, poor Yorick! I knew him, Horatio'",
          "'Alas, poor Yorick! To be, or not to be'",
          "'Alas, poor Yorick! Something is rotten in Denmark'",
        ],
        answerIndex: 1,
        hint: "Check who is standing right beside Hamlet in the graveyard listening to him speak.",
        explanation:
          "Hamlet actually says 'Alas, poor Yorick! I knew him, Horatio', addressing his loyal friend directly. 'I knew him well' is one of the most widespread misquotations in English literature and a classic exam trap to avoid.",
        guideRef: "corruption-mortality",
      },
      {
        id: "ham-mcq-p5-q20",
        question: "How does the final fencing match in Act 5 bring the theme of appearance versus reality to a deadly climax?",
        options: [
          "Hamlet disguises himself as a Norwegian soldier so Claudius will not recognise him",
          "The travelling players return to stage the duel as a harmless theatrical illusion",
          "What looks like a friendly courtly sport is secretly a murder plot with a poisoned blade and cup",
          "Claudius pretends to collapse from poison so he can flee to England with the crown",
        ],
        answerIndex: 2,
        hint: "Contrast what the court audience believes they are watching with what Claudius and Laertes planned in Act 4.",
        explanation:
          "Claudius and Laertes dress up an assassination as a 'friendly' fencing match, hiding a sharpened, poisoned foil and a poisoned drink behind courtly hospitality. Thinking the players return confuses the Act 5 catastrophe with the Act 3 Mousetrap.",
        guideRef: "appearance-reality",
      },
    ],
  },
  {
    id: "ham-mcq-p6",
    title: "MCQ Paper 6",
    questions: [
      {
        id: "ham-mcq-p6-q01",
        question: "Why do modern printed editions of Hamlet sometimes differ slightly in wording and line numbers?",
        options: [
          "Elizabethan actors never used written scripts and improvised every line at the Globe",
          "The play survives in three different early printed versions: two Quartos and the 1623 First Folio",
          "Richard Burbage translated the play from Danish and lost the original Act 3 pages",
          "Elizabethan censorship laws forced Shakespeare to rewrite the ending for every performance",
        ],
        answerIndex: 1,
        hint: "Remember the early printed formats in which Shakespeare's plays have come down to us.",
        explanation:
          "Hamlet exists in three distinct early printed texts—two Quartos and the 1623 First Folio—so editors have to make choices between variants. A common myth is that Elizabethan actors improvised Shakespeare's dialogue without written scripts.",
        guideRef: "context",
      },
      {
        id: "ham-mcq-p6-q02",
        extract: "Let me not think on't—Frailty, thy name is woman!—",
        question: "What does Shakespeare's use of dashes and broken syntax reveal about Hamlet in this moment from Act 1 Scene 2?",
        options: [
          "That Hamlet is already putting on his 'antic disposition' to confuse listening spies",
          "That Claudius has just walked back into the hall and interrupted Hamlet's speech",
          "That Hamlet is calmly and logically weighing every side of his mother's remarriage",
          "That Hamlet's thoughts are racing and breaking off because his grief and disgust overwhelm him",
        ],
        answerIndex: 3,
        hint: "Notice how Hamlet tries to stop himself thinking, then bursts out anyway mid-sentence.",
        explanation:
          "The dashes break the sentence apart, mirroring a mind too distressed to finish its thoughts smoothly before erupting into an unfair judgement on all women. A frequent misconception is attributing this agitation to Hamlet's feigned madness, even though he does not invent his 'antic disposition' until after meeting the Ghost in Act 1 Scene 5.",
        guideRef: "soliloquies",
      },
      {
        id: "ham-mcq-p6-q03",
        extract: "But break, my heart; for I must hold my tongue.",
        question: "Why is the closing line of Hamlet's Act 1 Scene 2 soliloquy crucial for understanding why Shakespeare gives him so many soliloquies?",
        options: [
          "Because Hamlet must hide his true feelings in public at court, soliloquies are the one place he can speak freely",
          "Because Hamlet vows never to speak aloud to another character again until Act 5",
          "Because Hamlet has already seen the Ghost and promised Horatio never to mention the murder",
          "Because Hamlet spots Polonius listening behind a tapestry and decides to stay quiet",
        ],
        answerIndex: 0,
        hint: "Compare what Hamlet can say in front of Claudius and Gertrude with what he can share when alone.",
        explanation:
          "Trapped in Claudius's court where he must 'hold my tongue', Hamlet needs soliloquies to voice his real grief and thoughts directly to the audience. Students often misplace the timeline and think he is keeping the Ghost's secret here, when he has not even heard about the Ghost yet.",
        guideRef: "soliloquies",
      },
      {
        id: "ham-mcq-p6-q04",
        question: "In literary analysis of Hamlet, what does the term 'foil' mean?",
        options: [
          "A blunted fencing sword used for courtly sport in the final scene",
          "A hidden eavesdropper who listens behind a tapestry to gather court secrets",
          "A character whose contrast with another highlights that character's qualities",
          "A supernatural messenger who delivers a command from purgatory",
        ],
        answerIndex: 2,
        hint: "Think about how Laertes and Fortinbras help the audience see Hamlet's hesitation more clearly.",
        explanation:
          "In drama, a foil is a character whose contrasting traits highlight another character's qualities—just as swift, decisive Laertes and Fortinbras highlight Hamlet's delay. Because Hamlet includes a fencing match, students often fall for the literal weapon meaning of 'foil' instead of the literary term.",
        guideRef: "characters",
      },
      {
        id: "ham-mcq-p6-q05",
        question: "How did Prince Fortinbras's father die before the opening of Hamlet?",
        options: [
          "He was killed in single combat by old King Hamlet",
          "He was poisoned in his orchard by Claudius's spies",
          "He was fatally wounded in a fencing match against Laertes",
          "He was executed in England after a dispute over royal letters",
        ],
        answerIndex: 0,
        hint: "Remember why Fortinbras, like Hamlet and Laertes, is a son seeking to restore his dead father's honour.",
        explanation:
          "Old King Hamlet killed Fortinbras's father in single combat, making young Fortinbras a third grieving son and a foil to Hamlet. A common slip is blaming Claudius for killing Fortinbras's father, which confuses Norway's backstory with the orchard murder of old King Hamlet.",
        guideRef: "characters",
      },
      {
        id: "ham-mcq-p6-q06",
        question: "How would the meaning of 'To be, or not to be' shift if a director had Hamlet notice Claudius and Polonius hiding before he begins?",
        options: [
          "It would turn the speech into a direct conversation between Hamlet and the Ghost",
          "It would shift from a private soliloquy into a deliberate performance aimed at his eavesdroppers",
          "It would prove that Claudius has already confessed his guilt to Polonius",
          "It would show that Hamlet has decided to forgive Claudius and return to Wittenberg",
        ],
        answerIndex: 1,
        hint: "Ask yourself whether a speech is still an unguarded soliloquy if the speaker knows spies are listening.",
        explanation:
          "A true soliloquy exposes private thoughts when a character believes they are alone; if Hamlet spots the spies, his words become calculated theatre to unsettle or mislead them. Students often assume Shakespeare's stage text locks a scene into one fixed staging, forgetting how performance choices reshape meaning.",
        guideRef: "to-be-or-not-to-be",
      },
      {
        id: "ham-mcq-p6-q07",
        question: "Beyond obeying her father's order to reject Hamlet, how is Ophelia used by the men at Elsinore in Act 3 Scene 1?",
        options: [
          "Laertes orders her to carry secret letters sending Hamlet to his death in England",
          "Horatio asks her to act the queen's role inside The Mousetrap performance",
          "Fortinbras holds her captive to force Claudius to surrender Danish territory",
          "Claudius and Polonius place her as bait so they can spy on Hamlet's reaction",
        ],
        answerIndex: 3,
        hint: "Think about what happens immediately after Hamlet finishes 'To be, or not to be'.",
        explanation:
          "Polonius and Claudius position Ophelia in Hamlet's path while they hide nearby, treating her as a tool to test Polonius's theory—illustrating how little control women hold in Elsinore. Confusing her with the voyage to England mixes up Ophelia's role with that of Rosencrantz and Guildenstern.",
        guideRef: "madness-and-women",
      },
      {
        id: "ham-mcq-p6-q08",
        extract: "And enterprises of great pith and moment\nWith this regard their currents turn awry,\nAnd lose the name of action.",
        question: "What does the image of 'enterprises' whose 'currents turn awry' suggest at the end of 'To be, or not to be'?",
        options: [
          "Ambitious plans always succeed better when delayed until every risk is removed",
          "Hamlet is warning Horatio that strong sea tides will wreck the ship to England",
          "Bold, weighty plans are like rivers diverted off course by anxious thought until they cease to be action",
          "Fortinbras's troops have abandoned their campaign because Denmark's rivers are flooded",
        ],
        answerIndex: 2,
        hint: "Picture a flowing stream deflected from its path, then connect 'this regard' to anxious thinking.",
        explanation:
          "Hamlet compares weighty plans ('enterprises of great pith and moment') to flowing water pushed off track by fearful reflection ('this regard'), linking the speech directly to his own delay. Reading 'currents' literally as sea tides or flooded rivers misses the metaphor for stalled determination.",
        guideRef: "to-be-or-not-to-be",
      },
      {
        id: "ham-mcq-p6-q09",
        question: "Why is Hamlet's staging of The Mousetrap a striking twist on the theme of appearance versus reality?",
        options: [
          "In a court full of dishonest masks, Hamlet uses an artificial play—metatheatre—to force the hidden truth into the open",
          "Hamlet hides real daggers inside the stage props so the actors will kill Claudius mid-performance",
          "The travelling players were secret witnesses to the orchard murder and testify against Claudius",
          "Hamlet stages a light-hearted comedy hoping Claudius will relax and confess voluntarily",
        ],
        answerIndex: 0,
        hint: "Think about the paradox of using fiction to catch a real criminal.",
        explanation:
          "Through metatheatre—theatre drawing attention to itself as theatre—Hamlet turns make-believe into a mirror that exposes Claudius's real guilt while reminding Shakespeare's audience that they too are watching actors pretend. Assuming the players witnessed the murder or carried real weapons mistakes the trap for an ambush.",
        guideRef: "appearance-reality",
      },
      {
        id: "ham-mcq-p6-q10",
        extract: "CLAUDIUS: My stronger guilt defeats my strong intent;",
        question: "What does Claudius's private admission in Act 3 Scene 3 reveal behind his polished public image?",
        options: [
          "That he feels zero conscience and only kneels to mock religious believers",
          "That he plans to step down from the throne and confess to Gertrude the next day",
          "That he is torn between genuine guilt and his refusal to surrender what the murder won him",
          "That he knows Hamlet is standing behind him and is pretending to pray to survive",
        ],
        answerIndex: 2,
        hint: "Notice the balanced struggle between 'stronger guilt' and 'strong intent' in this private soliloquy.",
        explanation:
          "Claudius is no shallow cartoon villain: alone, he honestly recognises his 'bosom black as death' and wants to pray, yet cannot repent while clinging to his crown and queen. Thinking he knows Hamlet is behind him destroys the scene's dramatic irony, because Claudius believes he is completely alone.",
        guideRef: "appearance-reality",
      },
      {
        id: "ham-mcq-p6-q11",
        question: "Looking across all five acts, why is Hamlet's killing of Polonius in Act 3 especially ironic?",
        options: [
          "Polonius had secretly promised to help Hamlet expose Claudius to the Danish court",
          "The Ghost had specifically ordered Hamlet to kill Claudius's adviser before attacking the king",
          "Hamlet had already killed Claudius in the prayer scene moments before entering Gertrude's closet",
          "The only person Hamlet kills with his own hand before Act 5 is the wrong man, showing rash action backfires",
        ],
        answerIndex: 3,
        hint: "Compare Hamlet's careful hesitation elsewhere with the result of his one impulsive strike.",
        explanation:
          "When Hamlet finally acts without stopping to think, he kills Polonius instead of Claudius—unleashing the chain that destroys Ophelia, Laertes and Gertrude. Students often assume the play argues that fast action is always superior to thought, overlooking how catastrophic Hamlet's one impulsive act proves to be.",
        guideRef: "plot-overview",
      },
      {
        id: "ham-mcq-p6-q12",
        question: "Which sequence of Act 4 events unfolds as a direct consequence of Hamlet stabbing Polonius?",
        options: [
          "Claudius cancels the royal marriage, confesses to Gertrude, and calls Fortinbras to Elsinore",
          "Claudius sends Hamlet to England with secret death letters, Ophelia goes mad and drowns, and Laertes plots revenge",
          "Travelling actors arrive at Elsinore, Hamlet writes extra lines for their play, and Claudius storms out",
          "Horatio flees back to Wittenberg, Marcellus arrests Claudius, and Polonius's ghost appears on the walls",
        ],
        answerIndex: 1,
        hint: "Trace how Claudius, Ophelia and Laertes each react during Act 4.",
        explanation:
          "Polonius's death triggers Act 4's domino effect: Claudius dispatches Hamlet to England to be executed, Ophelia loses her mind and drowns, and furious Laertes returns from Paris to conspire with Claudius. Mixing in the travelling actors confuses Act 4 with Act 2.",
        guideRef: "plot-overview",
      },
      {
        id: "ham-mcq-p6-q13",
        extract: "CLAUDIUS: Revenge should have no bounds.",
        question: "Why does Claudius tell Laertes 'Revenge should have no bounds' in Act 4 Scene 7?",
        options: [
          "He cynically fuels Laertes's limitless fury so he can use him as a weapon to eliminate Hamlet",
          "He genuinely believes vengeance is noble and regrets murdering old King Hamlet",
          "He is reminding Laertes to obey the strict honour code of a friendly fencing contest",
          "He is repeating Polonius's final advice to persuade Laertes to spare Hamlet's life",
        ],
        answerIndex: 0,
        hint: "Remember who really benefits if Laertes agrees to fight Hamlet with an unblunted, poisoned blade.",
        explanation:
          "Claudius is a skilled political manipulator: by praising boundless revenge, he pushes reckless Laertes into a treacherous murder plot that keeps Claudius's own hands clean in public. Taking Claudius's words at face value as sincere moral advice ignores his constant scheming.",
        guideRef: "revenge-and-delay",
      },
      {
        id: "ham-mcq-p6-q14",
        question: "How does Laertes's fate in Act 5 complicate the argument that quick action is always better than Hamlet's delay?",
        options: [
          "Laertes arrives too late from Paris and misses the duel altogether",
          "Laertes's swift aggression saves Ophelia and wins him the Danish crown",
          "Laertes is arrested by Horatio before he can draw his sword in court",
          "Laertes's hot-headed speed lets Claudius manipulate him, and he dies by his own poisoned blade",
        ],
        answerIndex: 3,
        hint: "Think about who actually controls Laertes's anger and what weapon kills him in the duel.",
        explanation:
          "Although Laertes acts without Hamlet's agonising hesitation, his blind rage makes him Claudius's puppet and leads to his own death by the poisoned foil he helped prepare. Seeing Laertes simply as a successful role model overlooks how Shakespeare critiques pure impulse alongside pure over-thinking.",
        guideRef: "revenge-and-delay",
      },
      {
        id: "ham-mcq-p6-q15",
        question: "What happens to Rosencrantz and Guildenstern after Claudius sends them to accompany Hamlet to England?",
        options: [
          "They realise Claudius is a murderer and return to Elsinore to testify for Hamlet",
          "They are accidentally stabbed behind the tapestry in Gertrude's closet",
          "Hamlet turns the tables and sends them to their deaths in England",
          "They drown trying to rescue Ophelia before the ship leaves Denmark",
        ],
        answerIndex: 2,
        hint: "Check the character summary for how Hamlet deals with his spying school friends.",
        explanation:
          "After discovering Claudius's plot, Hamlet sends his treacherous old school friends Rosencrantz and Guildenstern to their deaths in England, showing that Hamlet can be ruthlessly decisive when cornered. Students sometimes assume they survive or reconcile with Hamlet because their deaths occur offstage.",
        guideRef: "characters",
      },
      {
        id: "ham-mcq-p6-q16",
        question: "How does the play leave Gertrude's involvement in old King Hamlet's murder?",
        options: [
          "The Ghost states clearly that Gertrude poured the poison into her husband's ear",
          "It is deliberately left open: she is never shown plotting, and the Ghost tells Hamlet to 'Leave her to heaven'",
          "Gertrude admits to Ophelia in Act 4 that she helped Claudius seize the crown",
          "Claudius confesses in Act 3 Scene 3 that Gertrude forced him to kill his brother",
        ],
        answerIndex: 1,
        hint: "Check what the play actually shows Gertrude doing rather than what Hamlet bitterly suspects.",
        explanation:
          "Shakespeare never confirms whether Gertrude knew about the murder: she does not scheme on stage, seems stunned in the closet scene, and the Ghost commands Hamlet to 'Leave her to heaven'. Assuming Gertrude definitely helped kill her husband is a major misconception driven by Hamlet's harsh anger towards her.",
        guideRef: "madness-and-women",
      },
      {
        id: "ham-mcq-p6-q17",
        extract: "Where be your gibes now? your gambols? your songs? your flashes of merriment, that were wont to set the table on a roar? Not one now, to mock your own grinning?",
        question: "By contrasting Yorick's lively humour with his silent skull—and reflecting that Alexander the Great returned to dust—what truth about mortality does Hamlet reach?",
        options: [
          "Only lowly court jesters fade away, while great kings and generals remain untouched by decay",
          "Hamlet suspects the gravediggers murdered Yorick to steal royal treasure",
          "Hamlet decides that jokes and songs are shameful distractions that Horatio must avoid",
          "Death is the great leveller that reduces kings, conquerors, jesters and beggars to the same dust",
        ],
        answerIndex: 3,
        hint: "Put Yorick the court jester beside Alexander the Great: what do they share in the earth?",
        explanation:
          "Holding Yorick's skull forces Hamlet to see mortality physically: wit, fame and royal power vanish equally, leaving emperors and jesters alike as bone and dust. Thinking great rulers escape decay misses the entire levelling point of the graveyard scene.",
        guideRef: "corruption-mortality",
      },
      {
        id: "ham-mcq-p6-q18",
        question: "Why is Hamlet's dying line, 'The rest is silence', an especially fitting conclusion for his character?",
        options: [
          "It closes the life of the play's relentless talker and thinker with the one experience he cannot put into words",
          "Hamlet has barely spoken throughout the play until he confronts Claudius in Act 5",
          "Hamlet is commanding Horatio to hide the truth of Claudius's murder from Denmark forever",
          "Hamlet finally concludes that silence proves the Ghost was a lying demon",
        ],
        answerIndex: 0,
        hint: "Think about how Hamlet has filled Shakespeare's longest play with speeches, puns and soliloquies.",
        explanation:
          "Throughout Shakespeare's longest play, Hamlet endlessly analyses everything in words, so ending on 'The rest is silence' marks the final halt of speech and over-thinking. Claiming he wants Horatio to stay silent contradicts his dying plea to 'tell my story'.",
        guideRef: "corruption-mortality",
      },
      {
        id: "ham-mcq-p6-q19",
        question: "Why does the guide challenge the claim that Hamlet is 'simply a coward who cannot make up his mind'?",
        options: [
          "Because Hamlet kills Claudius straight after the Mousetrap proves the Ghost's story true in Act 3",
          "Because Hamlet takes real risks and delays due to doubt, religious fear, moral disgust and over-thinking",
          "Because Hamlet never judges himself harshly or calls himself a coward in any of his major soliloquies",
          "Because Elizabethan revenge tragedy conventions forbade any protagonist from taking action before Act 5",
        ],
        answerIndex: 1,
        hint: "Weigh Hamlet's risky actions against his own harsh self-criticism and the real reasons behind his pause.",
        explanation:
          "Calling Hamlet a coward echoes his own bitter self-judgement rather than the whole play: he boldly follows a terrifying Ghost, confronts Claudius via The Mousetrap, and delays due to doubt, religious fear, grief and over-thinking. Saying he kills Claudius straight after the play is a classic plot mistake.",
        guideRef: "revenge-and-delay",
      },
      {
        id: "ham-mcq-p6-q20",
        question: "Which sentence integrates Elizabethan historical context MOST effectively into an analytical paragraph on Hamlet?",
        options: [
          "In Elizabethan times, people believed in ghosts, purgatory and the divine right of kings, which were very important ideas in 1600.",
          "Shakespeare wrote Hamlet between 1599 and 1601 for Richard Burbage at the Globe Theatre, which proves Hamlet is a brave prince.",
          "Because Elizabethan Protestants feared apparitions could be demons, Hamlet's doubt that the Ghost 'May be the devil' shows caution.",
          "Because Elizabethan Catholics believed in purgatory, Hamlet decides to stage a friendly fencing match against Laertes in Act 5.",
        ],
        answerIndex: 2,
        hint: "Look for a sentence that connects a historical belief directly to a specific quotation and an argument.",
        explanation:
          "Top analytical writing weaves context into a specific textual moment—linking Protestant suspicion of apparitions to Hamlet's words 'May be the devil' to explain his hesitation. Dropping in a general sentence like 'In Elizabethan times, people believed in ghosts' is a classic 'bolt-on context' mistake that earns few marks.",
        guideRef: "context",
      },
    ],
  },
];
