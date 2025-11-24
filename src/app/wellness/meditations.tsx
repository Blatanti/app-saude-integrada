"use client";

import { ArrowLeft, Play, Clock, TrendingUp } from "lucide-react";

interface MeditationsProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export default function MeditationsScreen({ onBack, onNavigate }: MeditationsProps) {
  const meditations = [
    {
      id: 1,
      name: "Respiração Consciente",
      duration: "5 min",
      level: "Iniciante",
      gradient: "from-purple-400 to-pink-500"
    },
    {
      id: 2,
      name: "Relaxamento Profundo",
      duration: "10 min",
      level: "Intermediário",
      gradient: "from-violet-400 to-purple-500"
    },
    {
      id: 3,
      name: "Mindfulness Matinal",
      duration: "7 min",
      level: "Iniciante",
      gradient: "from-blue-400 to-indigo-500"
    },
    {
      id: 4,
      name: "Sono Tranquilo",
      duration: "15 min",
      level: "Todos os níveis",
      gradient: "from-indigo-400 to-purple-600"
    },
    {
      id: 5,
      name: "Foco e Concentração",
      duration: "8 min",
      level: "Intermediário",
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      id: 6,
      name: "Gratidão Diária",
      duration: "6 min",
      level: "Iniciante",
      gradient: "from-pink-400 to-rose-500"
    }
  ];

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
            Meditações
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Escolha uma prática guiada
          </p>
        </div>
      </div>

      {/* Lista de meditações */}
      <div className="px-6 space-y-4">
        {meditations.map((meditation, index) => (
          <button
            key={meditation.id}
            onClick={() => onNavigate("meditation-player", meditation)}
            className="w-full bg-white dark:bg-[#1A1C22] rounded-[24px] p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] animate-fade-up group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {/* Ícone animado */}
                <div className={`w-16 h-16 bg-gradient-to-br ${meditation.gradient} rounded-2xl flex items-center justify-center shadow-lg relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white/20 animate-pulse" style={{ animationDuration: "2s" }} />
                  <Play className="w-7 h-7 text-white relative z-10" />
                </div>
                
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    {meditation.name}
                  </h3>
                  <div className="flex items-center space-x-3 text-sm text-gray-500 dark:text-gray-400">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{meditation.duration}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>{meditation.level}</span>
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center group-hover:bg-purple-200 dark:group-hover:bg-purple-900/50 transition-colors">
                <Play className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
