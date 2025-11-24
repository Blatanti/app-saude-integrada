"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Play, Pause, RotateCcw } from "lucide-react";

interface MeditationPlayerProps {
  onBack: () => void;
  meditation: {
    name: string;
    duration: string;
    gradient: string;
  };
}

export default function MeditationPlayerScreen({ onBack, meditation }: MeditationPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentPhrase, setCurrentPhrase] = useState(0);

  const phrases = [
    "Respire fundo e relaxe...",
    "Sinta o ar entrando e saindo...",
    "Deixe seus pensamentos fluírem...",
    "Você está no momento presente...",
    "Sinta a paz interior crescer...",
    "Cada respiração traz calma..."
  ];

  const totalSeconds = parseInt(meditation.duration) * 60;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && progress < 100) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + (100 / totalSeconds);
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, progress, totalSeconds]);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 5000);
    return () => clearInterval(phraseInterval);
  }, [phrases.length]);

  const handleReset = () => {
    setProgress(0);
    setIsPlaying(false);
  };

  const remainingSeconds = Math.floor((totalSeconds * (100 - progress)) / 100);
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <div className={`h-screen bg-gradient-to-br ${meditation.gradient} relative overflow-hidden`}>
      {/* Fundo animado respirante */}
      <div className="absolute inset-0 bg-white/10 animate-pulse" style={{ animationDuration: "4s" }} />
      
      {/* Header */}
      <div className="relative z-10 px-6 pt-12 pb-6 flex items-center justify-between animate-fade-down">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-semibold text-white">
          {meditation.name}
        </h1>
        <div className="w-10" />
      </div>

      {/* Conteúdo central */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[calc(100vh-200px)] px-6">
        {/* Timer circular */}
        <div className="relative w-64 h-64 mb-12">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="8"
              fill="none"
            />
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="white"
              strokeWidth="8"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 120}`}
              strokeDashoffset={`${2 * Math.PI * 120 * (1 - progress / 100)}`}
              className="transition-all duration-1000 ease-linear"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl font-bold text-white mb-2">
                {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
              </div>
              <div className="text-white/80 text-sm">
                {progress === 100 ? "Concluído!" : "restantes"}
              </div>
            </div>
          </div>
        </div>

        {/* Frase motivacional */}
        <div className="text-center mb-12 animate-fade-up">
          <p className="text-2xl text-white font-light px-8 transition-all duration-500">
            {phrases[currentPhrase]}
          </p>
        </div>

        {/* Controles */}
        <div className="flex items-center space-x-6">
          <button
            onClick={handleReset}
            className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            <RotateCcw className="w-6 h-6 text-white" />
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 rounded-full bg-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-purple-600" />
            ) : (
              <Play className="w-8 h-8 text-purple-600 ml-1" />
            )}
          </button>
          
          <div className="w-14" />
        </div>
      </div>

      {/* Ondas respiratórias */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-30">
        <svg className="w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,50 Q300,0 600,50 T1200,50 L1200,120 L0,120 Z"
            fill="white"
            className="animate-pulse"
            style={{ animationDuration: "3s" }}
          />
        </svg>
      </div>
    </div>
  );
}
