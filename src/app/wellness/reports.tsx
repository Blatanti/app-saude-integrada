"use client";

import { ArrowLeft, TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ReportsProps {
  onBack: () => void;
}

export default function ReportsScreen({ onBack }: ReportsProps) {
  const weeklyMood = [
    { day: "Seg", value: 70, label: "😊" },
    { day: "Ter", value: 85, label: "😄" },
    { day: "Qua", value: 60, label: "😐" },
    { day: "Qui", value: 75, label: "🙂" },
    { day: "Sex", value: 90, label: "😁" },
    { day: "Sáb", value: 95, label: "🤩" },
    { day: "Dom", value: 80, label: "😊" }
  ];

  const monthlyHeatmap = [
    [70, 75, 80, 85, 90, 85, 80],
    [75, 80, 85, 90, 85, 80, 75],
    [80, 85, 90, 85, 80, 75, 70],
    [85, 90, 85, 80, 75, 70, 75]
  ];

  const trends = [
    {
      label: "Estresse",
      value: "↓ 15%",
      trend: "down",
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/30"
    },
    {
      label: "Energia",
      value: "↑ 22%",
      trend: "up",
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/30"
    },
    {
      label: "Humor médio",
      value: "80/100",
      trend: "stable",
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/30"
    }
  ];

  const recommendations = [
    {
      icon: "🧘",
      title: "Continue meditando",
      description: "Você praticou 5 vezes esta semana. Excelente!"
    },
    {
      icon: "💧",
      title: "Hidratação",
      description: "Tente beber mais água durante o dia"
    },
    {
      icon: "😴",
      title: "Sono regular",
      description: "Mantenha horários consistentes de sono"
    }
  ];

  const maxValue = Math.max(...weeklyMood.map(d => d.value));

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-purple-950/20 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center space-x-4 animate-fade-down">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1C22] shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Relatórios
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Seu progresso semanal
          </p>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Humor semanal - Gráfico de linhas */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg animate-fade-up">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Humor Semanal
          </h3>
          <div className="relative h-48">
            {/* Grid de fundo */}
            <div className="absolute inset-0 flex flex-col justify-between">
              {[100, 75, 50, 25, 0].map((val) => (
                <div key={val} className="flex items-center">
                  <span className="text-xs text-gray-400 w-8">{val}</span>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
                </div>
              ))}
            </div>
            
            {/* Gráfico */}
            <svg className="absolute inset-0 w-full h-full" style={{ paddingLeft: "32px" }}>
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgb(168, 85, 247)" />
                  <stop offset="100%" stopColor="rgb(236, 72, 153)" />
                </linearGradient>
              </defs>
              
              {/* Linha do gráfico */}
              <path
                d={weeklyMood.map((d, i) => {
                  const x = (i / (weeklyMood.length - 1)) * 100;
                  const y = 100 - (d.value / maxValue) * 100;
                  return `${i === 0 ? 'M' : 'L'} ${x}% ${y}%`;
                }).join(' ')}
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-draw-line"
              />
              
              {/* Pontos */}
              {weeklyMood.map((d, i) => {
                const x = (i / (weeklyMood.length - 1)) * 100;
                const y = 100 - (d.value / maxValue) * 100;
                return (
                  <circle
                    key={i}
                    cx={`${x}%`}
                    cy={`${y}%`}
                    r="4"
                    fill="white"
                    stroke="url(#lineGradient)"
                    strokeWidth="2"
                    className="animate-fade-up"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                );
              })}
            </svg>
          </div>
          
          {/* Labels dos dias */}
          <div className="flex justify-between mt-4 pl-8">
            {weeklyMood.map((d) => (
              <div key={d.day} className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{d.day}</p>
                <p className="text-lg">{d.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tendências */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Tendências
          </h3>
          <div className="space-y-3">
            {trends.map((trend, index) => (
              <div
                key={index}
                className={`${trend.bgColor} rounded-2xl p-4 flex items-center justify-between`}
              >
                <div className="flex items-center space-x-3">
                  {trend.trend === "up" && <TrendingUp className={`w-5 h-5 ${trend.color}`} />}
                  {trend.trend === "down" && <TrendingDown className={`w-5 h-5 ${trend.color}`} />}
                  {trend.trend === "stable" && <Minus className={`w-5 h-5 ${trend.color}`} />}
                  <span className="font-medium text-gray-900 dark:text-white">
                    {trend.label}
                  </span>
                </div>
                <span className={`font-bold ${trend.color}`}>
                  {trend.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Heatmap mensal */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Humor Mensal
          </h3>
          <div className="space-y-2">
            {monthlyHeatmap.map((week, weekIndex) => (
              <div key={weekIndex} className="flex space-x-2">
                {week.map((value, dayIndex) => (
                  <div
                    key={dayIndex}
                    className="flex-1 h-10 rounded-lg transition-all duration-300 hover:scale-110 animate-fade-up"
                    style={{
                      backgroundColor: `rgba(168, 85, 247, ${value / 100})`,
                      animationDelay: `${(weekIndex * 7 + dayIndex) * 0.05}s`
                    }}
                    title={`${value}%`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-xs text-gray-500 dark:text-gray-400">
            <span>Menos</span>
            <div className="flex space-x-1">
              {[0.2, 0.4, 0.6, 0.8, 1].map((opacity, i) => (
                <div
                  key={i}
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: `rgba(168, 85, 247, ${opacity})` }}
                />
              ))}
            </div>
            <span>Mais</span>
          </div>
        </div>

        {/* Recomendações */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recomendações Personalizadas
          </h3>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-4 flex items-start space-x-3"
              >
                <span className="text-2xl">{rec.icon}</span>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {rec.title}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {rec.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes draw-line {
          from {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
        
        .animate-draw-line {
          animation: draw-line 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
