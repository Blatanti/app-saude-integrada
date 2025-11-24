"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, HelpCircle, GripVertical, Check, Wind, Stretch, Volume2, BookOpen, Moon, Sunset } from "lucide-react";

interface Activity {
  id: string;
  name: string;
  icon: any;
  duration: number;
  enabled: boolean;
}

export default function PersonalizarWindDown() {
  const [mounted, setMounted] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [saved, setSaved] = useState(false);
  const [activities, setActivities] = useState<Activity[]>([
    { id: "1", name: "Respiração guiada", icon: Wind, duration: 5, enabled: true },
    { id: "2", name: "Alongamento", icon: Stretch, duration: 8, enabled: true },
    { id: "3", name: "Som relaxante", icon: Volume2, duration: 10, enabled: true },
    { id: "4", name: "Meditação curta", icon: Moon, duration: 7, enabled: false },
    { id: "5", name: "Leitura leve", icon: BookOpen, duration: 15, enabled: false },
    { id: "6", name: "Escurecimento gradual", icon: Sunset, duration: 3, enabled: false },
  ]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleActivity = (id: string) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id ? { ...activity, enabled: !activity.enabled } : activity
      )
    );
  };

  const updateDuration = (id: string, duration: number) => {
    setActivities((prev) =>
      prev.map((activity) => (activity.id === id ? { ...activity, duration } : activity))
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const totalDuration = activities
    .filter((a) => a.enabled)
    .reduce((sum, a) => sum + a.duration, 0);

  return (
    <div className="min-h-screen bg-[#F4F6F9] dark:bg-[#0E0F13]">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-[#1A1C22]/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/sono/wind-down"
              className="flex items-center gap-2 text-[#555] dark:text-[#9CA3AF] hover:text-[#6366F1] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Voltar</span>
            </Link>
            <h1 className="text-xl font-semibold text-[#111] dark:text-[#E3E3E3]">Personalizar Wind Down</h1>
            <button
              onClick={() => setShowHelp(true)}
              className="text-[#6366F1] hover:text-[#A5B4FC] transition-colors"
            >
              <HelpCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-24">
        {/* Card de duração total */}
        <div
          className={`bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] rounded-[26px] p-6 mb-6 text-white transition-all duration-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <p className="text-sm opacity-90 mb-1">Duração total da rotina</p>
          <p className="text-4xl font-bold">{totalDuration} min</p>
        </div>

        {/* Atividades */}
        <div
          className={`space-y-3 mb-6 transition-all duration-500 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h3 className="text-base font-semibold text-[#111] dark:text-[#E3E3E3] mb-3 px-2">
            Selecionar Atividades
          </h3>
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div
                key={activity.id}
                className={`bg-white dark:bg-[#1A1C22] rounded-[20px] p-4 shadow-md transition-all duration-300 ${
                  activity.enabled ? "ring-2 ring-[#6366F1]" : ""
                }`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4 mb-3">
                  <button className="text-[#9CA3AF] hover:text-[#6366F1] cursor-move transition-colors">
                    <GripVertical className="w-5 h-5" />
                  </button>
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${
                    activity.enabled ? "bg-gradient-to-br from-[#6366F1] to-[#A5B4FC]" : "bg-gray-200 dark:bg-gray-700"
                  }`}>
                    <Icon className={`w-5 h-5 ${activity.enabled ? "text-white" : "text-gray-400"}`} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#111] dark:text-[#E3E3E3]">{activity.name}</h4>
                  </div>
                  <button
                    onClick={() => toggleActivity(activity.id)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      activity.enabled
                        ? "bg-[#6366F1] border-[#6366F1]"
                        : "border-gray-300 dark:border-gray-600"
                    }`}
                  >
                    {activity.enabled && <Check className="w-4 h-4 text-white" />}
                  </button>
                </div>

                {activity.enabled && (
                  <div className="pl-14 animate-[slideDown_0.3s_ease-out]">
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="1"
                        max="30"
                        value={activity.duration}
                        onChange={(e) => updateDuration(activity.id, parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#6366F1] [&::-webkit-slider-thumb]:cursor-pointer"
                      />
                      <span className="text-sm font-medium text-[#6366F1] min-w-[3rem] text-right">
                        {activity.duration} min
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Botão Salvar */}
        <button
          onClick={handleSave}
          disabled={saved}
          className={`w-full bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white rounded-[20px] py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-95 disabled:opacity-50 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "400ms" }}
        >
          {saved ? (
            <span className="flex items-center justify-center gap-2">
              <Check className="w-5 h-5 animate-[checkmark_0.5s_ease-out]" />
              Rotina Salva!
            </span>
          ) : (
            "Salvar Rotina"
          )}
        </button>
      </main>

      {/* Popup de ajuda */}
      {showHelp && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
          onClick={() => setShowHelp(false)}
        >
          <div
            className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 max-w-md w-full shadow-2xl animate-[popIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6366F1] to-[#A5B4FC] rounded-2xl flex items-center justify-center flex-shrink-0">
                <HelpCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#111] dark:text-[#E3E3E3] mb-2">
                  O que é Wind Down?
                </h3>
                <p className="text-sm text-[#555] dark:text-[#9CA3AF] leading-relaxed">
                  O Wind Down prepara seu corpo e sua mente para dormir melhor. Você pode escolher
                  atividades, ordem e duração para criar sua rotina perfeita de relaxamento antes de
                  dormir.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="w-full bg-gradient-to-r from-[#6366F1] to-[#A5B4FC] text-white rounded-2xl py-3 font-medium hover:shadow-lg transition-all active:scale-95"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 100px;
          }
        }

        @keyframes checkmark {
          0% {
            transform: scale(0) rotate(-45deg);
          }
          50% {
            transform: scale(1.2) rotate(0deg);
          }
          100% {
            transform: scale(1) rotate(0deg);
          }
        }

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
            transform: scale(0.9) translateY(20px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
