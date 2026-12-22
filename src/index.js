
const displaySentences = sentences.map(sentence => ({
  ...sentence,
  band: sentence.score >= 65
    ? "ai"
    : sentence.score <= 35
      ? "human"
      : "mixed",
  aiProbability: sentence.score
}));

const aiSentences = displaySentences.filter(s => s.band === "ai").length;
const mixedSentences = displaySentences.filter(s => s.band === "mixed").length;
const humanSentences = displaySentences.filter(s => s.band === "human").length;

const sentenceCount = displaySentences.length;

const aiPercent = sentenceCount
  ? Math.round(aiSentences / sentenceCount * 100)
  : 0;

const mixedPercent = sentenceCount
  ? Math.round(mixedSentences / sentenceCount * 100)
  : 0;

const humanPercent = 100 - aiPercent - mixedPercent;

const structuredSignals = signals.map((signal, index) => ({
  key: `signal-${index}`,
  leaning: "mixed",
  label: signal,
  note: "A writing-style pattern considered during this analysis.",
  displayValue: "Observed"
}));

const clichePhrases = [
  "in today's world",
  "in conclusion",
  "it is important to note",
  "furthermore",
  "moreover",
  "delve into",
  "plays a crucial role",
  "a wide range of",
  "in the ever-evolving"
];

const clicheMatches = clichePhrases.filter(phrase =>
  text.toLowerCase().includes(phrase)
);

const wordCount = text.trim().split(/\s+/).filter(Boolean).length;

const confidenceLabel = sentenceCount < 3
  ? "Limited"
  : sentenceCount < 8
    ? "Moderate"
    : "Higher";

return json({
  overallScore,
  confidenceLabel,
  verdict,
  summary,

  breakdown: {
    aiPercent,
    mixedPercent,
    humanPercent,
    aiSentences,
    mixedSentences,
    humanSentences
  },

  signals: structuredSignals,

  stats: {
    clicheMatches,
    wordCount,
    sentenceCount,
    characterCount: text.length
  },

  sentences: displaySentences,

  score: overallScore,
  aiScore: overallScore,
  aiProbability: overallScore,
  humanScore: 100 - overallScore,
  analysis: summary,
  sentenceScores: displaySentences,
  sentenceAnalysis: displaySentences,
  segments: displaySentences,

  disclaimer: "Detection scores are estimates of writing patterns, not proof of authorship.",
  method: "AI-assisted stylistic estimate"
});
