"use client";

import { ArrowLeft, TrendingUp, TrendingDown, Minus, Sparkles } from "lucide-react";

interface FacialComparisonProps {
  onBack: () => void;
}

export default function FacialComparisonScreen({ onBack }: FacialComparisonProps) {
  const currentAnalysis = [
    { category: "Simetria Facial", score: 85, previous: 80 },
    { category: "Fadiga Facial", score: 65, previous: 70 },
    { category: "Hidratação da Pele", score: 70, previous: 65 },
    { category: "Postura do Pescoço", score: 60, previous: 55 },
    { category: "Expressão Predominante", score: 80, previous: 75 }
  ];

  const getTrend = (current: number, previous: number) => {
    if (current > previous) return "up";
    if (current < previous) return "down";
    return "stable";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case "up":
        return "text-green-500";
      case "down":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-purple-950/20 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center justify-between animate-fade-down">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white dark:bg-[#1A1C22] shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Comparação
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Análise atual vs anterior
            </p>
          </div>
        </div>
        <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
      </div>

      {/* Comparação */}
      <div className="px-6 space-y-4">
        {currentAnalysis.map((item, index) => {
          const trend = getTrend(item.score, item.previous);
          const difference = item.score - item.previous;

          return (
            <div
              key={index}
              className="bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.category}
                </h3>
                <div className="flex items-center space-x-2">
                  {getTrendIcon(trend)}
                  <span className={`text-sm font-medium ${getTrendColor(trend)}`}>
                    {difference > 0 ? "+" : ""}{difference}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Atual</p>
                  <p className="text-2xl font-bold text-purple-600">{item.score}</p>
                </div>
                <div className="flex-1 mx-4">
                  <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-400 to-pink-500 rounded-full transition-all duration-1000"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Anterior</p>
                  <p className="text-2xl font-bold text-gray-600 dark:text-gray-400">{item.previous}</p>
                </div>
              </div>

              <div className="text-center">
                <p className={`text-sm font-medium ${getTrendColor(trend)}`}>
                  {trend === "up" && "Melhoria detectada! 🎉"}
                  {trend === "down" && "Pequena queda, mas você consegue! 💪"}
                  {trend === "stable" && "Mantendo o nível consistente 👍"}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mensagem motivacional */}
      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-[24px] p-6 shadow-xl animate-fade-up">
          <div className="text-center text-white">
            <Sparkles className="w-8 h-8 mx-auto mb-3 animate-pulse" />
            <h3 className="text-xl font-bold mb-2">Continue crescendo!</h3>
            <p className="text-white/90">
              Pequenas mudanças consistentes levam a grandes transformações.
              Você está no caminho certo! 🌟
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}