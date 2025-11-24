"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Moon, Sun, Zap, TrendingUp, AlertCircle, CheckCircle, Brain } from "lucide-react";

export default function RelatorioCompleto() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sleepStages = [
    { name: "Acordado", duration: 12, color: "#F59E0B", percentage: 2.7 },
    { name: "Leve", duration: 192, color: "#A5B4FC", percentage: 42.7 },
    { name: "Profundo", duration: 165, color: "#6366F1", percentage: 36.7 },
    { name: "REM", duration: 95, color: "#818CF8", percentage: 21.1 },
  ];

  const cycles = [
    { start: "23:30", end: "01:00", quality: 85 },
    { start: "01:00", end: "02:30", quality: 92 },
    { start: "02:30", end: "04:00", quality: 88 },
    { start: "04:00", end: "05:30", quality: 90 },
    { start: "05:30", end: "07:00", quality: 82 },
  ];

  const recommendations = [
    {
      icon: Moon,
      title: "Horário ideal para dormir",
      value: "22:30 - 23:00",
      description: "Baseado no seu cronotipo e padrões de sono",
      color: "from-indigo-400 to-purple-400",
    },
    {
      icon: Sun,
      title: "Horário ideal para acordar",
      value: "06:30 - 07:00",
      description: "Alinhado com seus ciclos naturais de sono",
      color: "from-orange-400 to-yellow-400",
    },
    {
      icon: Zap,
      title: "Pico de energia",
      value: "10:00 - 14:00",
      description: "Melhor período para atividades que exigem foco",
      color: "from-green-400 to-emerald-400",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0E0F13]">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1C22]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#555] dark:text-[#9CA3AF] hover:text-[#6366F1] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            <h1 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Relatório Completo</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* Score geral */}
        <div
          className={`bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-[26px] p-8 text-white mb-6 shadow-xl transition-all duration-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90 mb-1">Score de Sono</p>
              <p className="text-5xl font-bold">87</p>
            </div>
            <div className="w-24 h-24 rounded-full border-4 border-white/30 flex items-center justify-center">
              <CheckCircle className="w-12 h-12" />
            </div>
          </div>
          <p className="text-sm opacity-90">Excelente! Seu sono está acima da média.</p>
        </div>

        {/* Estágios do sono */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-6">Estágios do Sono</h3>
          
          {/* Barra de progresso dos estágios */}
          <div className="flex h-12 rounded-2xl overflow-hidden mb-6">
            {sleepStages.map((stage, index) => (
              <div
                key={stage.name}
                className="transition-all duration-1000 ease-out flex items-center justify-center text-white text-xs font-semibold"
                style={{
                  width: mounted ? `${stage.percentage}%` : "0%",
                  backgroundColor: stage.color,
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {mounted && stage.percentage > 10 && `${stage.percentage.toFixed(0)}%`}
              </div>
            ))}
          </div>

          {/* Legenda */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {sleepStages.map((stage, index) => (
              <div
                key={stage.name}
                className={`transition-all duration-500 ${
                  mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
                style={{ transitionDelay: `${index * 50 + 400}ms` }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }} />
                  <span className="text-sm font-medium text-[#111] dark:text-[#E3E3E3]">{stage.name}</span>
                </div>
                <p className="text-xs text-[#9CA3AF] ml-5">{stage.duration} min</p>
              </div>
            ))}
          </div>
        </div>

        {/* Ciclos completos */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-6">Ciclos de Sono</h3>
          <div className="space-y-3">
            {cycles.map((cycle, index) => (
              <div
                key={index}
                className={`flex items-center gap-4 transition-all duration-500 ${
                  mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                }`}
                style={{ transitionDelay: `${index * 100 + 300}ms` }}
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#6366F1] to-[#A5B4FC] rounded-2xl flex items-center justify-center text-white font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-[#111] dark:text-[#E3E3E3]">
                      {cycle.start} - {cycle.end}
                    </span>
                    <span className="text-sm font-semibold text-[#6366F1]">{cycle.quality}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-full transition-all duration-1000"
                      style={{
                        width: mounted ? `${cycle.quality}%` : "0%",
                        transitionDelay: `${index * 100 + 500}ms`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Horários ideais */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 transition-all duration-500 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {recommendations.map((rec, index) => {
            const Icon = rec.icon;
            return (
              <div
                key={index}
                className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-5 shadow-md"
                style={{ transitionDelay: `${index * 100 + 400}ms` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${rec.color} rounded-2xl flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-sm font-semibold text-[#111] dark:text-[#E3E3E3] mb-1">{rec.title}</h4>
                <p className="text-xl font-bold text-[#6366F1] mb-2">{rec.value}</p>
                <p className="text-xs text-[#9CA3AF]">{rec.description}</p>
              </div>
            );
          })}
        </div>

        {/* Insights da IA */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-400 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3]">Insights Inteligentes</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-4 border border-green-200 dark:border-green-800">
              <p className="text-sm font-medium text-green-800 dark:text-green-300 mb-1">
                ✓ Padrão de sono consistente
              </p>
              <p className="text-xs text-green-700 dark:text-green-400">
                Você tem mantido horários regulares, o que melhora significativamente a qualidade do sono.
              </p>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-4 border border-blue-200 dark:border-blue-800">
              <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-1">
                ✓ Sono profundo adequado
              </p>
              <p className="text-xs text-blue-700 dark:text-blue-400">
                Seus 165 minutos de sono profundo estão acima da média recomendada de 120 minutos.
              </p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl p-4 border border-orange-200 dark:border-orange-800">
              <p className="text-sm font-medium text-orange-800 dark:text-orange-300 mb-1">
                ⚠ Atenção ao sono REM
              </p>
              <p className="text-xs text-orange-700 dark:text-orange-400">
                Tente dormir 30 minutos mais cedo para aumentar o tempo de sono REM, importante para memória.
              </p>
            </div>
          </div>
        </div>

        {/* Comparação com média global */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-6">Comparação Global</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#555] dark:text-[#9CA3AF]">Duração do sono</span>
                <span className="text-sm font-semibold text-[#6366F1]">+15% acima da média</span>
              </div>
              <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-[50%] bg-gray-400 dark:bg-gray-600" />
                  <div
                    className="bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] transition-all duration-1000"
                    style={{ width: mounted ? "15%" : "0%", transitionDelay: "600ms" }}
                  />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#555] dark:text-[#9CA3AF]">Qualidade do sono</span>
                <span className="text-sm font-semibold text-[#6366F1]">+22% acima da média</span>
              </div>
              <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-[50%] bg-gray-400 dark:bg-gray-600" />
                  <div
                    className="bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] transition-all duration-1000"
                    style={{ width: mounted ? "22%" : "0%", transitionDelay: "700ms" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Débito de sono */}
        <div
          className={`bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-[26px] p-6 border border-green-200 dark:border-green-800 transition-all duration-500 delay-600 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">
                Sem débito de sono
              </h3>
              <p className="text-sm text-green-700 dark:text-green-400 mb-3">
                Parabéns! Você está dormindo o suficiente e seu corpo está bem descansado.
              </p>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
                <span className="text-xs font-medium text-green-600 dark:text-green-400">
                  Continue mantendo essa rotina saudável
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
