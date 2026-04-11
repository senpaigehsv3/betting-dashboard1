
export function smartBetBot(match) {
  const { home, away, odds } = match;

  const homeScore = 1 / odds.home;
  const drawScore = 1 / odds.draw;
  const awayScore = 1 / odds.away;

  const total = homeScore + drawScore + awayScore;

  const probabilities = {
    home: homeScore / total,
    draw: drawScore / total,
    away: awayScore / total,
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
