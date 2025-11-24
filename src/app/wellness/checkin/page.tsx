'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Check } from 'lucide-react'

export default function CheckinPage() {
  const router = useRouter()
  const [selectedMood, setSelectedMood] = useState<number | null>(null)
  const [energy, setEnergy] = useState(5)
  const [stress, setStress] = useState(5)
  const [note, setNote] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const moods = [
    { emoji: '😄', label: 'Muito bem', value: 5 },
    { emoji: '😊', label: 'Bem', value: 4 },
    { emoji: '😐', label: 'Neutro', value: 3 },
    { emoji: '😔', label: 'Mal', value: 2 },
    { emoji: '😢', label: 'Muito mal', value: 1 }
  ]

  const handleSave = () => {
    setShowSuccess(true)
    setTimeout(() => {
      router.push('/wellness')
    }, 2000)
  }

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
          Check-in Emocional
        </h1>
      </div>

      <div className="px-6 pb-24 space-y-8">
        {/* Mood Selection */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-500">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Como você está se sentindo?
          </h2>
          <div className="relative w-full aspect-square max-w-sm mx-auto">
            {moods.map((mood, index) => {
              const angle = (index * 360) / moods.length - 90
              const radius = 40
              const x = 50 + radius * Math.cos((angle * Math.PI) / 180)
              const y = 50 + radius * Math.sin((angle * Math.PI) / 180)
              
              return (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`
                    absolute w-20 h-20 rounded-full
                    flex flex-col items-center justify-center
                    transition-all duration-300
                    ${selectedMood === mood.value 
                      ? 'bg-purple-500 scale-110 shadow-2xl animate-pulse' 
                      : 'bg-white dark:bg-[#1A1C22] hover:scale-105 shadow-lg'
                    }
                  `}
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transform: 'translate(-50%, -50%)',
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className={`text-xs mt-1 ${
                    selectedMood === mood.value ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {mood.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Energy Slider */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-700">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Nível de Energia
            </h3>
            <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {energy}
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={energy}
              onChange={(e) => setEnergy(parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-purple-600"
              style={{
                background: `linear-gradient(to right, rgb(147 51 234) 0%, rgb(147 51 234) ${energy * 10}%, rgb(229 231 235) ${energy * 10}%, rgb(229 231 235) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
              <span>Baixa</span>
              <span>Alta</span>
            </div>
          </div>
        </div>

        {/* Stress Slider */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-900">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Nível de Estresse
            </h3>
            <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {stress}
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="1"
              max="10"
              value={stress}
              onChange={(e) => setStress(parseInt(e.target.value))}
              className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full appearance-none cursor-pointer accent-purple-600"
              style={{
                background: `linear-gradient(to right, rgb(147 51 234) 0%, rgb(147 51 234) ${stress * 10}%, rgb(229 231 235) ${stress * 10}%, rgb(229 231 235) 100%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
              <span>Baixo</span>
              <span>Alto</span>
            </div>
          </div>
        </div>

        {/* Optional Note */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom duration-1000">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Quer anotar algo? (opcional)
          </h3>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Como foi seu dia? O que está sentindo?"
            className="w-full h-32 px-4 py-3 bg-white dark:bg-[#1A1C22] border-2 border-gray-200 dark:border-gray-700 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none"
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={selectedMood === null}
          className={`
            w-full h-14 rounded-2xl font-semibold text-lg
            transition-all duration-300
            ${selectedMood !== null
              ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
            }
          `}
        >
          Salvar Estado
        </button>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-8 max-w-sm mx-6 text-center space-y-4 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Estado Salvo!
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Seu check-in emocional foi registrado com sucesso
            </p>
            {/* Confetti effect */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 rounded-full animate-ping"
                  style={{
                    backgroundColor: ['#9333ea', '#a855f7', '#c084fc'][i % 3],
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 500}ms`,
                    animationDuration: `${1000 + Math.random() * 1000}ms`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
