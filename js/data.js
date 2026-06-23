/*
 * data.js — SINGLE SOURCE OF TRUTH for "Which Way Is Time?"
 *
 * Honesty invariant: nothing is asserted on screen that is not represented here
 * and tied to at least one rated source. Contested claims are labelled as such.
 *
 * Confidence levels (per claim):
 *   'established' ✅  Well-supported: basic linguistic fact, or replicated / convergent evidence.
 *   'contested'  ⚠️  Real debate in the literature (e.g. failed replications).
 *   'thin'       🟡  Plausible and discussed, but evidence is limited / indirect.
 *   'gap'        ⛔  NOT established — shown honestly so we don't invent it.
 *
 * Source validity ratings:
 *   3 ★★★  Peer-reviewed primary with replication/convergent evidence, OR an uncontested linguistic/historical fact.
 *   2 ★★   Peer-reviewed but actively contested (e.g. has failed replications).
 *   1 ★    Popular science / expert-authored popular summary / encyclopaedic reference.
 *   0 ☆    Anecdotal / folkloric / non-academic (clearly marked).
 *
 * link.search === true means we link to a web search for the work rather than a
 * single canonical page we verified at build time — flagged transparently in the UI.
 */

const TIMEDATA = (() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // SOURCES
  // ---------------------------------------------------------------------------
  const SOURCES = [
    {
      id: "boroditsky2001",
      authors: "Boroditsky, L.",
      year: 2001,
      title: "Does Language Shape Thought? Mandarin and English Speakers’ Conceptions of Time",
      venue: "Cognitive Psychology 43(1), 1–22",
      type: "Peer-reviewed primary study",
      rating: 2,
      note: "The foundational study. The experiments are real and influential, but its central cognitive claim was challenged by several failed replications — hence ★★, not ★★★.",
      url: "https://www.sciencedirect.com/science/article/abs/pii/S0010028501907480",
    },
    {
      id: "bfm2011",
      authors: "Boroditsky, L., Fuhrman, O. & McCormick, K.",
      year: 2011,
      title: "Do English and Mandarin speakers think about time differently?",
      venue: "Cognition 118(1), 123–129",
      type: "Peer-reviewed primary study",
      rating: 2,
      note: "New tasks (not the 2001 priming paradigm) reporting that Mandarin speakers represent time vertically more than English speakers. The 'revival' evidence after the failed replications; itself part of an ongoing debate.",
      url: "https://www.sciencedirect.com/science/article/abs/pii/S0010027710002234",
    },
    {
      id: "chen2007",
      authors: "Chen, J.-Y.",
      year: 2007,
      title: "Do Chinese and English speakers think about time differently? Failure of replicating Boroditsky (2001)",
      venue: "Cognition 104(2), 427–436",
      type: "Peer-reviewed replication (failed)",
      rating: 3,
      note: "Four attempts failed to replicate Boroditsky (2001). Also reports that Mandarin uses horizontal (front/back) time metaphors MORE than vertical ones — a key corrective to the simple binary.",
      url: "https://pubmed.ncbi.nlm.nih.gov/17070793/",
    },
    {
      id: "januarykako2007",
      authors: "January, D. & Kako, E.",
      year: 2007,
      title: "Re-evaluating evidence for linguistic relativity: Reply to Boroditsky (2001)",
      venue: "Cognition 104(2), 417–426",
      type: "Peer-reviewed critique / failed replication",
      rating: 3,
      note: "Six experiments failed to reproduce the 2001 English-speaker priming results, questioning the original evidence base.",
      url: "https://www.google.com/search?q=January+Kako+2007+Re-evaluating+evidence+for+linguistic+relativity+Reply+to+Boroditsky+Cognition",
      search: true,
    },
    {
      id: "tse2008",
      authors: "Tse, C.-S. & Altarriba, J.",
      year: 2008,
      title: "Evidence against linguistic relativity in Chinese and English: A case study of spatial and temporal metaphors",
      venue: "Journal of Cognition and Culture 8(3–4)",
      type: "Peer-reviewed study (counter-evidence)",
      rating: 2,
      note: "Adds to the counter-evidence against a strong vertical-thought effect. Exact volume/pages worth re-checking against the publisher record.",
      url: "https://www.google.com/search?q=Tse+Altarriba+2008+Evidence+against+linguistic+relativity+Chinese+English+spatial+temporal+metaphors",
      search: true,
    },
    {
      id: "fuhrman3d2011",
      authors: "Fuhrman, O., McCormick, K., Chen, E., Jiang, H., Shu, D., Mao, S. & Boroditsky, L.",
      year: 2011,
      title: "How Linguistic and Cultural Forces Shape Conceptions of Time: English and Mandarin Time in 3D",
      venue: "Cognitive Science 35(7), 1305–1328",
      type: "Peer-reviewed primary study",
      rating: 2,
      note: "A 3D spatial-arrangement task: more Mandarin speakers than English speakers laid time out vertically. Convergent support, but within the same contested research programme.",
      url: "https://onlinelibrary.wiley.com/doi/10.1111/j.1551-6709.2011.01193.x",
    },
    {
      id: "xiao2018",
      authors: "Xiao, C., Zhao, M. & Chen, L.",
      year: 2018,
      title: "Both Earlier Times and the Future Are “Front”: The Distinction Between Time- and Ego-Reference-Points in Mandarin Speakers’ Temporal Representation",
      venue: "Cognitive Science 42(3)",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Shows Mandarin front/back (前/后) is genuinely complex: 'front' can mark both earlier times and the future depending on reference point. Why we don't flatten 前/后 into a single direction.",
      url: "https://onlinelibrary.wiley.com/doi/10.1111/cogs.12552",
    },
    {
      id: "fuhrmanboroditsky2010",
      authors: "Fuhrman, O. & Boroditsky, L.",
      year: 2010,
      title: "Mental Time-Lines Follow Writing Direction: Comparing English and Hebrew Speakers",
      venue: "Proceedings of the Cognitive Science Society / Cognitive Science",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "English speakers lay time left→right; Hebrew speakers (right-to-left script) lay it right→left. Strong evidence the horizontal mental timeline tracks writing direction.",
      url: "https://www.semanticscholar.org/paper/Mental-Time-Lines-Follow-Writing-Direction:-English-Fuhrman-Boroditsky/f5074c8af18f1d828eed170092c28273a6402bb5",
    },
    {
      id: "tversky1991",
      authors: "Tversky, B., Kugelmass, S. & Winter, A.",
      year: 1991,
      title: "Cross-cultural and developmental trends in graphic productions",
      venue: "Cognitive Psychology 23(4), 515–557",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Classic demonstration that the direction people array concepts (incl. time) in space tracks the reading/writing direction of their culture.",
      url: "https://www.google.com/search?q=Tversky+Kugelmass+Winter+1991+Cross-cultural+developmental+trends+graphic+productions+Cognitive+Psychology",
      search: true,
    },
    {
      id: "santiago2007",
      authors: "Santiago, J., Lupiáñez, J., Pérez, E. & Funes, M. J.",
      year: 2007,
      title: "Time (also) flies from left to right",
      venue: "Psychonomic Bulletin & Review 14(3), 512–516",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Reaction-time evidence for an automatic left→right mapping of time in Spanish (left-to-right script) speakers.",
      url: "https://www.google.com/search?q=Santiago+2007+Time+also+flies+from+left+to+right+Psychonomic+Bulletin+Review",
      search: true,
    },
    {
      id: "casasanto2014",
      authors: "Casasanto, D. & Bottini, R.",
      year: 2014,
      title: "Mirror reading can reverse the flow of time",
      venue: "Journal of Experimental Psychology: General 143(2), 473–479",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Causal evidence: making people read mirror-reversed text reverses their left→right time mapping — direction is learned from script, not innate.",
      url: "https://www.google.com/search?q=Casasanto+Bottini+2014+Mirror+reading+can+reverse+the+flow+of+time+JEP+General",
      search: true,
    },
    {
      id: "bergen2012",
      authors: "Bergen, B. K. & Chan Lau, T. T.",
      year: 2012,
      title: "Writing Direction Affects How People Map Space Onto Time",
      venue: "Frontiers in Psychology 3:109",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Compares groups exposed to different script directions; supports the reading-direction account of the horizontal timeline.",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3322406/",
    },
    {
      id: "boroditskygaby2010",
      authors: "Boroditsky, L. & Gaby, A.",
      year: 2010,
      title: "Remembrances of Times East: Absolute Spatial Representations of Time in an Australian Aboriginal Community",
      venue: "Psychological Science 21(11), 1635–1639",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Pormpuraaw (Kuuk Thaayorre) speakers arrange time along absolute east→west, not body-relative left/right — showing how differently time can be spatialised.",
      url: "https://www.google.com/search?q=Boroditsky+Gaby+2010+Remembrances+of+Times+East+Psychological+Science",
      search: true,
    },
    {
      id: "nunez2006",
      authors: "Núñez, R. E. & Sweetser, E.",
      year: 2006,
      title: "With the Future Behind Them: Convergent Evidence From Aymara Language and Gesture in the Crosslinguistic Comparison of Spatial Construals of Time",
      venue: "Cognitive Science 30(3), 401–450",
      type: "Peer-reviewed primary study",
      rating: 3,
      note: "Aymara speakers place the known past in FRONT and the unknown future BEHIND — language and gesture agree. A striking reversal of the English front=future metaphor.",
      url: "https://www.google.com/search?q=N%C3%BA%C3%B1ez+Sweetser+2006+With+the+Future+Behind+Them+Aymara+Cognitive+Science",
      search: true,
    },
    {
      id: "lucy1997",
      authors: "Lucy, J. A.",
      year: 1997,
      title: "Linguistic Relativity",
      venue: "Annual Review of Anthropology 26, 291–312",
      type: "Peer-reviewed review article",
      rating: 3,
      note: "Authoritative, even-handed review of the field and its evidentiary standards.",
      url: "https://www.annualreviews.org/doi/10.1146/annurev.anthro.26.1.291",
    },
    {
      id: "whorf1956",
      authors: "Whorf, B. L. (ed. Carroll, J. B.)",
      year: 1956,
      title: "Language, Thought, and Reality: Selected Writings of Benjamin Lee Whorf",
      venue: "MIT Press",
      type: "Historical primary source (collected essays)",
      rating: 1,
      note: "Foundational, but the popular 'strong determinism' reading is now discredited; Whorf himself did not claim language rigidly determines thought.",
      url: "https://en.wikipedia.org/wiki/Benjamin_Lee_Whorf",
    },
    {
      id: "sapir1929",
      authors: "Sapir, E.",
      year: 1929,
      title: "The Status of Linguistics as a Science",
      venue: "Language 5(4), 207–214",
      type: "Historical primary source",
      rating: 1,
      note: "Early articulation of language–worldview links. Sapir, like Whorf, argued against strict determinism.",
      url: "https://en.wikipedia.org/wiki/Edward_Sapir",
    },
    {
      id: "pinker1994",
      authors: "Pinker, S.",
      year: 1994,
      title: "The Language Instinct",
      venue: "William Morrow & Co.",
      type: "Popular science (critique)",
      rating: 1,
      note: "Influential, deliberately polemical critique of strong linguistic relativity. Persuasive but not itself primary evidence.",
      url: "https://en.wikipedia.org/wiki/The_Language_Instinct",
    },
    {
      id: "mcwhorter2014",
      authors: "McWhorter, J. H.",
      year: 2014,
      title: "The Language Hoax: Why the World Looks the Same in Any Language",
      venue: "Oxford University Press",
      type: "Popular science (critique)",
      rating: 1,
      note: "Accessible, opinionated argument that Whorfian effects are real but small and over-sold. Trade book, not peer-reviewed.",
      url: "https://www.google.com/search?q=McWhorter+2014+The+Language+Hoax+Oxford+University+Press",
      search: true,
    },
    {
      id: "deutscher2010",
      authors: "Deutscher, G.",
      year: 2010,
      title: "Through the Language Glass: Why the World Looks Different in Other Languages",
      venue: "Metropolitan Books",
      type: "Popular science",
      rating: 1,
      note: "Well-regarded popular synthesis of the modern, evidence-based 'weak' relativity case.",
      url: "https://en.wikipedia.org/wiki/Through_the_Language_Glass",
    },
    {
      id: "boroditskysciam2011",
      authors: "Boroditsky, L.",
      year: 2011,
      title: "How Language Shapes Thought",
      venue: "Scientific American 304(2), 62–65",
      type: "Expert-authored popular summary",
      rating: 1,
      note: "Lead researcher's accessible overview. Good orientation; reflects her own (pro-relativity) reading of the evidence.",
      url: "https://www.scientificamerican.com/article/how-language-shapes-thought/",
    },
    {
      id: "wiki_eaverical",
      authors: "Wikipedia contributors",
      year: 2026,
      title: "Horizontal and vertical writing in East Asian scripts",
      venue: "Wikipedia",
      type: "Tertiary reference",
      rating: 1,
      note: "Good orientation on traditional top-to-bottom Chinese writing and its history. Encyclopaedic, not primary — verify specifics against cited sources.",
      url: "https://en.wikipedia.org/wiki/Horizontal_and_vertical_writing_in_East_Asian_scripts",
    },
    {
      id: "wiki_relativity",
      authors: "Wikipedia contributors",
      year: 2026,
      title: "Linguistic relativity",
      venue: "Wikipedia",
      type: "Tertiary reference",
      rating: 1,
      note: "Useful map of the strong/weak distinction and history of the debate.",
      url: "https://en.wikipedia.org/wiki/Linguistic_relativity",
    },
    {
      id: "wiki_mentaltimeline",
      authors: "Wikipedia contributors",
      year: 2026,
      title: "Mental timeline",
      venue: "Wikipedia",
      type: "Tertiary reference",
      rating: 1,
      note: "Overview of the spatial mental timeline and the STEARC effect with primary references.",
      url: "https://en.wikipedia.org/wiki/Mental_timeline",
    },
    {
      id: "wiktionary_deas",
      authors: "Wiktionary contributors",
      year: 2026,
      title: "deas — Irish entry (south; right(-hand))",
      venue: "Wiktionary",
      type: "Lexical reference",
      rating: 1,
      note: "Documents that Irish 'deas' means both 'south' and 'right'. A genuine space/orientation fact — but NOT evidence about time.",
      url: "https://en.wiktionary.org/wiki/deas",
    },
    {
      id: "oleary_irishtime",
      authors: "O’Leary, T.",
      year: null,
      title: "Celtic / Irish Sense of Time (blog)",
      venue: "tomoleary.ie",
      type: "Blog / anecdote",
      rating: 0,
      note: "Evocative folkloric framing of a slower 'Irish time'. Cited only as an example of popular discourse — no empirical standing.",
      url: "https://www.tomoleary.ie/celtic-irish-sense-of-time/",
    },
  ];

  // ---------------------------------------------------------------------------
  // CLAIMS  (every on-screen factual assertion lives here)
  // ---------------------------------------------------------------------------
  const CLAIMS = {
    zh_vertical_exists: {
      confidence: "established",
      text: "Mandarin productively uses a VERTICAL spatial metaphor for time: 上 (shàng, ‘up’) for earlier and 下 (xià, ‘down’) for later — a pattern English essentially lacks.",
      sources: ["boroditsky2001", "bfm2011", "chen2007"],
    },
    zh_also_horizontal: {
      confidence: "established",
      text: "Mandarin also uses HORIZONTAL front/back metaphors (前 qián, 后 hòu). The vertical system is distinctive, not exclusive — and Chen (2007) found horizontal metaphors are actually used more often.",
      sources: ["chen2007", "xiao2018"],
    },
    zh_36pct: {
      confidence: "established",
      text: "By one count, roughly a third of Mandarin’s spatial metaphors for time are vertical, versus near-zero in English.",
      sources: ["bfm2011"],
    },
    en_horizontal: {
      confidence: "established",
      text: "English talks about time mainly along a horizontal, ego-based axis: the future is ‘ahead’ / ‘the week to come’, the past is ‘back’ / ‘behind us’.",
      sources: ["boroditsky2001", "wiki_mentaltimeline"],
    },
    mental_timeline_lr: {
      confidence: "established",
      text: "Independently of words, people carry an implicit ‘mental timeline’ in space: left-to-right readers tend to place the past on the LEFT and the future on the RIGHT.",
      sources: ["santiago2007", "tversky1991", "wiki_mentaltimeline"],
    },
    timeline_follows_script: {
      confidence: "established",
      text: "The DIRECTION of that horizontal timeline tracks reading/writing direction: right-to-left readers (e.g. Hebrew) reverse it, and reversing reading direction experimentally reverses the mapping.",
      sources: ["fuhrmanboroditsky2010", "casasanto2014", "bergen2012"],
    },
    no_left_right_words: {
      confidence: "established",
      text: "No known language uses the words ‘left’ and ‘right’ to express time (there is no ‘the day to the left of Christmas’). The left/right timeline is a non-linguistic spatial habit; languages overwhelmingly use front/back.",
      sources: ["wiki_mentaltimeline", "tversky1991"],
    },
    cognitive_claim_contested: {
      confidence: "contested",
      text: "Whether these language differences make Mandarin vs English speakers actually THINK about time differently is genuinely contested. Boroditsky (2001) said yes; three studies failed to replicate it; later work (2011) reported new supporting evidence.",
      sources: ["boroditsky2001", "chen2007", "januarykako2007", "tse2008", "bfm2011", "fuhrman3d2011"],
    },
    weak_relativity_consensus: {
      confidence: "established",
      text: "The modern consensus: STRONG determinism (language traps thought) is rejected; a WEAK version (language can nudge habitual thought) has real empirical support.",
      sources: ["lucy1997", "deutscher2010", "wiki_relativity"],
    },
    whorf_misread: {
      confidence: "established",
      text: "Whorf and Sapir did not actually claim strict linguistic determinism; the rigid ‘Sapir–Whorf hypothesis’ is partly a later construction by other writers.",
      sources: ["wiki_relativity", "whorf1956", "sapir1929"],
    },
    vertical_writing_root: {
      confidence: "thin",
      text: "Traditional Chinese was written top-to-bottom in columns (a habit traced to bamboo/wood slips). It is plausible this reinforces vertical time mapping, but the causal link is a hypothesis, not a settled fact.",
      sources: ["wiki_eaverical", "bergen2012", "fuhrman3d2011"],
    },
    qian_hou_complex: {
      confidence: "established",
      text: "Mandarin front/back is subtle: 前天 (qiántiān) = ‘the day before yesterday’ (front = past) while 后天 (hòutiān) = ‘the day after tomorrow’ (back = future) — and ‘front’ can mark the future in other contexts.",
      sources: ["xiao2018"],
    },
    aymara_front_past: {
      confidence: "established",
      text: "Aymara speakers place the known PAST in front and the unknown FUTURE behind — the opposite of the English front=future metaphor.",
      sources: ["nunez2006"],
    },
    thaayorre_absolute: {
      confidence: "established",
      text: "Kuuk Thaayorre (Pormpuraaw, Australia) speakers arrange time by ABSOLUTE compass direction — east→west, following the sun — rather than body-relative left/right.",
      sources: ["boroditskygaby2010"],
    },
    rtl_timeline: {
      confidence: "established",
      text: "Hebrew and Arabic speakers (right-to-left scripts) tend to run their mental timeline right→left — the mirror image of English/Irish.",
      sources: ["fuhrmanboroditsky2010"],
    },
    ireland_western: {
      confidence: "established",
      text: "Ireland fits the general Western, Latin-script, left-to-right pattern: English and modern Irish are both written left-to-right, so the expected mental timeline runs past-left → future-right.",
      sources: ["fuhrmanboroditsky2010", "santiago2007"],
    },
    irish_deas: {
      confidence: "thin",
      text: "Irish has a deep space/orientation link: ‘deas’ means both ‘south’ and ‘right’ (from facing the rising sun in the east). This concerns SPACE and direction — there is no evidence it shapes time perception.",
      sources: ["wiktionary_deas"],
    },
    ireland_no_research: {
      confidence: "gap",
      text: "Honest gap: a search found NO peer-reviewed study of an Ireland-specific time perception. Claims about a uniquely ‘Irish’ way of seeing time are folklore, not science; Ireland simply exemplifies the broader Western pattern.",
      sources: ["oleary_irishtime"],
    },
  };

  // ---------------------------------------------------------------------------
  // AXIS VISUALISER WORDS
  // ---------------------------------------------------------------------------
  // pos: -1 = earlier/past end, +1 = later/future end (0 = now)
  const AXIS_WORDS = {
    english: [
      { label: "back then", pos: -0.9, gloss: "the past is ‘behind’ us" },
      { label: "last week", pos: -0.5, gloss: "" },
      { label: "now", pos: 0, gloss: "the present" },
      { label: "next week", pos: 0.5, gloss: "" },
      { label: "the week ahead", pos: 0.9, gloss: "the future is ‘ahead’ / to the right" },
    ],
    // Mandarin VERTICAL axis (the distinctive system): up = earlier, down = later
    mandarinVertical: [
      { label: "上个月", pinyin: "shàng gè yuè", pos: -0.85, gloss: "‘up-month’ = last month" },
      { label: "上周", pinyin: "shàng zhōu", pos: -0.45, gloss: "‘up-week’ = last week" },
      { label: "现在", pinyin: "xiànzài", pos: 0, gloss: "now" },
      { label: "下周", pinyin: "xià zhōu", pos: 0.45, gloss: "‘down-week’ = next week" },
      { label: "下个月", pinyin: "xià gè yuè", pos: 0.85, gloss: "‘down-month’ = next month" },
    ],
    // Mandarin ALSO uses a horizontal front/back axis (shown to avoid the false binary)
    mandarinHorizontal: [
      { label: "前天", pinyin: "qiántiān", pos: -0.8, gloss: "‘front-day’ = the day before yesterday (front = past here)" },
      { label: "后天", pinyin: "hòutiān", pos: 0.8, gloss: "‘back-day’ = the day after tomorrow (back = future here)" },
    ],
  };

  // ---------------------------------------------------------------------------
  // ETYMOLOGY / CHARACTER EXPLORER
  // ---------------------------------------------------------------------------
  const CHARACTERS = [
    {
      char: "上",
      pinyin: "shàng",
      axis: "vertical",
      coreMeaning: "up / above / previous",
      timeMeaning: "earlier in time",
      compounds: [
        { zh: "上个月", pinyin: "shàng gè yuè", en: "last month", literal: "up–(measure)–month" },
        { zh: "上周", pinyin: "shàng zhōu", en: "last week", literal: "up–week" },
        { zh: "上午", pinyin: "shàngwǔ", en: "morning", literal: "up–noon (before noon)" },
      ],
      claim: "zh_vertical_exists",
    },
    {
      char: "下",
      pinyin: "xià",
      axis: "vertical",
      coreMeaning: "down / below / next",
      timeMeaning: "later in time",
      compounds: [
        { zh: "下个月", pinyin: "xià gè yuè", en: "next month", literal: "down–(measure)–month" },
        { zh: "下周", pinyin: "xià zhōu", en: "next week", literal: "down–week" },
        { zh: "下午", pinyin: "xiàwǔ", en: "afternoon", literal: "down–noon (after noon)" },
      ],
      claim: "zh_vertical_exists",
    },
    {
      char: "前",
      pinyin: "qián",
      axis: "horizontal",
      coreMeaning: "front / before",
      timeMeaning: "usually earlier — but context-dependent (can mark the future)",
      compounds: [
        { zh: "前天", pinyin: "qiántiān", en: "the day before yesterday", literal: "front–day (front = past)" },
        { zh: "以前", pinyin: "yǐqián", en: "before / formerly", literal: "by–front" },
        { zh: "前途", pinyin: "qiántú", en: "(future) prospects", literal: "front–road (front = future!)" },
      ],
      claim: "qian_hou_complex",
    },
    {
      char: "后",
      pinyin: "hòu",
      axis: "horizontal",
      coreMeaning: "back / behind / after",
      timeMeaning: "usually later",
      compounds: [
        { zh: "后天", pinyin: "hòutiān", en: "the day after tomorrow", literal: "back–day (back = future)" },
        { zh: "以后", pinyin: "yǐhòu", en: "afterwards / later", literal: "by–back" },
        { zh: "后来", pinyin: "hòulái", en: "later / afterwards", literal: "back–come" },
      ],
      claim: "qian_hou_complex",
    },
  ];

  // ---------------------------------------------------------------------------
  // LINGUISTIC RELATIVITY SPECTRUM  (0 = strong determinism … 100 = no effect)
  // ---------------------------------------------------------------------------
  const RELATIVITY_NODES = [
    {
      pos: 5,
      label: "Strong determinism",
      verdict: "discredited",
      summary:
        "Language rigidly DETERMINES and limits thought — you cannot think what your language can’t express. Rejected by modern science.",
      sources: ["wiki_relativity", "pinker1994"],
    },
    {
      pos: 30,
      label: "Whorf & Sapir (as actually written)",
      verdict: "historical",
      summary:
        "The historical figures argued language shapes habitual thought and worldview — but did NOT claim strict determinism. The rigid ‘hypothesis’ is largely a later caricature.",
      sources: ["whorf1956", "sapir1929", "wiki_relativity"],
    },
    {
      pos: 60,
      label: "Weak relativity (mainstream today)",
      verdict: "supported",
      summary:
        "Language can nudge habitual thought in measurable ways (colour, space, time, grammatical gender) without trapping it. This is where most evidence — and most researchers — now sit.",
      sources: ["lucy1997", "deutscher2010", "boroditskysciam2011"],
    },
    {
      pos: 88,
      label: "Strong scepticism",
      verdict: "minority",
      summary:
        "Whorfian effects are real but tiny, fragile, and over-hyped; the world ‘looks the same in any language’. A vocal minority view (e.g. McWhorter, much of Pinker).",
      sources: ["mcwhorter2014", "pinker1994"],
    },
  ];

  // ---------------------------------------------------------------------------
  // BEYOND THE BINARY — WORLD TOUR
  // ---------------------------------------------------------------------------
  const WORLD_TOUR = [
    {
      icon: "⬌",
      name: "English / Irish (Latin script)",
      mapping: "Past on the LEFT, future on the RIGHT",
      detail: "Horizontal, body-relative, tracking left-to-right reading. Plus front/back in words (‘looking forward’).",
      claim: "ireland_western",
    },
    {
      icon: "⬍",
      name: "Mandarin Chinese",
      mapping: "Adds a VERTICAL axis: earlier = up, later = down",
      detail: "Distinctive 上/下 system on top of front/back. Whether it changes thought is debated.",
      claim: "zh_vertical_exists",
    },
    {
      icon: "⬅",
      name: "Hebrew / Arabic (RTL script)",
      mapping: "Past on the RIGHT, future on the LEFT",
      detail: "The horizontal timeline mirrored, because the script runs right-to-left.",
      claim: "rtl_timeline",
    },
    {
      icon: "🌅",
      name: "Kuuk Thaayorre (Pormpuraaw, Australia)",
      mapping: "Time runs EAST → WEST (absolute compass)",
      detail: "Not left/right at all: time follows the sun, so its direction depends on which way you face.",
      claim: "thaayorre_absolute",
    },
    {
      icon: "🔄",
      name: "Aymara (Andes)",
      mapping: "Past in FRONT, future BEHIND",
      detail: "The seen/known past is in front of you; the unseen future is at your back — confirmed in speech and gesture.",
      claim: "aymara_front_past",
    },
  ];

  // ---------------------------------------------------------------------------
  // EXPERIMENT SIMULATOR — the priming-paradigm trials (illustrative only)
  // ---------------------------------------------------------------------------
  const EXPERIMENT_TRIALS = [
    { prompt: "March comes earlier than April", answer: true },
    { prompt: "Wednesday comes later than Tuesday", answer: true },
    { prompt: "December comes earlier than June", answer: false },
    { prompt: "August comes later than October", answer: false },
    { prompt: "Monday comes earlier than Friday", answer: true },
    { prompt: "Spring comes later than Summer", answer: false },
  ];

  return {
    SOURCES,
    CLAIMS,
    AXIS_WORDS,
    CHARACTERS,
    RELATIVITY_NODES,
    WORLD_TOUR,
    EXPERIMENT_TRIALS,
  };
})();
