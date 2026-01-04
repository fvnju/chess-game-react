import { useState, useEffect } from "react";
import { Square } from "./Square";
import type { Square as SquareType, Chess } from "chess.js";
import { motion } from "framer-motion";
import type { PieceState } from "../../hooks/useGame"; // Type-only import
import { Piece } from "./Piece";

interface BoardProps {
  game: Chess;
  turn: "w" | "b";
  isCheck: boolean;
  isCheckmate: boolean;
  makeMove: (from: SquareType, to: SquareType, promotion?: string) => boolean;
  pieces: PieceState[];
  lastMove: { from: string; to: string } | null;
}

export const Board: React.FC<BoardProps> = ({
  game,
  turn,
  isCheck,
  // isCheckmate,
  makeMove,
  pieces,
  lastMove,
}) => {
  // Local state for UI interaction (selection) is fine to keep here
  const [selectedSquare, setSelectedSquare] = useState<SquareType | null>(null);
  const [validMoves, setValidMoves] = useState<SquareType[]>([]);

  // Board layout
  const rows = ["8", "7", "6", "5", "4", "3", "2", "1"];
  const cols = ["a", "b", "c", "d", "e", "f", "g", "h"];

  // Last move is now passed via props to support history navigation visuals
  // const history = game.history({ verbose: true });
  // const lastMove = history.length > 0 ? history[history.length - 1] : null;

  // Drag and Drop Handler Listener
  useEffect(() => {
    const handleDrop = (e: any) => {
      const { from, to } = e.detail;
      makeMove(from, to);
      setSelectedSquare(null);
      setValidMoves([]);
    };

    window.addEventListener("piece-drop", handleDrop);
    return () => window.removeEventListener("piece-drop", handleDrop);
  }, [makeMove]);

  const handleSquareClick = (square: SquareType) => {
    // Check if clicked on a piece or empty square
    // Logic remains similar: selection phase vs move phase

    // If we have a selection...
    if (selectedSquare) {
      // If valid move target
      if (validMoves.includes(square)) {
        makeMove(selectedSquare, square);
        setSelectedSquare(null);
        setValidMoves([]);
        return;
      }
      // If re-selecting (clicking same piece or another friendly piece)
      // Check if square has friendly piece
      const piece = game.get(square);
      if (piece && piece.color === turn) {
        // Change selection
        setSelectedSquare(square);
        const moves = game
          .moves({ square, verbose: true })
          .map((m) => m.to as SquareType);
        setValidMoves(moves);
        return;
      }
      // Else deselect
      setSelectedSquare(null);
      setValidMoves([]);
    } else {
      // No selection, try to select
      const piece = game.get(square);
      if (piece && piece.color === turn) {
        setSelectedSquare(square);
        const moves = game
          .moves({ square, verbose: true })
          .map((m) => m.to as SquareType);
        setValidMoves(moves);
      }
    }
  };

  return (
    <motion.div
      className="relative p-6 rounded-3xl bg-[#16292e] shadow-2xl border border-white/5 select-none w-full h-full"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Board Grid */}
      <div className="grid grid-cols-8 grid-rows-8 w-full h-full rounded-lg overflow-hidden border-4 border-[#16292e] relative">
        {rows.map((row, rowIndex) =>
          cols.map((col, colIndex) => {
            const square = `${col}${row}` as SquareType;
            const isLight = (rowIndex + colIndex) % 2 === 0;
            const piece = game.get(square) || null; // Fix undefined check

            return (
              <Square
                key={square}
                square={square}
                piece={piece}
                isValidMove={validMoves.includes(square)}
                isLastMove={
                  lastMove?.from === square || lastMove?.to === square
                }
                isSelected={selectedSquare === square}
                isCheck={isCheck}
                color={isLight ? "light" : "dark"}
                onClick={() => handleSquareClick(square)}
                showPiece={false}
              />
            );
          })
        )}

        {/* Absolute Pieces Layer */}
        {pieces.map((p) => {
          const colIndex = cols.indexOf(p.square[0]);
          const rowIndex = rows.indexOf(p.square[1]);
          return (
            <motion.div
              key={p.id}
              layoutId={p.id} // Enable magic motion!
              className="absolute w-[12.5%] h-[12.5%] z-10 pointer-events-auto"
              initial={false}
              animate={{
                left: `${colIndex * 12.5}%`,
                top: `${rowIndex * 12.5}%`,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
              <Piece
                type={p.type as any} // Cast safely, Chess types vs Piece types
                color={p.color}
                square={p.square}
                onDragStart={() => handleSquareClick(p.square)}
                onClick={() => handleSquareClick(p.square)}
                onDragEnd={(_, info) => {
                  // Hide the dragged piece temporarily to find what's underneath?
                  // No, elementsFromPoint returns stack.
                  const elements = document.elementsFromPoint(
                    info.point.x,
                    info.point.y
                  );
                  const targetSquare = elements
                    .find((el) => el.hasAttribute("data-square"))
                    ?.getAttribute("data-square") as SquareType | undefined;

                  if (targetSquare && targetSquare !== p.square) {
                    makeMove(p.square, targetSquare);
                    setSelectedSquare(null);
                    setValidMoves([]);
                  }
                }}
              />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
