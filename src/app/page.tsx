"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { QUESTIONS, CHARACTERS, Character } from "@/lib/data";
import StartScreen from "@/components/StartScreen";
import QuestionCard from "@/components/QuestionCard";
import ResultScreen from "@/components/ResultScreen";

export default function Home() {
  const [step, setStep] = useState<"start" | "question" | "result">("start");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Character | null>(null);

  const handleStart = () => {
    setStep("question");
    setCurrentQuestionIndex(0);
    setScores({});
  };

  const handleAnswer = (weights: Record<string, number>) => {
    const newScores = { ...scores };
    Object.entries(weights).forEach(([charId, weight]) => {
      newScores[charId] = (newScores[charId] || 0) + weight;
    });
    setScores(newScores);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      calculateResult(newScores);
    }
  };

  const calculateResult = (finalScores: Record<string, number>) => {
    let maxScore = -1;
    let selectedCharId = CHARACTERS[0].id;

    // Find character with highest score. If tied, use the first one encountered.
    Object.entries(finalScores).forEach(([charId, score]) => {
      if (score > maxScore) {
        maxScore = score;
        selectedCharId = charId;
      }
    });

    const character = CHARACTERS.find(c => c.id === selectedCharId) || CHARACTERS[0];
    setResult(character);
    setStep("result");
  };

  const handleRestart = () => {
    setStep("start");
    setResult(null);
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-yellow-400 selection:text-black overflow-x-hidden">
      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
        <AnimatePresence mode="wait">
          {step === "start" && (
            <StartScreen key="start" onStart={handleStart} />
          )}

          {step === "question" && (
            <QuestionCard
              key={QUESTIONS[currentQuestionIndex].id}
              question={QUESTIONS[currentQuestionIndex]}
              currentIndex={currentQuestionIndex}
              totalQuestions={QUESTIONS.length}
              onAnswer={handleAnswer}
            />
          )}

          {step === "result" && result && (
            <ResultScreen
              key="result"
              character={result}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Background decor */}
      <div className="fixed inset-0 -z-10 opacity-20 pointer-events-none select-none">
        <div className="absolute top-[10%] left-[10%] text-4xl">⚔️</div>
        <div className="absolute bottom-[20%] right-[10%] text-4xl">🏰</div>
        <div className="absolute top-[50%] left-[-10px] text-4xl rotate-12">🐉</div>
        <div className="absolute top-[20%] right-[20%] text-4xl -rotate-12">🧪</div>
        <div className="absolute bottom-[10%] left-[20%] text-4xl rotate-45">💎</div>
      </div>
    </main>
  );
}
