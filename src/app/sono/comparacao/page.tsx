"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";

export default function ComparacaoSemanal() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const weekData = [
    { day: "Seg", hours: 7.5, quality: 82 },
    { day: "Ter", hours: 8.2, quality: 90 },
    { day: "Qua", hours: 6.8, quality: 75 },
    { day: "Qui", hours: 7.8, quality: 85 },
    { day: "Sex", hours: 7.2, quality: 80 },
    { day: "Sáb", hours: 8.5, quality: 92 },
    { day: "Dom", hours: 8.0, quality: 88 },
  ];

  const maxHours = Math.max(...weekData.map((d) => d.hours));
  const avgHours = (weekData.reduce((sum, d) => sum + d.hours, 0) / weekData.length).toFixed(1);
  const avgQuality = Math.round(weekData.reduce((sum, d) => sum + d.quality, 0) / weekData.length);

  const insights = [
    {
      icon: TrendingUp,
      color: "from-green-400 to-emerald-400",
      title: "Você dormiu 1h30 a mais que a semana passada",
      description: "Continue assim! Seu corpo está se recuperando melhor.",
    },
    {
      icon: TrendingUp,
      color: "from-blue-400 to-cyan-400",
      title: "Maior consistência: terça-feira",
      description: "Terça-feira foi seu melhor dia de sono esta semana.",
    },
    {
      icon: TrendingDown,
      color: "from-orange-400 to-red-400",
      title: "Atenção: queda na quarta-feira",
      description: "Tente manter uma rotina mais regular durante a semana.",
    },
  ];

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
            <h1 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Comparação Semanal</h1>
            <div className="w-20" />
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
        {/* Cards de resumo */}
        <div
          className={`grid grid-cols-2 gap-4 mb-6 transition-all duration-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-5 shadow-md">
            <p className="text-sm text-[#9CA3AF] mb-1">Média de horas</p>
            <p className="text-3xl font-bold text-[#6366F1]">{avgHours}h</p>
            <p className="text-xs text-green-500 mt-1">↑ 12% vs semana anterior</p>
          </div>
          <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-5 shadow-md">
            <p className="text-sm text-[#9CA3AF] mb-1">Qualidade média</p>
            <p className="text-3xl font-bold text-[#6366F1]">{avgQuality}%</p>
            <p className="text-xs text-green-500 mt-1">↑ 5% vs semana anterior</p>
          </div>
        </div>

        {/* Gráfico de barras - Horas dormidas */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-6">Horas Dormidas por Dia</h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {weekData.map((data, index) => (
              <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="relative w-full flex items-end justify-center h-40">
                  <div
                    className={`w-full bg-gradient-to-t from-[#6366F1] to-[#A5B4FC] rounded-t-xl transition-all duration-700 ease-out ${
                      mounted ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      height: mounted ? `${(data.hours / maxHours) * 100}%` : "0%",
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold text-[#111] dark:text-[#E3E3E3] whitespace-nowrap">
                      {data.hours}h
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-[#9CA3AF]">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gráfico de linha - Qualidade */}
        <div
          className={`bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg mb-6 transition-all duration-500 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-6">Qualidade do Sono</h3>
          <div className="relative h-40">
            <svg className="w-full h-full" viewBox="0 0 350 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="qualityGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#A5B4FC" />
                </linearGradient>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              
              {/* Área preenchida */}
              <path
                d={`M0,${100 - weekData[0].quality} ${weekData
                  .map((d, i) => `L${(i * 350) / 6},${100 - d.quality}`)
                  .join(" ")} L350,100 L0,100 Z`}
                fill="url(#areaGradient)"
                className={`transition-all duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
              />
              
              {/* Linha */}
              <path
                d={`M0,${100 - weekData[0].quality} ${weekData
                  .map((d, i) => `L${(i * 350) / 6},${100 - d.quality}`)
                  .join(" ")}`}
                fill="none"
                stroke="url(#qualityGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-all duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}
                style={{
                  strokeDasharray: mounted ? "none" : "1000",
                  strokeDashoffset: mounted ? "0" : "1000",
                }}
              />
              
              {/* Pontos */}
              {weekData.map((d, i) => (
                <circle
                  key={i}
                  cx={(i * 350) / 6}
                  cy={100 - d.quality}
                  r="4"
                  fill="#6366F1"
                  className={`transition-all duration-700 ${mounted ? "opacity-100" : "opacity-0"}`}
                  style={{ transitionDelay: `${i * 100 + 500}ms` }}
                />
              ))}
            </svg>
            
            {/* Labels dos dias */}
            <div className="flex justify-between mt-3">
              {weekData.map((data) => (
                <span key={data.day} className="text-xs font-medium text-[#9CA3AF]">
                  {data.day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div
          className={`space-y-4 transition-all duration-500 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-4 px-2">Insights da Semana</h3>
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            return (
              <div
                key={index}
                className={`bg-white dark:bg-[#1A1C22] rounded-[24px] p-5 shadow-md transition-all duration-300 ${
                  mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                }`}
                style={{ transitionDelay: `${index * 100 + 400}ms` }}
              >
                <div className="flex gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${insight.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#111] dark:text-[#E3E3E3] mb-1">{insight.title}</h4>
                    <p className="text-sm text-[#9CA3AF]">{insight.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
