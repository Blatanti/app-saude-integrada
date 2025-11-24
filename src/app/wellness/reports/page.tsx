'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, TrendingUp, TrendingDown, Activity } from 'lucide-react'

export default function ReportsPage() {
  const router = useRouter()

  // Mock data
  const weeklyMood = [
    { day: 'Dom', value: 7 },
    { day: 'Seg', value: 6 },
    { day: 'Ter', value: 8 },
    { day: 'Qua', value: 7 },
    { day: 'Qui', value: 9 },
    { day: 'Sex', value: 8 },
    { day: 'Sáb', value: 8 }
  ]

  const monthlyHeatmap = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    intensity: Math.floor(Math.random() * 5) + 1
  }))

  const trends = [
    { label: 'Estresse', value: -15, positive: true },
    { label: 'Energia', value: 12, positive: true },
    { label: 'Humor Médio', value: 8.2, positive: true }
  ]

  const recommendations = [
    "Continue praticando meditação diária",
    "Seus níveis de estresse diminuíram 15% esta semana",
    "Tente manter a consistência nos check-ins emocionais"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <button
          onClick={() => router.push('/wellness')}
          className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Relatórios
        </h1>
      </div>

      <div className="px-6 pb-24 space-y-6">
        {/* Weekly Mood Chart */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Humor Semanal
          </h2>
          <div className="flex items-end justify-between h-48 gap-2">
            {weeklyMood.map((item, index) => (
              <div key={item.day} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full rounded-t-xl bg-gradient-to-t from-purple-600 to-purple-400 transition-all duration-1000"
                  style={{ 
                    height: `${(item.value / 10) * 100}%`,
                    animationDelay: `${index * 100}ms`
                  }}
                />
                <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  {item.day}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Monthly Heatmap */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-bottom duration-700">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Humor Mensal
          </h2>
          <div className="grid grid-cols-7 gap-2">
            {monthlyHeatmap.map((item, index) => (
              <div
                key={item.day}
                className="aspect-square rounded-lg transition-all duration-300 hover:scale-110"
                style={{
                  backgroundColor: `rgba(147, 51, 234, ${item.intensity * 0.2})`,
                  animationDelay: `${index * 20}ms`
                }}
                title={`Dia ${item.day}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between mt-4 text-xs text-gray-600 dark:text-gray-400">
            <span>Menos</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <div
                  key={level}
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: `rgba(147, 51, 234, ${level * 0.2})` }}
                />
              ))}
            </div>
            <span>Mais</span>
          </div>
        </div>

        {/* Trends */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-bottom duration-900">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Tendências
          </h2>
          <div className="space-y-4">
            {trends.map((trend, index) => (
              <div 
                key={trend.label}
                className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  <span className="font-medium text-gray-900 dark:text-white">
                    {trend.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {trend.positive ? (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-red-500" />
                  )}
                  <span className={`font-bold ${
                    trend.positive ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {typeof trend.value === 'number' && trend.value > 0 ? '+' : ''}
                    {trend.value}
                    {typeof trend.value === 'number' && Math.abs(trend.value) < 20 ? '%' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-bottom duration-1000">
          <h2 className="text-xl font-semibold text-white mb-4">
            Recomendações Personalizadas
          </h2>
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-xl"
              >
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-white/90 text-sm leading-relaxed">
                  {rec}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
