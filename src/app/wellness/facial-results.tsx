"use client";

import { useState } from "react";
import { ArrowLeft, Check, Sparkles, Save } from "lucide-react";

interface FacialResultsProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

export default function FacialResultsScreen({ onBack, onNavigate }: FacialResultsProps) {
  const [saved, setSaved] = useState(false);

  const results = [
    {
      problem: "Simetria Facial",
      explanation: "Sua simetria facial está em 85%, ligeiramente abaixo da média.",
      suggestion: "Relaxar a mandíbula melhora sua simetria aparente.",
      icon: "⚖️",
      severity: "medium"
    },
    {
      problem: "Fadiga Facial",
      explanation: "Olheiras e expressão cansada indicam fadiga acumulada.",
      suggestion: "Ilumine mais a região dos olhos – isso cria aparência mais energética.",
      icon: "😴",
      severity: "high"
    },
    {
      problem: "Hidratação da Pele",
      explanation: "A pele apresenta sinais de desidratação.",
      suggestion: "Aperfeiçoar skincare pode reduzir a opacidade da pele.",
      icon: "💧",
      severity: "medium"
    },
    {
      problem: "Postura do Pescoço",
      explanation: "Sua postura está levemente curvada.",
      suggestion: "Alinhar o pescoço melhora sua presença.",
      icon: "🧘",
      severity: "low"
    },
    {
      problem: "Expressão Predominante",
      explanation: "Expressão neutra ajuda nas fotos.",
      suggestion: "Pratique sorrisos naturais para fotos mais atrativas.",
      icon: "😊",
      severity: "low"
    }
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
    }, 2000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-red-300 bg-red-50 dark:bg-red-900/20";
      case "medium":
        return "border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20";
      case "low":
        return "border-green-300 bg-green-50 dark:bg-green-900/20";
      default:
        return "border-gray-300 bg-gray-50 dark:bg-gray-800";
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
              Resultados
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Análise facial completa
            </p>
          </div>
        </div>
        <Sparkles className="w-6 h-6 text-purple-500 animate-pulse" />
      </div>

      {/* Cards de resultados */}
      <div className="px-6 space-y-4">
        {results.map((result, index) => (
          <div
            key={index}
            className={`rounded-[24px] p-6 shadow-lg border-2 animate-fade-right ${getSeverityColor(result.severity)}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <span className="text-2xl">{result.icon}</span>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {result.problem}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-3">
                  {result.explanation}
                </p>
                <div className="bg-white/50 dark:bg-gray-800/50 rounded-2xl p-4">
                  <p className="text-gray-800 dark:text-gray-200 font-medium">
                    💡 {result.suggestion}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botões */}
      <div className="px-6 mt-6 space-y-4">
        <button
          onClick={handleSave}
          disabled={saved}
          className={`w-full py-4 rounded-[20px] font-semibold text-white shadow-lg flex items-center justify-center space-x-3 ${
            saved
              ? "bg-green-500 cursor-not-allowed"
              : "bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 active:scale-95 transition-transform"
          }`}
        >
          {saved ? (
            <div className="flex items-center space-x-3 animate-pulse">
              <Check className="w-6 h-6" />
              <span>Análise salva!</span>
            </div>
          ) : (
            <>
              <Save className="w-6 h-6" />
              <span>Salvar análise</span>
            </>
          )}
        </button>

        <button
          onClick={() => onNavigate?.("facial-comparison")}
          className="w-full py-4 rounded-[20px] bg-white dark:bg-[#1A1C22] font-semibold text-gray-900 dark:text-white shadow-lg hover:scale-105 active:scale-95 transition-transform flex items-center justify-center space-x-3"
        >
          <Sparkles className="w-6 h-6 text-purple-500" />
          <span>Comparar com última análise</span>
        </button>
      </div>
    </div>
  );
}