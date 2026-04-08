import { useState } from "react";

const choices = ["rock", "paper", "scissors"];
const emoji = { rock: "🪨", paper: "📄", scissors: "✂️" };

function getResult(player, computer) {
  if (player === computer) return "draw";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  )
    return "win";
  return "lose";
}

export default function App() {
  const [score, setScore] = useState({ wins: 0, losses: 0, draws: 0 });
  const [last, setLast] = useState(null);

  function play(choice) {
    const comp = choices[Math.floor(Math.random() * 3)];
    const result = getResult(choice, comp);
    const key = result === "win" ? "wins" : result === "lose" ? "losses" : "draws";
    setScore((s) => ({ ...s, [key]: s[key] + 1 }));
    setLast({ player: choice, computer: comp, result });
  }

  return (
    <div>
      <h2>Rock Paper Scissors</h2>

      {choices.map((c) => (
        <button key={c} onClick={() => play(c)}>{emoji[c]} {c}</button>
      ))}

      {last && (
        <p>
          You: {emoji[last.player]} vs Computer: {emoji[last.computer]} —{" "}
          {last.result === "win" ? "You win!" : last.result === "lose" ? "You lose." : "Draw."}
        </p>
      )}

      <p>Wins: {score.wins} | Losses: {score.losses} | Draws: {score.draws}</p>

      <button onClick={() => { setScore({ wins: 0, losses: 0, draws: 0 }); setLast(null); }}>
        Reset
      </button>
    </div>
  );
}