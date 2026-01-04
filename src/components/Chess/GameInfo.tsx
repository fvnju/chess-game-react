import React, { useMemo } from "react";
import { CapturedPieces } from "./CapturedPieces";
import type { Chess, Piece } from "chess.js";

interface GameInfoProps {
  game: Chess;
  turn: "w" | "b";
  isCheck: boolean;
  isCheckmate: boolean;
}

export const GameInfo: React.FC<GameInfoProps> = ({
  game,
  turn,
  isCheck,
  isCheckmate,
}) => {
  // Calculate captured pieces
  const captured = useMemo(() => {
    // Only history is needed for captured pieces list
    const history = game.history({ verbose: true });
    const whiteCaptured: { type: Piece["type"]; color: "w" | "b" }[] = []; // Pieces White captured (i.e. Black pieces)
    const blackCaptured: { type: Piece["type"]; color: "w" | "b" }[] = []; // Pieces Black captured (i.e. White pieces)

    history.forEach((move) => {
      if (move.captured) {
        if (move.color === "w") {
          whiteCaptured.push({ type: move.captured, color: "b" });
        } else {
          blackCaptured.push({ type: move.captured, color: "w" });
        }
      }
    });

    return { w: whiteCaptured, b: blackCaptured };
  }, [game, game.fen()]); // Depend on fen/game state

  return (
    <div className="flex justify-between items-center w-full max-w-[600px] px-4 py-2 bg-white/5 rounded-xl border border-white/10 mt-4 backdrop-blur-sm">
      {/* Player 1 (White) Info - Bottom usually, but let's just show side by side */}
      <div
        className={`flex flex-col gap-1 ${
          turn === "w" ? "opacity-100" : "opacity-60"
        } transition-opacity`}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-white shadow-lg" />
          <span className="text-white font-medium">White</span>
        </div>
        <CapturedPieces captured={captured.w} />
      </div>

      {/* Game Status Message */}
      <div className="text-center">
        {isCheckmate && (
          <span className="text-red-500 font-black text-xl animate-pulse">
            CHECKMATE
          </span>
        )}
        {!isCheckmate && isCheck && (
          <span className="text-red-400 font-bold">CHECK</span>
        )}
      </div>

      {/* Player 2 (Black) Info */}
      <div
        className={`flex flex-col gap-1 items-end ${
          turn === "b" ? "opacity-100" : "opacity-60"
        } transition-opacity`}
      >
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">Black</span>
          <div className="w-2 h-2 rounded-full bg-slate-800 border border-white/50" />
        </div>
        <CapturedPieces captured={captured.b} />
      </div>
    </div>
  );
};
