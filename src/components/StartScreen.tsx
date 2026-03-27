"use client";

import { motion } from "framer-motion";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8"
    >
      <div className="space-y-4">
        <h2 className="text-sm pixel-font text-gray-400">INSTAGRAM SPECIAL</h2>
        <h1 className="text-4xl md:text-5xl font-bold leading-tight pixel-font italic text-yellow-400 drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
          もしもあなたが<br />
          RPGの村人だったら<br />
          診断
        </h1>
      </div>

      <div className="rpg-box max-w-sm">
        <p className="text-lg leading-relaxed">
          勇者でも魔王でもない、<br />
          名もなき「村人」としての<br />
          あなたの本当の姿を暴きます。
        </p>
      </div>

      <button
        onClick={onStart}
        className="rpg-button text-2xl pixel-font py-6 animate-pulse"
      >
        START GAME
      </button>

      <p className="text-xs text-gray-500 pixel-font">
        (C) 2026 VILLAGER DIAGNOSIS
      </p>
    </motion.div>
  );
}
