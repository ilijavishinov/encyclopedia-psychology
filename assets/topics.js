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
];

// The learning path follows the area order above; within an area, the order written here.
(function () {
  const order = Object.keys(window.CATS);
  const pos = new Map(window.TOPICS.map((t, i) => [t, i]));
  window.TOPICS.sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || pos.get(a) - pos.get(b));
})();
