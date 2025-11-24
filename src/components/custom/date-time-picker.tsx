'use client'

import { useState } from 'react'
import { ModernCalendar } from './modern-calendar'
import { ModernTimePicker } from './modern-time-picker'
import { Calendar, Clock, Check } from 'lucide-react'

interface DateTimePickerProps {
  value?: Date
  onChange?: (date: Date) => void
  showTime?: boolean
  minDate?: Date
  maxDate?: Date
  timeFormat?: '12h' | '24h'
}

export function DateTimePicker({ 
  value, 
  onChange, 
  showTime = true,
  minDate,
  maxDate,
  timeFormat = '24h'
}: DateTimePickerProps) {
  const [selectedDate, setSelectedDate] = useState(value || new Date())
  const [mode, setMode] = useState<'date' | 'time'>('date')

  const handleDateChange = (date: Date) => {
    const newDate = new Date(date)
    newDate.setHours(selectedDate.getHours())
    newDate.setMinutes(selectedDate.getMinutes())
    setSelectedDate(newDate)
    
    if (!showTime) {
      onChange?.(newDate)
    }
  }

  const handleTimeChange = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number)
    const newDate = new Date(selectedDate)
    newDate.setHours(hours)
    newDate.setMinutes(minutes)
    setSelectedDate(newDate)
  }

  const handleConfirm = () => {
    onChange?.(selectedDate)
  }

  return (
    <div className="w-full space-y-4">
      {/* Mode Toggle */}
      {showTime && (
        <div className="flex gap-2 bg-[#F6F8FA] dark:bg-[#0E1114] rounded-2xl p-1">
          <button
            onClick={() => setMode('date')}
            className={`flex-1 h-12 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
              mode === 'date'
                ? 'bg-white dark:bg-[#1E293B] text-[#4F8CFF] shadow-lg'
                : 'text-[#64748B] dark:text-[#94A3B8]'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Data
          </button>
          <button
            onClick={() => setMode('time')}
            className={`flex-1 h-12 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
              mode === 'time'
                ? 'bg-white dark:bg-[#1E293B] text-[#4F8CFF] shadow-lg'
                : 'text-[#64748B] dark:text-[#94A3B8]'
            }`}
          >
            <Clock className="w-4 h-4" />
            Horário
          </button>
        </div>
      )}

      {/* Picker */}
      {mode === 'date' ? (
        <ModernCalendar
          value={selectedDate}
          onChange={handleDateChange}
          minDate={minDate}
          maxDate={maxDate}
        />
      ) : (
        <ModernTimePicker
          value={`${selectedDate.getHours().toString().padStart(2, '0')}:${selectedDate.getMinutes().toString().padStart(2, '0')}`}
          onChange={handleTimeChange}
          format={timeFormat}
        />
      )}

      {/* Confirm Button */}
      {showTime && (
        <button
          onClick={handleConfirm}
          className="w-full h-14 bg-gradient-to-r from-[#4F8CFF] to-[#6BE090] text-white rounded-2xl font-semibold text-lg hover:opacity-90 active:scale-[0.98] transition-all shadow-xl flex items-center justify-center gap-2"
        >
          <Check className="w-5 h-5" />
          Confirmar
        </button>
      )}
    </div>
  )
}
