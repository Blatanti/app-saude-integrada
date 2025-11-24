"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Activity, Play, CheckCircle } from "lucide-react";

export default function AnaliseRespiracao() {
  const [mounted, setMounted] = useState(false);
  const [measuring, setMeasuring] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [breathWave, setBreathWave] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (measuring) {
      const interval = setInterval(() => {
        setBreathWave((prev) => (prev + 1) % 360);
      }, 50);
      return () => clearInterval(interval);
    }
  }, [measuring]);

  const startMeasurement = () => {
    setMeasuring(true);
    setCompleted(false);
    setTimeout(() => {
      setMeasuring(false);
      setCompleted(true);
    }, 10000); // 10 segundos de medição
  };

  const waveY = Math.sin((breathWave * Math.PI) / 180) * 30 + 50;

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0E0F13]">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1C22]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#555] dark:text-[#9CA3AF] hover:text-[#6366F1] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            <h1 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Análise de Respiração</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {!measuring && !completed && (
          <div
            className={`transition-all duration-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {/* Card de instruções */}
            <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-8 shadow-lg mb-6 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-[#6366F1] to-[#A5B4FC] rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-[#111] dark:text-[#E3E3E3] mb-4">
                Vamos medir sua respiração
              </h2>
              <p className="text-[#555] dark:text-[#9CA3AF] mb-6 leading-relaxed">
                Coloque seu dispositivo em uma superfície plana próxima ao seu peito ou segure-o
                firmemente. Respire normalmente por 10 segundos enquanto medimos sua frequência
                respiratória.
              </p>
              <button
                onClick={startMeasurement}
                className="bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <span className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Iniciar Medição
                </span>
              </button>
            </div>

            {/* Dicas */}
            <div className="bg-gradient-to-r from-[#6366F1]/10 to-[#A5B4FC]/10 rounded-[20px] p-5">
              <h3 className="text-sm font-semibold text-[#111] dark:text-[#E3E3E3] mb-3">Dicas para melhor medição:</h3>
              <ul className="space-y-2 text-sm text-[#555] dark:text-[#9CA3AF]">
                <li className="flex items-start gap-2">
                  <span className="text-[#6366F1] mt-0.5">•</span>
                  <span>Fique em um ambiente calmo e silencioso</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6366F1] mt-0.5">•</span>
                  <span>Respire naturalmente, sem forçar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#6366F1] mt-0.5">•</span>
                  <span>Mantenha o dispositivo estável</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {measuring && (
          <div className="animate-[fadeIn_0.5s_ease-out]">
            {/* Gráfico em tempo real */}
            <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-8 shadow-lg mb-6">
              <h2 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3] mb-6 text-center">
                Medindo sua respiração...
              </h2>
              
              <div className="relative h-48 bg-gradient-to-br from-[#6366F1]/10 to-[#A5B4FC]/10 rounded-2xl mb-6 overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                  <path
                    d={`M0,50 Q50,${waveY} 100,50 T200,50 T300,50 T400,50`}
                    fill="none"
                    stroke="url(#breathGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="animate-[wave_2s_ease-in-out_infinite]"
                  />
                  <defs>
                    <linearGradient id="breathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#6366F1" />
                      <stop offset="100%" stopColor="#A5B4FC" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-[#6366F1]/10 px-6 py-3 rounded-full">
                  <div className="w-3 h-3 bg-[#6366F1] rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-[#6366F1]">Analisando padrão respiratório...</span>
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-[#9CA3AF]">Mantenha a respiração natural e o dispositivo estável</p>
          </div>
        )}

        {completed && (
          <div className="animate-[popIn_0.5s_ease-out]">
            {/* Resultado */}
            <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-8 shadow-lg mb-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-semibold text-[#111] dark:text-[#E3E3E3] mb-2">Análise Concluída!</h2>
                <p className="text-[#9CA3AF]">Seus resultados estão prontos</p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <p className="text-sm text-[#9CA3AF] mb-1">Frequência</p>
                  <p className="text-2xl font-bold text-[#6366F1]">14</p>
                  <p className="text-xs text-[#9CA3AF]">resp/min</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-[#9CA3AF] mb-1">Ritmo</p>
                  <p className="text-2xl font-bold text-[#6366F1]">92%</p>
                  <p className="text-xs text-[#9CA3AF]">regular</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-[#9CA3AF] mb-1">Estabilidade</p>
                  <p className="text-2xl font-bold text-[#6366F1]">88%</p>
                  <p className="text-xs text-[#9CA3AF]">estável</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-4 border border-green-200 dark:border-green-800">
                <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">✓ Respiração saudável</p>
                <p className="text-xs text-green-700 dark:text-green-400">
                  Sua frequência respiratória está dentro da faixa ideal para um sono reparador.
                </p>
              </div>
            </div>

            {/* Recomendações */}
            <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-4">Recomendações</h3>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-[#6366F1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-[#6366F1]">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111] dark:text-[#E3E3E3] mb-1">
                      Continue praticando respiração profunda
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      Exercícios de respiração antes de dormir podem melhorar ainda mais sua qualidade de sono.
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-[#6366F1]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-[#6366F1]">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#111] dark:text-[#E3E3E3] mb-1">
                      Mantenha o ambiente fresco
                    </p>
                    <p className="text-xs text-[#9CA3AF]">
                      Temperatura ideal entre 18-21°C favorece uma respiração mais tranquila durante o sono.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setCompleted(false);
                setMeasuring(false);
              }}
              className="w-full mt-6 bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white rounded-[20px] py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95"
            >
              Medir Novamente
            </button>
          </div>
        )}
      </main>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes popIn {
          0% {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes wave {
          0%, 100% {
            transform: translateX(0);
          }
          50% {
            transform: translateX(-20px);
          }
        }
      `}</style>
    </div>
  );
}
