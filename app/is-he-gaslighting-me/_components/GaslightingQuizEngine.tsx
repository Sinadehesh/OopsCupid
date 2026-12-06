"use client";
import { GameQuestion, GameLoading } from "@/components/quiz/GameQuiz";
import React, { useEffect, useState } from "react";
import { gaslightingQuestions } from "@/lib/psychometrics/gaslighting/questions";
import { calculateGaslightingScore } from "@/lib/psychometrics/gaslighting/scoring";
import GaslightingReport from "./GaslightingReport";
import { saveQuizResult, loadQuizResult, QUIZ_KEYS } from "@/lib/quizResults";

export default function GaslightingQuizEngine() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [finalAnswers, setFinalAnswers] = useState<number[]>([]);
  const [restored, setRestored] = useState<any>(null);

  // Returning from checkout lands on the result, not question one.
  useEffect(() => {
    const saved = loadQuizResult(QUIZ_KEYS.gaslighting);
    if (saved) {
      setRestored(saved);
      setIsFinished(true);
    }
  }, []);

  const handleAnswer = (score: number) => {
    const newAnswers = [...answers, score];
    if (currentQ < gaslightingQuestions.length - 1) {
      setAnswers(newAnswers);
      setCurrentQ(currentQ + 1);
    } else {
      // Straight to the result. There used to be a "Where should we send your
      // report?" email screen here, but no report was ever emailed, so it was
      // a promise the site didn't keep.
      setFinalAnswers(newAnswers);
      setAnswers(newAnswers);
      saveQuizResult(QUIZ_KEYS.gaslighting, calculateGaslightingScore(newAnswers));
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const result = restored ?? calculateGaslightingScore(finalAnswers);
    return <GaslightingReport result={result} />;
  }


  return (
    <div className="bg-[#FFF4FA] px-3 py-8 md:py-12 overflow-x-hidden">
      <GameQuestion
        name="Is he gaslighting you?"
        emoji="🌀"
        index={currentQ}
        total={gaslightingQuestions.length}
        text={gaslightingQuestions[currentQ].text}
        options={[{ label: "Never", value: 0 }, { label: "Rarely", value: 1 }, { label: "Sometimes", value: 2 }, { label: "Often", value: 3 }, { label: "Very often", value: 4 }]}
        onAnswer={(v) => handleAnswer(Number(v))}
      />
    </div>
  );
}
