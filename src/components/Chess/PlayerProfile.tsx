import React, { useState, useEffect } from "react";
import { Camera, Edit2 } from "lucide-react";
import { motion } from "framer-motion";

interface PlayerProfileProps {
  id: string; // 'player1' or 'player2'
  name: string;
  onNameChange: (newName: string) => void;
  defaultImage: string;
  isCurrentTurn: boolean;
  align?: "left" | "right";
}

export const PlayerProfile: React.FC<PlayerProfileProps> = ({
  id,
  name,
  onNameChange,
  defaultImage,
  isCurrentTurn,
  align = "left",
}) => {
  const [image, setImage] = useState(defaultImage);
  const [isEditing, setIsEditing] = useState(false);

  // Load image from local storage
  useEffect(() => {
    const savedImage = localStorage.getItem(`chess-${id}-image`);
    if (savedImage) setImage(savedImage);
  }, [id]);

  const handleNameSave = () => {
    setIsEditing(false);
    // Name is already updated via onNameChange during basic typing,
    // but maybe we want to commit it to localStorage here if we were doing that inside?
    // The parent App handles persistence.
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImage(result);
        localStorage.setItem(`chess-${id}-image`, result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div
      className={`flex items-center gap-4 ${
        align === "right" ? "flex-row-reverse text-right" : "flex-row text-left"
      }`}
    >
      {/* Avatar */}
      <div className="relative group">
        <motion.div
          animate={{
            boxShadow: isCurrentTurn
              ? "0 0 15px rgba(255, 255, 255, 0.4)"
              : "0 0 0px rgba(0,0,0,0)",
            scale: isCurrentTurn ? 1.05 : 1,
          }}
          className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 relative bg-slate-800"
        >
          <img src={image} alt={name} className="w-full h-full object-cover" />

          <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
            <Camera className="w-6 h-6 text-white" />
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </label>
        </motion.div>
      </div>

      {/* Info */}
      <div className="flex flex-col">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <input
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              className="bg-transparent border-b border-white/50 text-white font-bold outline-none w-32"
              autoFocus
              onBlur={handleNameSave}
              onKeyDown={(e) => e.key === "Enter" && handleNameSave()}
            />
          </div>
        ) : (
          <h3
            className="text-white font-bold text-lg flex items-center gap-2 cursor-pointer group"
            onClick={() => setIsEditing(true)}
          >
            {name}
            <Edit2 className="w-3 h-3 opacity-0 group-hover:opacity-50" />
          </h3>
        )}
        <span className="text-white/50 text-sm font-medium">Rating: 1200</span>
      </div>
    </div>
  );
};
