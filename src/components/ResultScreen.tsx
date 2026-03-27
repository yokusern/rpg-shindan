"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Character } from "@/lib/data";
import { toPng } from "html-to-image";
import confetti from "canvas-confetti";
import { Share2, Download, RefreshCcw } from "lucide-react";

interface ResultScreenProps {
  character: Character;
  onRestart: () => void;
}

export default function ResultScreen({ character, onRestart }: ResultScreenProps) {
  const resultRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleDownload = async () => {
    if (resultRef.current === null) return;
    setIsExporting(true);
    try {
      const dataUrl = await toPng(resultRef.current, { cacheBust: true });
      const link = document.createElement("a");
      link.download = `rpg-vilager-${character.id}.png`;
      link.href = dataUrl;
      link.click();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err) {
      console.error("Oops, something went wrong!", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "RPG村人診断結果",
          text: `私のRPG村人属性は「${character.name}」でした！ #RPG村人診断`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share failed", err);
      }
    } else {
      handleDownload();
    }
  };

  return (
    <div className="flex flex-col items-center space-y-8 pb-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Result Card for Screenshot */}
        <div
          ref={resultRef}
          className="rpg-box bg-slate-900 border-4 border-white p-6 space-y-6 instagram-story-size flex flex-col items-center justify-between text-center overflow-hidden"
        >
          <div className="space-y-2">
            <p className="pixel-font text-xs text-yellow-400">YOUR ROLE IS...</p>
            <h2 className="text-2xl font-bold pixel-font leading-tight text-white px-2">
              【{character.name}】
            </h2>
          </div>

          <div className="text-8xl my-4 filter drop-shadow-lg animate-bounce">
            {character.image}
          </div>

          <div className="space-y-4 text-left w-full">
            <div className="bg-black/50 p-4 border-2 border-white/30 rounded-lg">
              <p className="text-sm font-bold text-yellow-400 mb-2">▼ 特徴</p>
              <p className="text-sm leading-relaxed">{character.description}</p>
            </div>

            <div className="bg-black/50 p-4 border-2 border-white/30 rounded-lg">
              <p className="text-sm font-bold text-green-400 mb-2">▼ 友達への一言</p>
              <p className="text-sm italic">{character.messageToFriend}</p>
            </div>
          </div>

          <div className="w-full pt-4 border-t border-white/20 flex justify-between items-center px-2">
            <span className="text-[10px] pixel-font text-gray-500">#RPG村人診断</span>
            <span className="text-[10px] pixel-font text-gray-500">Created by @[YourID]</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <button
          onClick={handleShare}
          className="rpg-button flex items-center justify-center space-x-2 text-sm"
        >
          <Share2 size={16} />
          <span>SHARE</span>
        </button>
        <button
          onClick={handleDownload}
          disabled={isExporting}
          className="rpg-button flex items-center justify-center space-x-2 text-sm"
        >
          <Download size={16} />
          <span>{isExporting ? "EXPORTING..." : "SAVE IMAGE"}</span>
        </button>
      </div>

      <button
        onClick={onRestart}
        className="text-gray-400 hover:text-white flex items-center space-x-2 text-xs pixel-font transition-colors"
      >
        <RefreshCcw size={12} />
        <span>RETRY QUEST</span>
      </button>
    </div>
  );
}
