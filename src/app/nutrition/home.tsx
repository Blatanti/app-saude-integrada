"use client";

import { Apple, TrendingUp, Camera, BookOpen, BarChart3 } from "lucide-react";

export default function NutritionHomeScreen() {
  return (
    <div className="h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 animate-fade-down">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Nutrição
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Alimente seu corpo com sabedoria
        </p>
      </div>

      {/* Cards */}
      <div className="px-6 space-y-4">
        {/* Registrar Refeição */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Registrar Refeição
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Foto ou manual
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metas Diárias */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Metas Diárias
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Calorias e macros
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Receitas Saudáveis */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Receitas Saudáveis
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Ideias personalizadas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Análise Nutricional */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl flex items-center justify-center">
                <Apple className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Análise Nutricional
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  IA identifica alimentos
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Relatórios */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Relatórios
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Progresso semanal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
