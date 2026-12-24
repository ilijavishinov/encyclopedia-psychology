// Site settings: written by tools/new_site.py (JSON between the SITE markers; the tools read it too).
//   title, brand (topbar HTML), tagline, key (prefix of the browser's saved settings), timeline (true, false, or
//   { segs: [[from, to, share], ...], ticks: [...], eras: [[from, to, "name"], ...] }), python, safetyFirst
window.SITE = /*SITE*/{
  "title": "Interactive Psychology Atlas",
  "brand": "Interactive <span>Psychology</span> Atlas",
  "tagline": "How minds perceive, learn, remember, decide, feel and heal, one idea per page, each with a live lab.",
  "key": "psychology",
  "timeline": true,
  "python": false,
  "safetyFirst": false,
  "skill": "psychology-page",
  "subject": "Psychology across all its directions: methods, brain, perception, learning, memory, thinking, development, personality, social, clinical and applied psychology",
  "github": "ilijavishinov"
}/*SITE*/;

// Areas in learning order: written by tools/import_curriculum.py from research/curriculum.md (JSON between the CATS markers).
//   key: { name, short (timeline lanes and buttons), dir (folder under topics/), color (theme series slot "s1".."s8") }
window.CATS = /*CATS*/{
  "found": {"name": "Foundations: what psychology is and how it finds out", "short": "Foundations", "dir": "01-foundations-methods", "color": "s1"},
  "stats": {"name": "Statistics, measurement and replication", "short": "Statistics", "dir": "02-statistics-measurement", "color": "s2"},
  "bio": {"name": "Brain and biology of behaviour", "short": "Brain & biology", "dir": "03-brain-biology", "color": "s3"},
  "sens": {"name": "Sensation and perception", "short": "Perception", "dir": "04-sensation-perception", "color": "s4"},
  "cons": {"name": "Attention, consciousness and sleep", "short": "Attention & sleep", "dir": "05-attention-consciousness", "color": "s5"},
  "learn": {"name": "Learning", "short": "Learning", "dir": "06-learning", "color": "s6"},
  "mem": {"name": "Memory", "short": "Memory", "dir": "07-memory", "color": "s7"},
  "lang": {"name": "Language and thought", "short": "Language & thought", "dir": "08-language-thought", "color": "s8"},
  "jdm": {"name": "Judgment and decision-making", "short": "Decisions", "dir": "09-judgment-decisions", "color": "s1"},
  "emo": {"name": "Motivation and emotion", "short": "Motivation & emotion", "dir": "10-motivation-emotion", "color": "s2"},
  "dev": {"name": "Lifespan development", "short": "Development", "dir": "11-lifespan-development", "color": "s3"},
  "pers": {"name": "Personality and intelligence", "short": "Personality & IQ", "dir": "12-personality-intelligence", "color": "s4"},
  "soc": {"name": "Social and cultural psychology", "short": "Social & culture", "dir": "13-social-cultural", "color": "s5"},
  "health": {"name": "Health, stress and well-being", "short": "Health & stress", "dir": "14-health-stress", "color": "s6"},
  "clin": {"name": "Mental health: disorders and treatment", "short": "Mental health", "dir": "15-mental-health", "color": "s7"},
  "appl": {"name": "Applied psychology", "short": "Applied", "dir": "16-applied-psychology", "color": "s8"}
}/*CATS*/;

// Registry of every topic page, appended by tools/newpage.py. Array order = the learning path (prev/next links).
// Area `dir` = its folder: topics/<dir>/<slug>/ holds the page (index.html) and, on sites with Python, its script.
// `year` (or null) places the page on the timeline; `who` and `paper` are the historical anchors (may be empty).
window.TOPICS = [
  { slug: "what-is-psychology", cat: "found", year: null, title: "What psychology is and why common sense is not enough",
    who: "Wilhelm Wundt (1879), William James (1890)", paper: "W. James, The Principles of Psychology (1890)",
    blurb: "Psychology is the science of mind and behaviour; it measures people because the vivid cases we remember give a distorted picture." },
  { slug: "correlation-causation", cat: "found", year: 1888, title: "Correlation is not causation",
    who: "Francis Galton (1888), Karl Pearson (1896), G. Udny Yule (1899)", paper: "F. Galton, Co-relations and their measurement, chiefly from anthropometric data (1888)",
    blurb: "Two things can rise and fall together because a hidden third factor drives both; holding that factor fixed shows what is left." },
  { slug: "experiments", cat: "found", year: 1885, title: "The experiment",
    who: "Charles S. Peirce and Joseph Jastrow (1885), Ronald A. Fisher (1935)", paper: "R. A. Fisher, The Design of Experiments (1935)",
    blurb: "Change one thing on purpose, decide by chance who gets it, and the difference between the groups measures what that one thing does." },
  { slug: "effect-size-power", cat: "stats", year: 1988, title: "Effect sizes and statistical power",
    who: "Jacob Cohen (1962, 1988)", paper: "J. Cohen, Statistical Power Analysis for the Behavioral Sciences, 2nd edition (1988)",
    blurb: "An effect size says how big a difference is; power is the chance a study will detect it, and small studies that do detect it overstate it." },
  { slug: "replication-crisis", cat: "stats", year: 2015, title: "The replication crisis",
    who: "John Ioannidis (2005), Open Science Collaboration (2015)", paper: "Open Science Collaboration, Estimating the reproducibility of psychological science, Science 349 (2015)",
    blurb: "When large teams repeated published psychology studies, only about a third came out significant again; low power, flexible analysis and selective publishing explain why." },
  { slug: "neuron-action-potential", cat: "bio", year: 1952, title: "Neurons and the action potential",
    who: "Alan Hodgkin and Andrew Huxley (1952)", paper: "A quantitative description of membrane current and its application to conduction and excitation in nerve (1952)",
    blurb: "A neuron adds up its inputs and, once a threshold is crossed, fires a spike that is always the same size; myelin lets that spike race down the axon." },
  { slug: "synapses-neurotransmitters", cat: "bio", year: 1921, title: "Synapses and neurotransmitters",
    who: "Otto Loewi (1921), Henry Dale", paper: "Über humorale Übertragbarkeit der Herznervenwirkung (1921)",
    blurb: "Neurons talk across a tiny gap with chemicals; how much is released, how many receptors catch it and how fast it is cleared decide the message, and most brain drugs change one of these steps." },
  { slug: "brain-structures", cat: "bio", year: 1848, title: "Brain structures and what they do",
    who: "Paul Broca (1861), Brenda Milner (1957) and the patients they learned from", paper: "Loss of recent memory after bilateral hippocampal lesions (1957)",
    blurb: "Brainstem, cerebellum, deep nuclei and the four lobes each do part of the work; injuries show which parts a function cannot do without and which have a backup." },
  { slug: "heritability-twins", cat: "bio", year: 1875, title: "Genes, twins and heritability",
    who: "Francis Galton (1875); modern twin method from the 1920s", paper: "The history of twins, as a criterion of the relative powers of nature and nurture (1875)",
    blurb: "Comparing identical and fraternal twins splits the differences between people into genes, family and everything else; the result describes a population, never a single person." },
  { slug: "weber-fechner-stevens", cat: "sens", year: 1834, title: "Weber's law, Fechner's law and Stevens' power law",
    who: "Ernst Heinrich Weber (1834), Gustav Fechner (1860), S. S. Stevens (1957)", paper: "Elemente der Psychophysik (1860)",
    blurb: "We notice proportions, not amounts: the smallest visible difference grows with the size of what we compare, and sensation grows as a curve, not a straight line." },
  { slug: "signal-detection", cat: "sens", year: 1954, title: "Signal detection theory",
    who: "W. Wesley Peterson, Theodore Birdsall and William Fox; Wilson Tanner and John Swets (1954)", paper: "A decision-making theory of visual detection (1954)",
    blurb: "Every yes-or-no judgement under uncertainty mixes two things, how well you can tell and how willing you are to say yes; signal detection theory pulls them apart." },
  { slug: "stroop-effect", cat: "cons", year: 1935, title: "The Stroop effect and automaticity",
    who: "John Ridley Stroop (1935)", paper: "Studies of interference in serial verbal reactions (1935)",
    blurb: "Naming the ink of the word RED printed in blue is slow, because reading runs by itself; the delay measures how a practised skill gets in the way." },
  { slug: "classical-conditioning", cat: "learn", year: 1897, title: "Classical conditioning",
    who: "Ivan Pavlov and co-workers (from 1897)", paper: "Conditioned Reflexes (English translation 1927)",
    blurb: "A signal that reliably announces food comes to make the mouth water; the learned response can be unlearned, but the old learning is still there." },
  { slug: "shaping-reinforcement", cat: "learn", year: 1938, title: "Operant conditioning and shaping",
    who: "B. F. Skinner (1938; shaping by hand 1943)", paper: "The Behavior of Organisms (1938)",
    blurb: "Behaviour changes with its consequences; by rewarding small steps in the right direction you can teach an animal something it would never have done by itself." },
  { slug: "working-memory", cat: "mem", year: 1974, title: "Working memory and the phonological loop",
    who: "Alan Baddeley and Graham Hitch (1974); Baddeley, Thomson and Buchanan (1975)", paper: "Working memory (The Psychology of Learning and Motivation, vol. 8, 1974)",
    blurb: "A small workspace with parts: an inner voice keeps words alive by repeating them, which is why long words are harder to hold and why saying \"the, the, the\" wipes out the difference." },
  { slug: "spacing-testing", cat: "mem", year: 2006, title: "Spacing and retrieval practice",
    who: "Hermann Ebbinghaus (1885), Nicholas Cepeda and colleagues (2006), Henry Roediger and Jeffrey Karpicke (2006)", paper: "H. L. Roediger and J. D. Karpicke, Test-enhanced learning, Psychological Science 17 (2006)",
    blurb: "The same study time lasts far longer when it is spread over days and spent recalling the material instead of rereading it." },
  { slug: "problem-solving", cat: "lang", year: 1972, title: "Problem solving",
    who: "Karl Duncker (1935), Allen Newell and Herbert Simon (1972)", paper: "A. Newell and H. A. Simon, Human Problem Solving (1972)",
    blurb: "Solving a problem is a search through a space of possible states; good shortcuts guide the search, and habits can hide the way out." },
  { slug: "prospect-theory", cat: "jdm", year: 1979, title: "Prospect theory and loss aversion",
    who: "Daniel Kahneman and Amos Tversky (1979, 1992)", paper: "D. Kahneman and A. Tversky, Prospect theory: an analysis of decision under risk, Econometrica 47 (1979)",
    blurb: "We judge outcomes as gains or losses from a reference point, usually feel losses more than equal gains, and give small chances too much weight." },
  { slug: "availability-representativeness", cat: "jdm", year: 1974, title: "Availability and representativeness",
    who: "Amos Tversky and Daniel Kahneman (1973, 1974)", paper: "A. Tversky and D. Kahneman, Judgment under uncertainty: heuristics and biases, Science 185 (1974)",
    blurb: "We often judge how likely something is by how easily examples come to mind or by how well it fits a stereotype; quick, useful, and sometimes far off." },
  { slug: "emotion-theories", cat: "emo", year: 1884, title: "What emotions are: the classic theories",
    who: "William James (1884), Carl Lange (1885), Walter Cannon (1927), Stanley Schachter and Jerome Singer (1962)", paper: "W. James, What is an emotion?, Mind 9 (1884)",
    blurb: "Do we tremble because we are afraid, or feel afraid because we tremble? Four theories put meaning, body and feeling in a different order." },
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
