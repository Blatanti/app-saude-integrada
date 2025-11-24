'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Plus, Check, Calendar } from 'lucide-react'

export default function JournalPage() {
  const router = useRouter()
  const [showEditor, setShowEditor] = useState(false)
  const [currentEntry, setCurrentEntry] = useState('')
  const [entries, setEntries] = useState([
    {
      id: 1,
      date: '2024-01-20',
      preview: 'Hoje foi um dia produtivo. Consegui finalizar todos os projetos...',
      content: 'Hoje foi um dia produtivo. Consegui finalizar todos os projetos que estava pendente. Me sinto realizado e grato por ter conseguido manter o foco.'
    },
    {
      id: 2,
      date: '2024-01-19',
      preview: 'Reflexão sobre mudanças pessoais. Percebi que estou evoluindo...',
      content: 'Reflexão sobre mudanças pessoais. Percebi que estou evoluindo em aspectos que antes me causavam ansiedade. Isso me traz esperança.'
    }
  ])

  const suggestions = [
    "O que você aprendeu hoje?",
    "Algo que te deixou ansioso?",
    "Uma vitória do dia?",
    "O que te fez sorrir hoje?",
    "Como você se cuidou hoje?"
  ]

  const [currentSuggestion, setCurrentSuggestion] = useState(0)

  const handleSave = () => {
    if (currentEntry.trim()) {
      const newEntry = {
        id: entries.length + 1,
        date: new Date().toISOString().split('T')[0],
        preview: currentEntry.substring(0, 60) + '...',
        content: currentEntry
      }
      setEntries([newEntry, ...entries])
      setCurrentEntry('')
      setShowEditor(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {!showEditor ? (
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
              Diário
            </h1>
          </div>

          {/* Entries List */}
          <div className="px-6 pb-24 space-y-4">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                className="bg-white dark:bg-[#1A1C22] rounded-[20px] p-6 shadow-lg hover:shadow-xl transition-all duration-300 animate-in slide-in-from-right"
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'backwards'
                }}
              >
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(entry.date).toLocaleDateString('pt-BR')}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {entry.preview}
                </p>
              </div>
            ))}
          </div>

          {/* FAB */}
          <button
            onClick={() => setShowEditor(true)}
            className="fixed bottom-24 right-6 w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
          >
            <Plus className="w-8 h-8 text-white" />
          </button>
        </>
      ) : (
        <>
          {/* Editor Header */}
          <div className="p-6 flex items-center justify-between">
            <button
              onClick={() => setShowEditor(false)}
              className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            </button>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
              Nova Entrada
            </h1>
            <button
              onClick={handleSave}
              className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
            >
              <Check className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </button>
          </div>

          <div className="px-6 pb-24 space-y-6">
            {/* Rotating Suggestion */}
            <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-[20px] p-6 text-center animate-in fade-in duration-500">
              <p className="text-white text-lg font-medium">
                {suggestions[currentSuggestion]}
              </p>
              <button
                onClick={() => setCurrentSuggestion((prev) => (prev + 1) % suggestions.length)}
                className="mt-3 text-sm text-white/80 hover:text-white transition-colors"
              >
                Outra sugestão →
              </button>
            </div>

            {/* Text Editor */}
            <div className="animate-in fade-in slide-in-from-bottom duration-700">
              <textarea
                value={currentEntry}
                onChange={(e) => setCurrentEntry(e.target.value)}
                placeholder="Escreva seus pensamentos aqui..."
                className="w-full h-96 px-6 py-4 bg-white dark:bg-[#1A1C22] border-2 border-gray-200 dark:border-gray-700 rounded-[20px] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none text-lg leading-relaxed"
                autoFocus
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={!currentEntry.trim()}
              className={`
                w-full h-14 rounded-2xl font-semibold text-lg
                transition-all duration-300
                ${currentEntry.trim()
                  ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              Salvar Entrada
            </button>
          </div>
        </>
      )}
    </div>
  )
}
