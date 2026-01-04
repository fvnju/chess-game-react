import React from "react";
import clsx from "clsx";
// Removed unused dnd-kit import

import { Piece } from "./Piece";
import type { Square as SquareType, Piece as PieceType } from "chess.js";
import { motion, AnimatePresence } from "framer-motion";

interface SquareProps {
  square: SquareType;
  piece: PieceType | null;
  isValidMove: boolean;
  isLastMove: boolean;
  isSelected: boolean;
  isCheck: boolean;
  color: "light" | "dark";
  onClick: () => void;
  showPiece?: boolean;
}

export const Square: React.FC<SquareProps> = ({
  square,
  piece,
  isValidMove,
  isLastMove,
  isSelected,
  isCheck,
  color,
  onClick,
  showPiece = true,
}) => {
  // Premium glass styles will be applied via CSS variables or utility classes in Board.

  return (
    <div
      onClick={onClick}
      data-square={square}
      className={clsx(
        "w-full h-full flex items-center justify-center relative select-none transition-colors duration-200",

        // Base color
        color === "light"
          ? "bg-[#e8edcf] text-[#2b3e44]" // Beige
          : "bg-[#2b3e44] text-[#e8edcf]", // Dark Teal

        // Highlights
        isSelected && "ring-inset ring-4 ring-sky-400/80 bg-sky-200/50",
        isLastMove && !isSelected && "bg-yellow-200/50 mix-blend-overlay",
        isValidMove && !piece && "cursor-pointer hover:bg-sky-400/30",
        isValidMove &&
          piece &&
          "cursor-pointer ring-inset ring-[6px] ring-red-500/80" // Capture target bold
      )}
    >
      {/* Coordinate Labels */}
      {square.includes("a") && (
        <span className="absolute top-0.5 left-1 text-[10px] font-bold opacity-70">
          {square[1]}
        </span>
      )}
      {square.includes("1") && (
        <span className="absolute bottom-0 right-1 text-[10px] font-bold opacity-70">
          {square[0]}
        </span>
      )}

      {/* Valid Move Indicator (Dot) */}
      {isValidMove && !piece && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute w-3 h-3 rounded-full bg-sky-500/50 shadow-[0_0_10px_rgba(14,165,233,0.8)]"
        />
      )}

      {/* Piece (Only if handled by Square, false if absolute) */}
      <div className="w-full h-full p-0.5 z-10">
        <AnimatePresence mode="popLayout">
          {showPiece && piece && (
            <motion.div
              key={`${piece.type}-${piece.color}-${square}`} // Key changes when piece moves to new square? No.
              // We want the PIECE to move.
              // If we use layoutId, we need a stable ID for the piece.
              // Chess.js doesn't provide stable IDs for pieces easily.
              // We'll rely on simple mounting animation for now.
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", bounce: 0.3 }}
              className="w-full h-full"
            >
              <Piece
                type={piece.type}
                color={piece.color}
                square={square}
                onDragStart={() => onClick()} // Select on start
                onDragEnd={(_, info) => {
                  // This is a bit hacky but works surprisingly well for "impressive" fluid UI without dnd-kit overhead
                  const elements = document.elementsFromPoint(
                    info.point.x,
                    info.point.y
                  );
                  const targetSquare = elements
                    .find((el) => el.hasAttribute("data-square"))
                    ?.getAttribute("data-square");
                  if (targetSquare && targetSquare !== square) {
                    // We need a way to bubble this up.
                    // Since specific Square doesn't know about `makeMove`, we rely on `handleSquareClick` logic if we just Select then Click?
                    // No, drag needs direct action.
                    // We need to pass a "onDrop" prop to Square or use context.
                    // For now, let's dispatch a custom event or assuming we can pass a prop.
                    // I will update SquareProps to include onDrop.
                    // But first let's see if I can just pass it through.
                    // Wait, I can't easily change prop-drilling without updating Board too.
                    // I will dispatch a custom event for simplicity in this "hacky but cool" step or use a callback.

                    const dropEvent = new CustomEvent("piece-drop", {
                      detail: { from: square, to: targetSquare },
                    });
                    window.dispatchEvent(dropEvent);
                  }
                }}
              />

              {/* Check Glow */}
              {isCheck && piece.type === "k" && (
                <motion.div
                  className="absolute inset-0 rounded-full bg-red-500/50 blur-xl -z-10"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
