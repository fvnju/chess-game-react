import React from "react";
import type { Piece } from "chess.js";
import { ChessPieces } from "../../game/pieces"; // Fixed relative import
import { motion } from "framer-motion";

interface CapturedPiecesProps {
  captured: { type: Piece["type"]; color: "w" | "b" }[];
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({ captured }) => {
  return (
    <div className="flex flex-wrap gap-1 h-8 max-w-[300px]">
      {captured.map((p, i) => {
        const PieceIcon = ChessPieces[p.color][p.type]; // Wait, we want to show the piece ITSELF (the captured one).
        // p.color is the color of the captured piece.
        // If we are showing "White's captured pieces" (pieces White has), they are BLACK pieces.

        return (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`w-6 h-6 drop-shadow-md rounded-full ${
              p.color === "b"
                ? "bg-white/20 shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                : ""
            }`}
          >
            <PieceIcon />
          </motion.div>
        );
      })}
    </div>
  );
};
