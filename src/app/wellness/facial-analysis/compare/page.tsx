'use client'

import { useRouter } from 'next/navigation'
import { ChevronLeft, TrendingUp, TrendingDown, Minus } from 'lucide-react'

export default function ComparePage() {
  const router = useRouter()

  const comparisons = [
    {
      metric: 'Simetria Facial',
      previous: 8.2,
      current: 8.5,
      change: 0.3,
      trend: 'up'
    },
    {
      metric: 'Fadiga Facial',
      previous: 6.5,
      current: 6.2,
      change: -0.3,
      trend: 'down'
    },
    {
      metric: 'Hidratação da Pele',
      previous: 7.5,
      current: 7.8,
      change: 0.3,
      trend: 'up'
    },
    {
      metric: 'Postura do Pescoço',
      previous: 6.8,
      current: 6.8,
      change: 0,
      trend: 'stable'
    },
    {
      metric: 'Expressão',
      previous: 7.8,
      current: 8.0,
      change: 0.2,
      trend: 'up'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {/* Header */}
      <div className="p-6 flex items-center gap-4">
        <button
          onClick={() => router.push('/wellness/facial-analysis/results')}
          className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Comparação de Análises
        </h1>
      </div>

      <div className="px-6 pb-24 space-y-6">
        {/* Date Comparison */}
        <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="text-center flex-1">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Análise Anterior
              </p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">
                15 Jan 2024
              </p>
            </div>
            <div className="w-px h-12 bg-gray-200 dark:bg-gray-700" />
            <div className="text-center flex-1">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Análise Atual
              </p>
              <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                20 Jan 2024
              </p>
            </div>
          </div>
        </div>

        {/* Comparisons */}
        {comparisons.map((item, index) => (
          <div
            key={item.metric}
            className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-bottom"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: 'backwards'
            }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {item.metric}
            </h3>

            {/* Scores Comparison */}
            <div className="flex items-center justify-between mb-4">
              <div className="text-center flex-1">
                <p className="text-3xl font-bold text-gray-400">
                  {item.previous}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Anterior
                </p>
              </div>

              {/* Trend Icon */}
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center
                ${item.trend === 'up' ? 'bg-green-100 dark:bg-green-900/20' :
                  item.trend === 'down' ? 'bg-red-100 dark:bg-red-900/20' :
                  'bg-gray-100 dark:bg-gray-800'}
              `}>
                {item.trend === 'up' && <TrendingUp className="w-6 h-6 text-green-500" />}
                {item.trend === 'down' && <TrendingDown className="w-6 h-6 text-red-500" />}
                {item.trend === 'stable' && <Minus className="w-6 h-6 text-gray-500" />}
              </div>

              <div className="text-center flex-1">
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {item.current}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Atual
                </p>
              </div>
            </div>

            {/* Change Badge */}
            <div className={`
              inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold
              ${item.trend === 'up' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' :
                item.trend === 'down' ? 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'}
            `}>
              {item.change > 0 && '+'}
              {item.change} pontos
            </div>
          </div>
        ))}

        {/* Overall Progress */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-[26px] p-6 shadow-lg text-white">
          <h3 className="text-xl font-bold mb-4">Progresso Geral</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Melhorias detectadas</span>
              <span className="text-2xl font-bold">3</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Métricas estáveis</span>
              <span className="text-2xl font-bold">1</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Pontos de atenção</span>
              <span className="text-2xl font-bold">1</span>
            </div>
          </div>
          <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
            <p className="text-sm text-white/90">
              Continue seguindo as dicas Grow-Up para manter sua evolução positiva!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
