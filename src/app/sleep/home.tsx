"use client";

import { Moon, Clock, TrendingUp, Calendar, BarChart3, Bell } from "lucide-react";

export default function SleepHomeScreen() {
  return (
    <div className="h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-y-auto pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 animate-fade-down">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Sono
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitore e melhore a qualidade do seu sono
        </p>
      </div>

      {/* Cards */}
      <div className="px-6 space-y-4">
        {/* Registrar Sono */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-2xl flex items-center justify-center">
                <Moon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Registrar Sono
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Adicione suas horas de sono
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Horário de Dormir */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Horário de Dormir
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Configure sua rotina
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Qualidade do Sono */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Qualidade do Sono
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Veja sua pontuação
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Histórico */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-green-500 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Histórico
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Últimos 30 dias
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Estatísticas */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Estatísticas
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Análise detalhada
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Lembretes */}
        <div
          className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-5 shadow-md hover:shadow-xl transition-all animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl flex items-center justify-center">
                <Bell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Lembretes
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Configure alertas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
