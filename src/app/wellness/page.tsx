'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ChevronLeft, 
  Heart, 
  Smile, 
  Brain, 
  BookOpen, 
  Camera, 
  BarChart3,
  Sparkles,
  ChevronRight
} from 'lucide-react'

export default function WellnessPage() {
  const router = useRouter()

  const cards = [
    {
      id: 'checkin',
      title: 'Check-in Emocional',
      description: 'Como você está se sentindo hoje?',
      icon: <Smile className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-600',
      route: '/wellness/checkin'
    },
    {
      id: 'meditations',
      title: 'Meditações',
      description: 'Trilhas guiadas para relaxar',
      icon: <Brain className="w-8 h-8" />,
      color: 'from-purple-600 to-indigo-600',
      route: '/wellness/meditations'
    },
    {
      id: 'journal',
      title: 'Diário',
      description: 'Registre seus pensamentos',
      icon: <BookOpen className="w-8 h-8" />,
      color: 'from-indigo-500 to-purple-500',
      route: '/wellness/journal'
    },
    {
      id: 'facial',
      title: 'Análise Facial (Grow Up)',
      description: 'IA analisa sua estética facial',
      icon: <Camera className="w-8 h-8" />,
      color: 'from-purple-700 to-pink-600',
      route: '/wellness/facial-analysis',
      featured: true
    },
    {
      id: 'reports',
      title: 'Relatórios Semanais',
      description: 'Veja sua evolução emocional',
      icon: <BarChart3 className="w-8 h-8" />,
      color: 'from-purple-500 to-purple-700',
      route: '/wellness/reports'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {/* Header */}
      <div className="p-6 space-y-2 animate-in fade-in slide-in-from-top duration-500">
        <button
          onClick={() => router.push('/')}
          className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Bem-estar
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Cuidar de você é a parte mais importante.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="px-6 pb-24 space-y-4">
        {cards.map((card, index) => (
          <button
            key={card.id}
            onClick={() => router.push(card.route)}
            className={`
              w-full bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 
              shadow-lg hover:shadow-2xl active:scale-[0.98] 
              transition-all duration-300
              animate-in fade-in slide-in-from-bottom
              ${card.featured ? 'ring-2 ring-purple-500 ring-offset-2 dark:ring-offset-[#0E0F13]' : ''}
            `}
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: 'backwards'
            }}
          >
            <div className="flex items-center gap-4">
              <div className={`
                w-16 h-16 rounded-2xl bg-gradient-to-br ${card.color}
                flex items-center justify-center text-white
                transform transition-transform hover:scale-110
              `}>
                {card.icon}
              </div>
              
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {card.title}
                  </h3>
                  {card.featured && (
                    <Sparkles className="w-5 h-5 text-purple-500 animate-pulse" />
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {card.description}
                </p>
              </div>

              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
