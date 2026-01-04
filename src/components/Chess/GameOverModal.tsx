import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, RotateCcw, XCircle } from "lucide-react";

interface GameOverModalProps {
  isOpen: boolean;
  winner: "w" | "b" | "draw" | null;
  reason: string; // "Checkmate", "Resignation", "Draw"
  player1Name: string;
  player2Name: string;
  onRestart: () => void;
  onClose: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isOpen,
  winner,
  reason,
  player1Name,
  player2Name,
  onRestart,
  onClose,
}) => {
  if (!isOpen) return null;

  const winnerName =
    winner === "w" ? player1Name : winner === "b" ? player2Name : null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-[#16292e] border border-white/10 p-8 rounded-3xl shadow-2xl max-w-md w-full text-center relative overflow-hidden"
        >
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-sky-500/20 rounded-full blur-3xl -z-10" />

          {winner === "draw" ? (
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-white/5">
              <span className="text-4xl">🤝</span>
            </div>
          ) : (
            <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-4 ring-yellow-500/20">
              <Trophy className="w-10 h-10 text-yellow-500" />
            </div>
          )}

          <h2 className="text-3xl font-bold text-[#e8edcf] mb-2">
            {winner === "draw" ? "Game Drawn" : `${winnerName} Wins!`}
          </h2>
          <p className="text-white/50 text-lg mb-8 font-medium">{reason}</p>

          <div className="flex flex-col gap-3">
            <button
              onClick={onRestart}
              className="w-full py-4 rounded-xl bg-[#e8edcf] text-[#16292e] font-bold text-lg hover:bg-white transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Play Again
            </button>
            <button
              onClick={onClose}
              className="w-full py-4 rounded-xl bg-white/5 text-white/70 font-bold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <XCircle className="w-5 h-5" />
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
