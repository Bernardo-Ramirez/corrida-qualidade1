import React from "react";
import "./App.css";

export default function CorridaQualidadeDeVida() {
  // =========================
  // STATES
  // =========================
  const [playerX, setPlayerX] = React.useState(160);
  const [score, setScore] = React.useState(0);
  const [objects, setObjects] = React.useState([]);
  const [message, setMessage] = React.useState(
    "Pegue itens positivos e evite os negativos!"
  );
  const [gameOver, setGameOver] = React.useState(false);
  const [difficulty, setDifficulty] = React.useState(1);

  // =========================
  // CONFIGURAÇÕES
  // =========================
  const maxScore = 1000;
  const minScore = -100;

  const goodItems = ["📚", "🧠", "⚽", "🌳"];
  const badItems = ["🚨", "💨", "😰"];


// =========================
// LOOP DO JOGO
// =========================
React.useEffect(() => {
  if (gameOver) return;

  // velocidade equilibrada
  const speedMultiplier =
    1 + (score / 1000) * 1.2;

  let animationFrameId;

  const updateGame = () => {
    setObjects((prev) =>
      prev
        .map((obj) => ({
          ...obj,

          // movimento mais suave
          y: obj.y + 1.8 * speedMultiplier,
        }))
        .filter((obj) => {
          const hit =
            obj.y > 300 &&
            Math.abs(obj.x - playerX) < 45;

          if (hit) {
            if (obj.good) {
              setScore((s) => s + 10);

              setMessage(
                "✅ Você pegou um item positivo!"
              );
            } else {
              setScore((s) => s - 10);

              setMessage(
                "❌ Você atingiu um problema social!"
              );
            }
          }

          return obj.y < 360 && !hit;
        })
    );

    // 60 FPS
    animationFrameId =
      requestAnimationFrame(updateGame);
  };

  animationFrameId =
    requestAnimationFrame(updateGame);

  return () =>
    cancelAnimationFrame(animationFrameId);

}, [playerX, gameOver, score]);
  // =========================
  // QUALIDADE DE VIDA
  // =========================
  const quality =
    ((score - minScore) / (maxScore - minScore)) * 100;

  const qualityClamped = Math.max(
    0,
    Math.min(100, quality)
  );

  // =========================
  // AUMENTO DE DIFICULDADE
  // =========================
  React.useEffect(() => {
    if (gameOver) return;

    const timer = setInterval(() => {
      setDifficulty((d) => Math.min(d + 0.1, 5));
    }, 5000);

    return () => clearInterval(timer);
  }, [gameOver]);

  // =========================
// MOVIMENTO DO JOGADOR
// =========================
React.useEffect(() => {
  if (gameOver) return;

  const keys = {
    a: false,
    d: false,
  };

  const handleKeyDown = (e) => {
    const key = e.key.toLowerCase();

    if (key === "a" || key === "d") {
      keys[key] = true;
    }
  };

  const handleKeyUp = (e) => {
    const key = e.key.toLowerCase();

    if (key === "a" || key === "d") {
      keys[key] = false;
    }
  };

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  let animationFrameId;

  const movePlayer = () => {
    setPlayerX((x) => {
      let newX = x;

      // esquerda
      if (keys.a) {
        newX -= 5;
      }

      // direita
      if (keys.d) {
        newX += 5;
      }

      return Math.max(0, Math.min(newX, 320));
    });

    animationFrameId =
      requestAnimationFrame(movePlayer);
  };

  animationFrameId =
    requestAnimationFrame(movePlayer);

  return () => {
    cancelAnimationFrame(animationFrameId);

    window.removeEventListener(
      "keydown",
      handleKeyDown
    );

    window.removeEventListener(
      "keyup",
      handleKeyUp
    );
  };

}, [gameOver]);

 // =========================
// SPAWN DOS OBJETOS
// =========================
React.useEffect(() => {
  if (gameOver) return;

  // spawn equilibrado
  const spawnInterval = Math.max(
    350,
    850 - score * 0.25
  );

  const spawn = setInterval(() => {
    let amount = 1;

    // aumenta aos poucos
    if (score > 300) amount = 2;
    if (score > 700) amount = 3;

    const newObjects = [];

    for (let i = 0; i < amount; i++) {
      const isGood = Math.random() > 0.5;

      const emoji = isGood
        ? goodItems[
            Math.floor(
              Math.random() * goodItems.length
            )
          ]
        : badItems[
            Math.floor(
              Math.random() * badItems.length
            )
          ];

      newObjects.push({
        id: Date.now() + Math.random() + i,
        x: Math.random() * 320,
        y: -Math.random() * 120,
        emoji,
        good: isGood,
      });
    }

    setObjects((prev) => [
      ...prev,
      ...newObjects,
    ]);
  }, spawnInterval);

  return () => clearInterval(spawn);

}, [gameOver, score]);

  // =========================
  // FIM DE JOGO
  // =========================
  React.useEffect(() => {
    if (score >= maxScore) {
      setGameOver(true);
      setMessage(
        "🏆 Vitória! Alta qualidade de vida alcançada!"
      );
    }

    if (score <= minScore) {
      setGameOver(true);
      setMessage(
        "💀 Seu país entrou em crise social!"
      );
    }
  }, [score]);

  // =========================
  // REINICIAR
  // =========================
  const restart = () => {
    setScore(0);
    setObjects([]);
    setPlayerX(160);
    setDifficulty(1);
    setGameOver(false);

    setMessage(
      "Pegue itens positivos e evite os negativos!"
    );
  };

  // =========================
  // RENDER
  // =========================
  return (
  <div id="center">

    <h1>
      🌍 Corrida da Qualidade de Vida
    </h1>

    <p>Use A e D para mover</p>

    {/* HUD */}
    <div className="counter">
      ⭐ Pontuação: {score}
    </div>

    <div className="counter">
      ⚡ Velocidade:
      {(1 + (score / 1000) * 1.2).toFixed(1)}x
    </div>

    {/* ARENA */}
    <div className="game-area">

      {/* PLAYER */}
      <div
        className="player"
        style={{
          left: `${playerX}px`,
        }}
      >
        🧑
      </div>

      {/* OBJETOS */}
      {objects.map((obj) => (
        <div
          key={obj.id}
          className="object"
          style={{
            left: `${obj.x}px`,
            top: `${obj.y}px`,
          }}
        >
          {obj.emoji}
        </div>
      ))}

    </div>


{/* CONTROLES MOBILE */}
<div className="mobile-controls">

  <button
    className="move-btn"
    onTouchStart={() =>
      setPlayerX((x) =>
        Math.max(x - 35, 0)
      )
    }
    onClick={() =>
      setPlayerX((x) =>
        Math.max(x - 35, 0)
      )
    }
  >
    ⬅️
  </button>

  <button
    className="move-btn"
    onTouchStart={() =>
      setPlayerX((x) =>
        Math.min(x + 35, 320)
      )
    }
    onClick={() =>
      setPlayerX((x) =>
        Math.min(x + 35, 320)
      )
    }
  >
    ➡️
  </button>

</div>

    {/* MENSAGEM */}
    <p className="panel">
      {message}
    </p>

    {/* LEGENDA */}
    <div className="panel">

      <h3 className="good">
        ✅ Itens Positivos
      </h3>

      <p>📚 Educação</p>
      <p>🧠 Saúde Mental</p>
      <p>⚽ Esporte</p>
      <p>🌳 Sustentabilidade</p>

      <h3
        className="bad"
        style={{ marginTop: "20px" }}
      >
        ❌ Obstáculos
      </h3>

      <p>🚨 Violência</p>
      <p>💨 Poluição</p>
      <p>😰 Pressão Social</p>

    </div >

    {/* BOTÃO */}
    <button class="btn" onClick={restart}>
       Recomeçar
    </button>

  </div>
);
}