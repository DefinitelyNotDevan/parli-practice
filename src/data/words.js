export const words = [
  // Abstract concepts
  "illusion", "harmony", "chaos", "paradox", "destiny",
  "legacy", "freedom", "justice", "wisdom", "courage",
  "truth", "beauty", "power", "loyalty", "honor",
  "ambition", "patience", "resilience", "innovation", "tradition",
  "balance", "conflict", "growth", "decay", "transformation",
  "identity", "purpose", "meaning", "existence", "consciousness",

  // Concrete nouns
  "bridge", "telescope", "orchestra", "lighthouse", "compass",
  "anchor", "mirror", "castle", "garden", "library",
  "volcano", "glacier", "desert", "forest", "ocean",
  "mountain", "river", "canyon", "island", "cave",
  "telescope", "microscope", "camera", "clock", "ladder",
  "umbrella", "candle", "window", "door", "key",
  "crown", "sword", "shield", "arrow", "treasure",
  "blueprint", "puzzle", "mask", "shadow", "echo",

  // Adjectives turned nouns or abstract
  "synonymous", "inevitable", "fragile", "eternal", "temporary",
  "invisible", "transparent", "ancient", "modern", "revolutionary",
  "controversial", "essential", "fundamental", "superficial", "profound",
  "authentic", "artificial", "natural", "synthetic", "organic",
  "universal", "unique", "ordinary", "extraordinary", "mundane",

  // Action-oriented words
  "breakthrough", "catalyst", "momentum", "resistance", "revolution",
  "evolution", "collapse", "emergence", "fusion", "division",
  "connection", "separation", "expansion", "contraction", "acceleration",
  "foundation", "destruction", "creation", "preservation", "adaptation",

  // People and roles
  "pioneer", "guardian", "architect", "navigator", "explorer",
  "messenger", "witness", "mentor", "champion", "rebel",
  "outsider", "insider", "expert", "amateur", "visionary",

  // Time and space
  "horizon", "boundary", "threshold", "crossroads", "milestone",
  "deadline", "opportunity", "moment", "era", "cycle",
  "beginning", "ending", "transition", "journey", "destination",

  // Systems and structures
  "infrastructure", "network", "ecosystem", "hierarchy", "democracy",
  "monopoly", "community", "institution", "framework", "algorithm",
  "blueprint", "protocol", "standard", "exception", "anomaly",

  // Emotions and states
  "nostalgia", "euphoria", "anxiety", "serenity", "frustration",
  "inspiration", "desperation", "determination", "hesitation", "anticipation",
  "gratitude", "resentment", "compassion", "indifference", "curiosity",

  // Nature and elements
  "storm", "sunrise", "twilight", "harvest", "drought",
  "flood", "earthquake", "wildfire", "rainbow", "lightning",
  "roots", "branches", "seeds", "bloom", "wilderness",

  // Miscellaneous interesting words
  "cult", "spectacle", "phenomenon", "irony", "metaphor",
  "symbol", "ritual", "myth", "legend", "prophecy",
  "conspiracy", "revelation", "renaissance", "extinction", "immortality"
];

export function getRandomWord(excludeWords = []) {
  const availableWords = words.filter(w => !excludeWords.includes(w));
  if (availableWords.length === 0) return words[Math.floor(Math.random() * words.length)];
  return availableWords[Math.floor(Math.random() * availableWords.length)];
}
