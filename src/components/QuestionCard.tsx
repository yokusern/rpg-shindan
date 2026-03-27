"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Question } from "@/lib/data";

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (weights: Record<string, number>) => void;
}

export default function QuestionCard({
  question,
  currentIndex,
  totalQuestions,
  onAnswer,
}: QuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      className="flex flex-col space-y-8 w-full max-w-lg mx-auto"
    >
      <div className="flex justify-between items-end">
        <span className="text-xs pixel-font text-gray-500">
          QUEST {currentIndex + 1} / {totalQuestions}
        </span>
        <div className="w-32 h-2 bg-gray-800 border border-gray-600">
          <motion.div
            className="h-full bg-green-500"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="rpg-box min-h-[120px] flex items-center">
        <p className="text-xl leading-relaxed cursor-blink">
          {question.text}
        </p>
      </div>

      <div className="grid gap-4">
        {question.options.map((option, idx) => (
          <motion.button
            key={idx}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onAnswer(option.weights)}
            className="rpg-button text-left flex items-start space-x-4 p-4"
          >
            <span className="pixel-font text-yellow-400 mt-1">
              {String.fromCharCode(65 + idx)}
            </span>
            <span className="text-lg">{option.text}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
