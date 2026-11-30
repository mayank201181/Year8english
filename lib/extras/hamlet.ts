import type { TopicExtras } from "../types";

// Engagement extras for Hamlet.
export const hamletExtras: TopicExtras = {
  interactive: "hamlet-mind",
  interactives: ["hamlet-mind", "connotation-zoom"],
  hook:
    "A prince is told by his father's ghost exactly who murdered him, and then waits almost the entire play before acting. Why would anyone hesitate when they know the truth, and could hesitating actually be the wise choice?",
  didYouKnow: [
    "Hamlet is Shakespeare's longest play, and Hamlet himself has around 1,500 lines, more than any other character Shakespeare wrote. An uncut performance can last about four hours.",
    "The play survives in three different early versions (the 1603 First Quarto, the 1604–05 Second Quarto and the 1623 First Folio). In the First Quarto the famous line reads 'To be, or not to be, I there's the point' ('I' being the old spelling of 'ay').",
    "Shakespeare's only son was called Hamnet, a name that was interchangeable with 'Hamlet' at the time. Hamnet died in 1596, aged 11, a few years before the play was written, though nobody knows for certain whether the two are connected.",
    "Elsinore is a real place: Kronborg Castle in Helsingør, Denmark. Hamlet has been performed in its courtyard many times.",
    "The pianist André Tchaikowsky left his skull to the Royal Shakespeare Company to be used in Hamlet. David Tennant held it as Yorick's skull in some performances of the RSC's 2008 production.",
    "Everyday phrases such as 'method in his madness', 'the lady doth protest too much', 'in my mind's eye' and 'to thine own self be true' all come from Hamlet, though some have been reshaped over time: Gertrude's line, in most editions, is 'The lady doth protest too much, methinks' (people usually move 'methinks' to the front), and Polonius says 'Though this be madness, yet there is method in't'.",
  ],
  experiments: [
    {
      title: "Perform 'To be, or not to be' three ways",
      emoji: "🎭",
      materials: [
        "The first five lines of 'To be, or not to be' (in the guide)",
        "A phone to record yourself, or a family audience",
        "A pen and paper to note reactions",
      ],
      steps: [
        "Read the lines once as if Hamlet is calmly thinking through a philosophy problem.",
        "Read them again as if he is on the edge of tears and barely holding together.",
        "Read them a third time as if he knows Claudius and Polonius are hiding and listening, so he is putting on a show.",
        "Play back the recordings (or ask your audience) and decide which version makes the most sense of the words 'Whether 'tis nobler in the mind to suffer'.",
        "Write two sentences explaining which reading you would choose for a production and why.",
      ],
      science:
        "Shakespeare's scripts contain very few stage directions, so actors and directors must make choices about tone, pace and who is listening. Trying different readings shows that interpretation is built from the words: pauses at the colons, the weight of 'suffer', the repetition of 'to sleep'. This is exactly the skill an analytical paragraph needs: showing how language can create more than one meaning.",
    },
    {
      title: "Map the rot: an imagery hunt",
      emoji: "🔍",
      materials: [
        "A copy of the play or the extracts in this topic",
        "Coloured highlighters or pencils",
        "A large sheet of paper",
      ],
      steps: [
        "Choose a colour for each image group: disease and rot, poison, gardens and weeds, smell.",
        "Highlight every example you can find in the extracts (start with 'unweeded garden', 'rotten', 'serpent', 'rank' and 'potent poison').",
        "Draw a timeline of Acts 1–5 across the sheet and place each image where it appears.",
        "Look at your timeline: where do the images cluster, and how do they change from metaphor (Act 1) to real poison (Act 5)?",
        "Write a one-sentence thesis about what the pattern shows, e.g. 'Shakespeare shows a secret crime spreading like an infection until it destroys the whole court.'",
      ],
      science:
        "Writers build meaning through patterns of images, not just single quotations. Tracking a motif across a whole text lets you write about development ('the imagery grows more literal as the play goes on'), which is one of the clearest markers of a top-band literature essay.",
    },
    {
      title: "Hold a family trial: who is to blame?",
      emoji: "⚖️",
      materials: [
        "Cards with the names Claudius, Hamlet, Gertrude, Polonius and Laertes",
        "The quotation bank from this topic",
        "Two or more family members or friends",
      ],
      steps: [
        "Explain the plot of Hamlet in under two minutes (practise using the five-act summary).",
        "Give each person a character to defend and one to prosecute.",
        "Each side has one minute to make its case, and must use at least one quotation from the quote bank.",
        "Let the 'jury' vote on who is most to blame for the deaths at the end.",
        "Write up the winning argument as a PEEL paragraph.",
      ],
      science:
        "Arguing a case out loud forces you to choose evidence, anticipate counter-arguments and reach a judgement, the same skills tested by 'How far do you agree?' essay questions and by the spoken analysis and public speaking tasks in Year 8.",
    },
  ],
  bonusDiagrams: [
    {
      title: "How the final scene's deaths happen",
      caption: "Claudius's two poisons (the sword and the cup) kill all four characters who die in the final scene, including Claudius himself.",
      svg: `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of the poisoned sword and poisoned cup and who each kills in the final scene"><rect x="10" y="10" width="140" height="36" rx="8" fill="#fee2e2" stroke="#dc2626"/><text x="80" y="33" font-size="12" text-anchor="middle" fill="#7f1d1d" font-weight="bold">Poisoned sword</text><rect x="190" y="10" width="140" height="36" rx="8" fill="#ede9fe" stroke="#7c3aed"/><text x="260" y="33" font-size="12" text-anchor="middle" fill="#4c1d95" font-weight="bold">Poisoned cup</text><line x1="50" y1="46" x2="45" y2="100" stroke="#dc2626" stroke-width="2"/><line x1="110" y1="46" x2="125" y2="100" stroke="#dc2626" stroke-width="2"/><line x1="215" y1="46" x2="200" y2="100" stroke="#7c3aed" stroke-width="2"/><line x1="300" y1="46" x2="290" y2="100" stroke="#7c3aed" stroke-width="2"/><rect x="5" y="100" width="80" height="28" rx="6" fill="#fff" stroke="#475569"/><text x="45" y="118" font-size="11" text-anchor="middle" fill="#1e293b">Hamlet</text><rect x="90" y="100" width="80" height="28" rx="6" fill="#fff" stroke="#475569"/><text x="130" y="118" font-size="11" text-anchor="middle" fill="#1e293b">Laertes</text><rect x="160" y="100" width="80" height="28" rx="6" fill="#fff" stroke="#475569"/><text x="200" y="118" font-size="11" text-anchor="middle" fill="#1e293b">Gertrude</text><rect x="250" y="100" width="80" height="28" rx="6" fill="#fff" stroke="#475569"/><text x="290" y="118" font-size="11" text-anchor="middle" fill="#1e293b">Claudius</text><text x="45" y="145" font-size="11" text-anchor="middle" fill="#7f1d1d">cut by Laertes</text><text x="130" y="145" font-size="11" text-anchor="middle" fill="#7f1d1d">cut by own blade</text><text x="200" y="145" font-size="11" text-anchor="middle" fill="#4c1d95">drinks to Hamlet</text><text x="290" y="145" font-size="11" text-anchor="middle" fill="#4c1d95">forced to drink</text><text x="200" y="175" font-size="11" text-anchor="middle" fill="#334155">Claudius is also stabbed with the sword</text></svg>`,
    },
  ],
};
