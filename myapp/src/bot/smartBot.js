import { smartBetBot } from "./bot/smartBot";

const match = {
  home: "Arsenal",
  away: "Chelsea",
  odds: {
    home: 2.1,
    draw: 3.2,
    away: 2.8
  }
};

export default function App() {
  const result = smartBetBot(match);

  return (
    <div style={{ padding: 20 }}>
      <h1>🤖 Smart Bet Bot</h1>

      <h2>{result.match}</h2>

      <p>Prediction: <b>{result.prediction}</b></p>
      <p>Confidence: {result.confidence}%</p>
    </div>
  );
}
