"use client";

import { useState } from "react";
import { ArrowLeft, Camera, Sparkles, Scan } from "lucide-react";

interface FacialAnalysisProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export default function FacialAnalysisScreen({ onBack, onNavigate }: FacialAnalysisProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  const handleAnalyze = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onNavigate("facial-results");
          }, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 relative overflow-hidden">
      {/* Efeitos de fundo */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent" />
      
      {/* Header */}
      <div className="relative z-10 px-6 pt-12 pb-6 flex items-center justify-between animate-fade-down">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-purple-300 animate-pulse" />
          <h1 className="text-xl font-semibold text-white">
            Análise Facial IA
          </h1>
        </div>
        <div className="w-10" />
      </div>

      {/* Área da câmera */}
      <div className="relative z-10 flex flex-col items-center justify-center h-[calc(100vh-200px)] px-6">
        {!isScanning ? (
          <>
            {/* Moldura de rosto AR */}
            <div className="relative w-72 h-96 mb-8">
              <div className="absolute inset-0 rounded-[40px] border-4 border-purple-400/50 animate-pulse" />
              <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-purple-400 rounded-tl-[40px]" />
              <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-purple-400 rounded-tr-[40px]" />
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-purple-400 rounded-bl-[40px]" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-purple-400 rounded-br-[40px]" />
              
              {/* Ícone de rosto */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Camera className="w-24 h-24 text-white/30" />
              </div>
              
              {/* Linhas de scan */}
              <div className="absolute inset-0 overflow-hidden rounded-[40px]">
                <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-scan" />
              </div>
            </div>

            {/* Instruções */}
            <div className="text-center mb-8 animate-fade-up">
              <p className="text-white text-xl font-medium mb-2">
                Posicione seu rosto dentro da moldura
              </p>
              <p className="text-white/70 text-sm">
                Certifique-se de estar em um local bem iluminado
              </p>
            </div>

            {/* Botão Analisar */}
            <button
              onClick={handleAnalyze}
              className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-semibold text-white shadow-2xl hover:shadow-purple-500/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center space-x-3"
            >
              <Scan className="w-6 h-6" />
              <span>Analisar rosto</span>
            </button>
          </>
        ) : (
          <>
            {/* Animação de scan */}
            <div className="relative w-72 h-96 mb-8">
              <div className="absolute inset-0 rounded-[40px] border-4 border-purple-400 overflow-hidden">
                {/* Linha de scan vertical */}
                <div
                  className="absolute w-full h-2 bg-gradient-to-r from-transparent via-purple-400 to-transparent shadow-lg shadow-purple-500/50"
                  style={{
                    top: `${scanProgress}%`,
                    transition: "top 0.05s linear"
                  }}
                />
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-purple-500/20 animate-pulse" />
              </div>
              
              {/* Partículas */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-purple-400 rounded-full animate-ping"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.2}s`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Progresso */}
            <div className="text-center animate-fade-up">
              <p className="text-white text-2xl font-bold mb-2">
                {scanProgress}%
              </p>
              <p className="text-white/70 text-sm">
                Analisando características faciais...
              </p>
            </div>
          </>
        )}
      </div>

      {/* Features */}
      {!isScanning && (
        <div className="relative z-10 px-6 pb-8">
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Simetria", icon: "⚖️" },
              { label: "Fadiga", icon: "😴" },
              { label: "Hidratação", icon: "💧" },
              { label: "Postura", icon: "🧘" },
              { label: "Expressão", icon: "😊" },
              { label: "Energia", icon: "⚡" }
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 text-center animate-fade-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-2xl mb-1">{feature.icon}</div>
                <p className="text-white text-xs">{feature.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes scan {
          0% {
            top: 0;
          }
          100% {
            top: 100%;
          }
        }
        
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
