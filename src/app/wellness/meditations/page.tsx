'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Play, Pause, Waves } from 'lucide-react'

export default function MeditationsPage() {
  const router = useRouter()
  const [selectedMeditation, setSelectedMeditation] = useState<number | null>(null)

  const meditations = [
    {
      id: 1,
      name: 'Respiração Consciente',
      duration: '5 min',
      level: 'Iniciante',
      color: 'from-purple-400 to-purple-500'
    },
    {
      id: 2,
      name: 'Relaxamento Profundo',
      duration: '10 min',
      level: 'Intermediário',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 3,
      name: 'Mindfulness Avançado',
      duration: '15 min',
      level: 'Avançado',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      id: 4,
      name: 'Gratidão e Paz',
      duration: '8 min',
      level: 'Iniciante',
      color: 'from-purple-600 to-pink-500'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {selectedMeditation === null ? (
        <>
          {/* Header */}
          <div className="p-6 flex items-center gap-4">
            <button
              onClick={() => router.push('/wellness')}
              className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Meditações
            </h1>
          </div>

          {/* Meditations List */}
          <div className="px-6 pb-24 space-y-4">
            {meditations.map((meditation, index) => (
              <button
                key={meditation.id}
                onClick={() => setSelectedMeditation(meditation.id)}
                className="w-full bg-white dark:bg-[#1A1C22] rounded-[20px] p-6 shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-300 animate-in fade-in slide-in-from-bottom"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'backwards'
                }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${meditation.color} flex items-center justify-center`}>
                    <Waves className="w-8 h-8 text-white animate-pulse" />
                  </div>
                  
                  <div className="flex-1 text-left">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {meditation.name}
                    </h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {meditation.duration}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      <span className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                        {meditation.level}
                      </span>
                    </div>
                  </div>

                  <Play className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <MeditationPlayer 
          meditation={meditations.find(m => m.id === selectedMeditation)!}
          onClose={() => setSelectedMeditation(null)}
        />
      )}
    </div>
  )
}

function MeditationPlayer({ meditation, onClose }: { meditation: any, onClose: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const phrases = [
    "Respire fundo e relaxe...",
    "Sinta seu corpo relaxando...",
    "Deixe os pensamentos fluírem...",
    "Você está no momento presente...",
    "Paz e tranquilidade..."
  ]

  const [currentPhrase, setCurrentPhrase] = useState(0)

  return (
    <div className={`min-h-screen bg-gradient-to-br ${meditation.color} flex flex-col animate-in fade-in duration-500`}>
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h2 className="text-xl font-bold text-white">
          {meditation.name}
        </h2>
        <div className="w-10" />
      </div>

      {/* Breathing Animation */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 space-y-12">
        <div className={`
          w-64 h-64 rounded-full bg-white/20 backdrop-blur-sm
          flex items-center justify-center
          transition-all duration-4000
          ${isPlaying ? 'scale-110 animate-pulse' : 'scale-100'}
        `}>
          <Waves className="w-32 h-32 text-white" />
        </div>

        {/* Motivational Phrase */}
        <div className="text-center space-y-4 animate-in fade-in duration-1000">
          <p className="text-2xl font-medium text-white">
            {phrases[currentPhrase]}
          </p>
          <p className="text-white/70">
            {meditation.duration}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-sm space-y-2">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-white/70">
            <span>0:00</span>
            <span>{meditation.duration}</span>
          </div>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={() => {
            setIsPlaying(!isPlaying)
            if (!isPlaying) {
              // Simulate progress
              const interval = setInterval(() => {
                setProgress(prev => {
                  if (prev >= 100) {
                    clearInterval(interval)
                    return 100
                  }
                  return prev + 1
                })
                setCurrentPhrase(prev => (prev + 1) % phrases.length)
              }, 300)
            }
          }}
          className="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        >
          {isPlaying ? (
            <Pause className="w-10 h-10 text-purple-600" />
          ) : (
            <Play className="w-10 h-10 text-purple-600 ml-1" />
          )}
        </button>
      </div>
    </div>
  )
}
