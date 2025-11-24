'use client'

import { useState, useRef, useEffect } from 'react'
import { Clock, ChevronUp, ChevronDown } from 'lucide-react'

interface ModernTimePickerProps {
  value?: string // formato "HH:MM"
  onChange?: (time: string) => void
  format?: '12h' | '24h'
}

export function ModernTimePicker({ value, onChange, format = '24h' }: ModernTimePickerProps) {
  const [hours, setHours] = useState(value ? parseInt(value.split(':')[0]) : 12)
  const [minutes, setMinutes] = useState(value ? parseInt(value.split(':')[1]) : 0)
  const [period, setPeriod] = useState<'AM' | 'PM'>('AM')

  const hoursRef = useRef<HTMLDivElement>(null)
  const minutesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (value) {
      const [h, m] = value.split(':').map(Number)
      setHours(h)
      setMinutes(m)
      if (format === '12h') {
        setPeriod(h >= 12 ? 'PM' : 'AM')
      }
    }
  }, [value, format])

  const handleHourChange = (newHour: number) => {
    const maxHour = format === '12h' ? 12 : 23
    const minHour = format === '12h' ? 1 : 0
    
    if (newHour > maxHour) newHour = minHour
    if (newHour < minHour) newHour = maxHour

    setHours(newHour)
    notifyChange(newHour, minutes)
  }

  const handleMinuteChange = (newMinute: number) => {
    if (newMinute > 59) newMinute = 0
    if (newMinute < 0) newMinute = 59

    setMinutes(newMinute)
    notifyChange(hours, newMinute)
  }

  const notifyChange = (h: number, m: number) => {
    let finalHour = h
    if (format === '12h' && period === 'PM' && h !== 12) {
      finalHour = h + 12
    } else if (format === '12h' && period === 'AM' && h === 12) {
      finalHour = 0
    }
    
    const timeString = `${finalHour.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`
    onChange?.(timeString)
  }

  const handlePeriodToggle = () => {
    const newPeriod = period === 'AM' ? 'PM' : 'AM'
    setPeriod(newPeriod)
    notifyChange(hours, minutes)
  }

  return (
    <div className="w-full bg-white dark:bg-[#1E293B] rounded-3xl p-8 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F8CFF] to-[#6BE090] flex items-center justify-center">
          <Clock className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-[#0E1114] dark:text-[#F6F8FA]">
          Selecionar Horário
        </h3>
      </div>

      {/* Time Display */}
      <div className="flex items-center justify-center gap-4 mb-8">
        {/* Hours */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => handleHourChange(hours + 1)}
            className="w-12 h-12 rounded-xl bg-[#F6F8FA] dark:bg-[#0E1114] flex items-center justify-center hover:bg-[#4F8CFF]/10 hover:text-[#4F8CFF] transition-all active:scale-95 mb-2"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          
          <div
            ref={hoursRef}
            className="w-24 h-32 bg-gradient-to-br from-[#4F8CFF] to-[#6BE090] rounded-2xl flex items-center justify-center shadow-xl"
          >
            <span className="text-6xl font-bold text-white">
              {hours.toString().padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={() => handleHourChange(hours - 1)}
            className="w-12 h-12 rounded-xl bg-[#F6F8FA] dark:bg-[#0E1114] flex items-center justify-center hover:bg-[#4F8CFF]/10 hover:text-[#4F8CFF] transition-all active:scale-95 mt-2"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Separator */}
        <span className="text-6xl font-bold text-[#4F8CFF] mb-4">:</span>

        {/* Minutes */}
        <div className="flex flex-col items-center">
          <button
            onClick={() => handleMinuteChange(minutes + 1)}
            className="w-12 h-12 rounded-xl bg-[#F6F8FA] dark:bg-[#0E1114] flex items-center justify-center hover:bg-[#4F8CFF]/10 hover:text-[#4F8CFF] transition-all active:scale-95 mb-2"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          
          <div
            ref={minutesRef}
            className="w-24 h-32 bg-gradient-to-br from-[#4F8CFF] to-[#6BE090] rounded-2xl flex items-center justify-center shadow-xl"
          >
            <span className="text-6xl font-bold text-white">
              {minutes.toString().padStart(2, '0')}
            </span>
          </div>

          <button
            onClick={() => handleMinuteChange(minutes - 1)}
            className="w-12 h-12 rounded-xl bg-[#F6F8FA] dark:bg-[#0E1114] flex items-center justify-center hover:bg-[#4F8CFF]/10 hover:text-[#4F8CFF] transition-all active:scale-95 mt-2"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* AM/PM Toggle (apenas para formato 12h) */}
        {format === '12h' && (
          <button
            onClick={handlePeriodToggle}
            className="ml-4 w-20 h-32 bg-[#F6F8FA] dark:bg-[#0E1114] rounded-2xl flex items-center justify-center hover:bg-[#4F8CFF]/10 transition-all active:scale-95"
          >
            <span className="text-2xl font-bold text-[#4F8CFF]">
              {period}
            </span>
          </button>
        )}
      </div>

      {/* Quick time buttons */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'Agora', value: new Date() },
          { label: '08:00', hours: 8, minutes: 0 },
          { label: '12:00', hours: 12, minutes: 0 },
          { label: '18:00', hours: 18, minutes: 0 }
        ].map((preset, i) => (
          <button
            key={i}
            onClick={() => {
              if ('value' in preset) {
                handleHourChange(preset.value.getHours())
                handleMinuteChange(preset.value.getMinutes())
              } else {
                handleHourChange(preset.hours)
                handleMinuteChange(preset.minutes)
              }
            }}
            className="h-12 bg-[#F6F8FA] dark:bg-[#0E1114] rounded-xl text-sm font-semibold text-[#64748B] dark:text-[#94A3B8] hover:bg-[#4F8CFF]/10 hover:text-[#4F8CFF] transition-all active:scale-95"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Current time display */}
      <div className="mt-6 pt-4 border-t border-[#CDE1FF] dark:border-[#334155] text-center">
        <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
          Horário selecionado
        </p>
        <p className="text-2xl font-bold text-[#0E1114] dark:text-[#F6F8FA] mt-1">
          {hours.toString().padStart(2, '0')}:{minutes.toString().padStart(2, '0')}
          {format === '12h' && ` ${period}`}
        </p>
      </div>
    </div>
  )
}
