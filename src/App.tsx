import { useState, useEffect } from "react";
import { Board } from "./components/Chess/Board";
import { PlayerProfile } from "./components/Chess/PlayerProfile";
import { Controls } from "./components/Chess/Controls";
import { GameOverModal } from "./components/Chess/GameOverModal";
import { useGame } from "./hooks/useGame";

// Default Avatars
const AVATAR_P1 =
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80";
const AVATAR_P2 =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80";

function App() {
  const {
    game,
    turn,
    isCheck,
    isCheckmate,
    isDraw,
    isStalemate,
    makeMove,
    resetGame: resetGameLogic,
    history,
    navigateHistory,
    viewIndex,
    totalMoves,
    pieces,
  } = useGame();

  const [p1Name, setP1Name] = useState(
    () => localStorage.getItem("chess-player1-name") || "You"
  );
  const [p2Name, setP2Name] = useState(
    () => localStorage.getItem("chess-player2-name") || "Opponent"
  );

  // Custom Game Over State (combines Checkmate, Resignation, Draw)
  const [gameOver, setGameOver] = useState<{
    winner: "w" | "b" | "draw" | null;
    reason: string;
  } | null>(null);

  // Detect Game Over Conditions
  useEffect(() => {
    if (isCheckmate) {
      setGameOver({
        winner: turn === "w" ? "b" : "w", // If white is checkmated, black wins
        reason: "Checkmate",
      });
    } else if (isStalemate) {
      setGameOver({
        winner: "draw",
        reason: "Stalemate",
      });
    } else if (isDraw) {
      setGameOver({
        winner: "draw",
        reason: "Draw",
      });
    }
  }, [isCheckmate, isStalemate, isDraw, turn]);

  // Handle manual reset
  const resetGame = () => {
    resetGameLogic();
    setGameOver(null);
  };

  const handleResign = () => {
    if (gameOver) return;
    // Current turn player resigns, so the OTHER player wins
    setGameOver({
      winner: turn === "w" ? "b" : "w",
      reason: "Resignation",
    });
  };

  // Save on change
  useEffect(() => {
    localStorage.setItem("chess-player1-name", p1Name);
  }, [p1Name]);
  useEffect(() => {
    localStorage.setItem("chess-player2-name", p2Name);
  }, [p2Name]);

  const canGoBack = viewIndex === null ? history.length > 0 : viewIndex > -1;
  const canGoForward = viewIndex !== null && viewIndex < totalMoves - 1;

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans text-slate-200">
      <GameOverModal
        isOpen={!!gameOver}
        winner={gameOver?.winner ?? null}
        reason={gameOver?.reason ?? ""}
        player1Name={p1Name}
        player2Name={p2Name}
        onRestart={resetGame}
        onClose={() => setGameOver(null)}
      />

      <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-16">
        {/* Board Section */}
        <div className="flex flex-col gap-4 w-full max-w-md lg:max-w-2xl shrink-0">
          <div className="lg:hidden flex items-center justify-between px-2">
            <PlayerProfile
              id="player2"
              name={p2Name}
              onNameChange={setP2Name}
              defaultImage={AVATAR_P2}
              isCurrentTurn={turn === "b" && !gameOver}
              align="right"
            />
          </div>

          <div className="w-full aspect-square shadow-2xl rounded-3xl overflow-hidden ring-4 ring-white/5">
            <Board
              game={game}
              turn={turn}
              isCheck={isCheck}
              isCheckmate={isCheckmate}
              makeMove={(from, to, promo) => {
                if (gameOver) return false;
                return makeMove(from, to, promo);
              }}
              pieces={pieces}
              lastMove={
                viewIndex === null
                  ? history.length > 0
                    ? history[history.length - 1]
                    : null
                  : viewIndex >= 0
                  ? history[viewIndex]
                  : null
              }
            />
          </div>

          <div className="lg:hidden flex items-center justify-between px-2">
            <PlayerProfile
              id="player1"
              name={p1Name}
              onNameChange={setP1Name}
              defaultImage={AVATAR_P1}
              isCurrentTurn={turn === "w" && !gameOver}
            />
          </div>
        </div>

        {/* Sidebar Controls (Desktop) & Mobile Controls */}
        <div className="flex flex-col gap-6 w-full max-w-md lg:h-[calc(100vw-4rem)] lg:max-h-[800px] lg:justify-between lg:w-96">
          {/* Desktop Opponent Profile */}
          <div className="hidden lg:flex flex-col gap-4 bg-[#16292e] p-6 rounded-3xl border border-white/5">
            <PlayerProfile
              id="player2-desktop"
              name={p2Name}
              onNameChange={setP2Name}
              defaultImage={AVATAR_P2}
              isCurrentTurn={turn === "b" && !gameOver}
            />
          </div>

          {/* Controls / History Area */}
          <div className="flex-1 bg-[#16292e] p-6 rounded-3xl border border-white/5 flex flex-col justify-center items-center gap-8 shadow-inner">
            {/* History Placeholder / Status */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-[#e8edcf]">
                {gameOver
                  ? `Game Over`
                  : isCheck
                  ? "Check!"
                  : turn === "w"
                  ? p1Name === "You"
                    ? "Your Turn"
                    : `${p1Name}'s Turn`
                  : p2Name === "You"
                  ? "Your Turn"
                  : `${p2Name}'s Turn`}
              </h2>
              <p className="text-white/40">
                Move {Math.floor(totalMoves / 2) + 1}
              </p>
            </div>

            <Controls
              onBack={() => navigateHistory("back")}
              onForward={() => navigateHistory("forward")}
              onReset={resetGame}
              onResign={handleResign}
              canGoBack={canGoBack}
              canGoForward={canGoForward || viewIndex !== null}
            />
          </div>

          {/* Desktop User Profile */}
          <div className="hidden lg:flex flex-col gap-4 bg-[#16292e] p-6 rounded-3xl border border-white/5">
            <PlayerProfile
              id="player1-desktop"
              name={p1Name}
              onNameChange={setP1Name}
              defaultImage={AVATAR_P1}
              isCurrentTurn={turn === "w" && !gameOver}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
