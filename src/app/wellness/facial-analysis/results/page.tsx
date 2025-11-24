'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ChevronLeft, 
  Check, 
  AlertCircle, 
  Sparkles,
  Eye,
  Smile,
  Activity,
  User,
  Save,
  GitCompare
} from 'lucide-react'

export default function ResultsPage() {
  const router = useRouter()
  const [showSaveSuccess, setShowSaveSuccess] = useState(false)

  const results = [
    {
      icon: <Activity className="w-6 h-6" />,
      title: 'Simetria Facial',
      score: 8.5,
      color: 'from-green-500 to-emerald-500',
      status: 'Excelente',
      explanation: 'Sua simetria facial está acima da média',
      suggestion: 'Relaxar a mandíbula melhora sua simetria aparente. Pratique exercícios de relaxamento facial.'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Fadiga Facial',
      score: 6.2,
      color: 'from-yellow-500 to-orange-500',
      status: 'Moderado',
      explanation: 'Sinais leves de cansaço detectados',
      suggestion: 'Ilumine mais a região dos olhos – isso cria aparência mais energética. Considere usar soro para olheiras.'
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Hidratação da Pele',
      score: 7.8,
      color: 'from-blue-500 to-cyan-500',
      status: 'Bom',
      explanation: 'Pele com boa hidratação geral',
      suggestion: 'Aperfeiçoar skincare pode reduzir a opacidade da pele. Mantenha hidratação constante.'
    },
    {
      icon: <User className="w-6 h-6" />,
      title: 'Postura do Pescoço',
      score: 6.8,
      color: 'from-purple-500 to-pink-500',
      status: 'Atenção',
      explanation: 'Leve inclinação detectada',
      suggestion: 'Sua postura está levemente curvada; alinhar o pescoço melhora sua presença. Pratique exercícios posturais.'
    },
    {
      icon: <Smile className="w-6 h-6" />,
      title: 'Expressão Predominante',
      score: 8.0,
      color: 'from-purple-600 to-purple-700',
      status: 'Neutro',
      explanation: 'Expressão equilibrada e natural',
      suggestion: 'Expressão neutra ajuda nas fotos. Continue mantendo naturalidade nas expressões.'
    }
  ]

  const handleSave = () => {
    setShowSaveSuccess(true)
    setTimeout(() => {
      setShowSaveSuccess(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-50 dark:from-[#0E0F13] dark:via-[#1A1C22] dark:to-[#0E0F13]">
      {/* Header */}
      <div className="p-6 flex items-center justify-between">
        <button
          onClick={() => router.push('/wellness/facial-analysis')}
          className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600 dark:text-gray-400" />
        </button>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          Resultados da Análise
        </h1>
        <div className="w-10" />
      </div>

      <div className="px-6 pb-24 space-y-6">
        {/* Overall Score */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-[26px] p-8 text-center space-y-4 shadow-xl animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto">
            <span className="text-4xl font-bold text-white">7.5</span>
          </div>
          <h2 className="text-2xl font-bold text-white">
            Análise Completa
          </h2>
          <p className="text-white/90">
            Sua análise facial foi processada com sucesso
          </p>
        </div>

        {/* Results Cards */}
        {results.map((result, index) => (
          <div
            key={result.title}
            className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-6 shadow-lg animate-in fade-in slide-in-from-right"
            style={{
              animationDelay: `${(index + 1) * 150}ms`,
              animationFillMode: 'backwards'
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${result.color} flex items-center justify-center text-white shadow-lg`}>
                  {result.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {result.title}
                  </h3>
                  <span className={`text-sm font-medium ${
                    result.score >= 8 ? 'text-green-500' :
                    result.score >= 7 ? 'text-blue-500' :
                    result.score >= 6 ? 'text-yellow-500' :
                    'text-orange-500'
                  }`}>
                    {result.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {result.score}
                </span>
                <span className="text-gray-500 dark:text-gray-400">/10</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-4">
              <div 
                className={`h-full bg-gradient-to-r ${result.color} rounded-full transition-all duration-1000`}
                style={{ 
                  width: `${result.score * 10}%`,
                  animationDelay: `${(index + 1) * 150}ms`
                }}
              />
            </div>

            {/* Explanation */}
            <div className="space-y-3">
              <div className="flex items-start gap-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                <AlertCircle className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  {result.explanation}
                </p>
              </div>

              {/* Suggestion */}
              <div className="flex items-start gap-2 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-xl border-l-4 border-purple-500">
                <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
                    Dica Grow-Up
                  </p>
                  <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {result.suggestion}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="flex-1 h-14 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl font-semibold hover:shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Salvar Análise
          </button>
          <button
            onClick={() => router.push('/wellness/facial-analysis/compare')}
            className="flex-1 h-14 bg-white dark:bg-[#1A1C22] border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-2xl font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <GitCompare className="w-5 h-5" />
            Comparar
          </button>
        </div>
      </div>

      {/* Save Success Modal */}
      {showSaveSuccess && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300">
          <div className="bg-white dark:bg-[#1A1C22] rounded-[26px] p-8 max-w-sm mx-6 text-center space-y-4 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-700 rounded-full flex items-center justify-center mx-auto relative">
              <Check className="w-10 h-10 text-white" />
              <div className="absolute inset-0 rounded-full bg-purple-500 animate-ping opacity-75" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Análise Salva!
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Você pode comparar com análises futuras
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
