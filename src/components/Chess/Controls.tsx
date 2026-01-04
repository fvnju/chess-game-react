import React from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Flag } from "lucide-react";

interface ControlsProps {
  onBack: () => void;
  onForward: () => void;
  onReset: () => void;
  onResign: () => void;
  canGoBack: boolean;
  canGoForward: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  onBack,
  onForward,
  onReset,
  onResign,
  canGoBack,
  canGoForward,
}) => {
  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      <button
        onClick={onBack}
        disabled={!canGoBack}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          canGoBack
            ? "bg-[#1f363d] hover:bg-[#2a454d] text-emerald-100 shadow-lg cursor-pointer"
            : "bg-[#16292e] text-white/10 cursor-not-allowed"
        }`}
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={onForward}
        disabled={!canGoForward}
        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
          canGoForward
            ? "bg-[#1f363d] hover:bg-[#2a454d] text-emerald-100 shadow-lg cursor-pointer"
            : "bg-[#16292e] text-white/10 cursor-not-allowed"
        }`}
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <button
        onClick={onReset}
        className="w-12 h-12 rounded-full bg-[#1f363d] hover:bg-[#2a454d] text-emerald-100 shadow-lg flex items-center justify-center transition-all"
        title="Reset Game"
      >
        <RotateCcw className="w-5 h-5" />
      </button>

      <button
        onClick={onResign}
        className="w-12 h-12 rounded-full bg-[#1f363d] hover:bg-[#2a454d] text-emerald-100 shadow-lg flex items-center justify-center transition-all"
        title="Resign / Draw"
      >
        <Flag className="w-5 h-5" />
      </button>
    </div>
  );
};
