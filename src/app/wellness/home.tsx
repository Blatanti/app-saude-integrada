"use client";

import { Heart, Smile, BookOpen, History, Music, Play, Camera, BarChart3 } from "lucide-react";

export default function WellnessHomeScreen() {
  return (
    <div className="h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 animate-fade-down">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Bem-estar
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Cuide da sua saúde mental e emocional
        </p>
      </div>

      {/* Cards */}
      <div className="px-6 space-y-4">
        {/* Check-in Emocional */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                <Smile className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Check-in Emocional
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Como você está se sentindo?
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Diário */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Diário
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Registre seus pensamentos
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico do Diário */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center">
                <History className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Histórico do Diário
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Reveja suas anotações
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Meditações */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Meditações
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Práticas guiadas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Player de Meditação */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Player de Meditação
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Ouça e relaxe
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Análise Facial com IA */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Análise Facial com IA
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Detecte suas emoções
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Relatórios */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.7s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Relatórios
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Acompanhe seu progresso
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
