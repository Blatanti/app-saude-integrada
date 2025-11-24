"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Play, Pause, Wind, Volume2, Sparkles, ChevronRight } from "lucide-react";

export default function WindDown() {
  const [mounted, setMounted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(1800); // 30 minutos em segundos

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const sessions = [
    {
      title: "Respiração Profunda",
      duration: "5 min",
      icon: Wind,
      color: "from-blue-400 to-cyan-400",
    },
    {
      title: "Sons da Natureza",
      duration: "10 min",
      icon: Volume2,
      color: "from-green-400 to-emerald-400",
    },
    {
      title: "Alongamento Leve",
      duration: "8 min",
      icon: Sparkles,
      color: "from-purple-400 to-pink-400",
    },
    {
      title: "Meditação Curta",
      duration: "7 min",
      icon: Sparkles,
      color: "from-indigo-400 to-purple-400",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0E0F13] to-[#1A1C22] text-white">
      <header className="sticky top-0 z-50 bg-[#0E0F13]/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#9CA3AF] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            <h1 className="text-xl font-semibold">Wind Down</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Ilustração no topo */}
        <div
          className={`relative h-48 mb-8 rounded-[26px] overflow-hidden transition-all duration-700 ${
            mounted ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/20 to-[#A5B4FC]/20 backdrop-blur-sm">
            <div className="absolute top-8 right-12 w-20 h-20 bg-yellow-200 rounded-full opacity-80 animate-pulse" />
            <div className="absolute top-16 left-16 w-2 h-2 bg-white rounded-full animate-[twinkle_2s_ease-in-out_infinite]" />
            <div className="absolute top-24 right-32 w-2 h-2 bg-white rounded-full animate-[twinkle_2.5s_ease-in-out_infinite]" />
            <div className="absolute bottom-12 left-24 w-2 h-2 bg-white rounded-full animate-[twinkle_3s_ease-in-out_infinite]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-semibold mb-2">Prepare-se para uma noite tranquila</p>
                <p className="text-[#A5B4FC]">Relaxe corpo e mente</p>
              </div>
            </div>
          </div>
        </div>

        {/* Timer de relaxamento */}
        <div
          className={`bg-white/5 backdrop-blur-sm rounded-[26px] p-8 mb-6 transition-all duration-500 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="text-center mb-6">
            <p className="text-sm text-[#A5B4FC] mb-2">Tempo restante</p>
            <p className="text-6xl font-bold bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] bg-clip-text text-transparent">
              {formatTime(timeRemaining)}
            </p>
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:shadow-[#6366F1]/50 transition-all hover:scale-110 active:scale-95"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>
          </div>

          <div className="mt-6 w-full bg-white/10 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-full transition-all duration-300"
              style={{ width: `${((1800 - timeRemaining) / 1800) * 100}%` }}
            />
          </div>
        </div>

        {/* Sessões recomendadas */}
        <div
          className={`mb-6 transition-all duration-500 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold mb-4">Sessões Recomendadas</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sessions.map((session, index) => (
              <button
                key={session.title}
                className="bg-white/5 backdrop-blur-sm rounded-[20px] p-5 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] active:scale-95 text-left"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${session.color} rounded-2xl flex items-center justify-center mb-3`}>
                  <session.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold mb-1">{session.title}</h4>
                <p className="text-sm text-[#A5B4FC]">{session.duration}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Botão Personalizar */}
        <Link
          href="/sono/wind-down/personalizar"
          className={`block bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-[20px] p-5 hover:shadow-2xl hover:shadow-[#6366F1]/30 transition-all duration-300 hover:scale-[1.02] active:scale-95 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-1">Personalizar Rotina</h3>
              <p className="text-sm text-white/80">Crie sua rotina ideal de Wind Down</p>
            </div>
            <ChevronRight className="w-6 h-6" />
          </div>
        </Link>
      </main>

      <style jsx global>{`
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
          }
        }
      `}</style>
    </div>
  );
}
