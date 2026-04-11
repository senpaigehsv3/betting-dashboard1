export function smartBetBot(match) {
  const { home, away, odds } = match;

  const homeP = 1 / odds.home;
  const drawP = 1 / odds.draw;
  const awayP = 1 / odds.away;

  const total = homeP + drawP + awayP;

  const probabilities = {
    home: homeP / total,
    draw: drawP / total,
    away: awayP / total,
  };

  const bestPick = Object.keys(probabilities).reduce((a, b) =>
    probabilities[a] > probabilities[b] ? a : b
  );

  return {
    match: `${home} vs ${away}`,
    prediction: bestPick,
    confidence: Math.round(probabilities[bestPick] * 100),
  };
}
