import React from "react";
import { motion, useDragControls } from "framer-motion";
import { ChessPieces } from "../../game/pieces";

interface PieceProps {
  type: "p" | "n" | "b" | "r" | "q" | "k";
  color: "w" | "b";
  square: string;
  onDragStart?: () => void;
  onDragEnd?: (e: MouseEvent | TouchEvent | PointerEvent, info: any) => void;
  onClick?: () => void;
}

export const Piece: React.FC<PieceProps> = ({
  type,
  color,
  square,
  onDragStart,
  onDragEnd,
  onClick,
}) => {
  const PieceComponent = ChessPieces[color][type];
  const controls = useDragControls();

  return (
    <motion.div
      drag
      dragControls={controls}
      dragSnapToOrigin
      dragElastic={0.1}
      dragMomentum={false}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onTap={onClick}
      onClick={onClick}
      layoutId={`piece-${square}`} // We need layoutId for smooth transitions, but unrelated to drag logic mostly
      className="w-full h-full cursor-grab active:cursor-grabbing p-1 relative z-50 touch-none"
      whileHover={{
        scale: 1.15,
        filter: "drop-shadow(0 0 8px rgba(255,255,255,0.4))",
      }}
      whileDrag={{
        scale: 1.25,
        cursor: "grabbing",
        zIndex: 100,
        filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.5))",
      }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <PieceComponent />
    </motion.div>
  );
};
