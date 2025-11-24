'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Camera, Sparkles } from 'lucide-react'

export default function FacialAnalysisPage() {
  const router = useRouter()
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [hasPhoto, setHasPhoto] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user' } 
      })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      alert('Permissão de câmera negada. Por favor, permita o acesso à câmera.')
    }
  }

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d')
      if (context) {
        canvasRef.current.width = videoRef.current.videoWidth
        canvasRef.current.height = videoRef.current.videoHeight
        context.drawImage(videoRef.current, 0, 0)
        setHasPhoto(true)
      }
    }
  }

  const analyzePhoto = () => {
    setIsAnalyzing(true)
    // Simulate analysis
    setTimeout(() => {
      router.push('/wellness/facial-analysis/results')
    }, 3000)
  }

  useState(() => {
    startCamera()
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      {/* Header */}
      <div className="p-6 flex items-center justify-between relative z-10">
        <button
          onClick={() => router.push('/wellness')}
          className="p-2 hover:bg-white/10 rounded-xl transition-all"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-xl font-bold text-white">
          Análise Facial
        </h1>
        <div className="w-10" />
      </div>

      {!hasPhoto ? (
        <div className="flex flex-col items-center justify-center px-6 space-y-6">
          {/* Camera View */}
          <div className="relative w-full max-w-md aspect-[3/4] rounded-[26px] overflow-hidden shadow-2xl">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            
            {/* Face Frame Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-80 border-4 border-purple-400 rounded-[40px] relative animate-pulse">
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-[12px]" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-[12px]" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-[12px]" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-[12px]" />
              </div>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-white text-lg font-medium bg-black/50 backdrop-blur-sm py-3 px-6 rounded-full inline-block">
                Posicione seu rosto dentro da moldura
              </p>
            </div>
          </div>

          {/* Capture Button */}
          <button
            onClick={capturePhoto}
            className="w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
          >
            <Camera className="w-10 h-10 text-purple-600" />
          </button>

          {/* Hidden Canvas */}
          <canvas ref={canvasRef} className="hidden" />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-6 space-y-6">
          {/* Preview */}
          <div className="relative w-full max-w-md aspect-[3/4] rounded-[26px] overflow-hidden shadow-2xl">
            <canvas
              ref={canvasRef}
              className="w-full h-full object-cover"
            />
            
            {isAnalyzing && (
              <>
                {/* Scanning Line */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-scan" 
                       style={{ 
                         animation: 'scan 2s linear infinite',
                         boxShadow: '0 0 20px rgba(168, 85, 247, 0.8)'
                       }} 
                  />
                </div>
                
                {/* Analysis Text */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm">
                  <div className="text-center space-y-4">
                    <Sparkles className="w-16 h-16 text-purple-400 mx-auto animate-pulse" />
                    <p className="text-white text-xl font-semibold">
                      Analisando...
                    </p>
                    <p className="text-white/70 text-sm">
                      IA processando características faciais
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Action Buttons */}
          {!isAnalyzing && (
            <div className="flex gap-4 w-full max-w-md">
              <button
                onClick={() => {
                  setHasPhoto(false)
                  startCamera()
                }}
                className="flex-1 h-14 bg-white/10 backdrop-blur-sm text-white rounded-2xl font-semibold hover:bg-white/20 active:scale-[0.98] transition-all"
              >
                Tirar Outra
              </button>
              <button
                onClick={analyzePhoto}
                className="flex-1 h-14 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-2xl font-semibold hover:shadow-2xl active:scale-[0.98] transition-all"
              >
                Analisar Rosto
              </button>
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  )
}
