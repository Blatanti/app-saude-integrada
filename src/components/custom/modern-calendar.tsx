'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ModernCalendarProps {
  selectedDate: Date
  onSelectDate: (date: Date) => void
  highlightedDates?: Date[]
}

export function ModernCalendar({ selectedDate, onSelectDate, highlightedDates = [] }: ModernCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1))

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ]

  const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days: (Date | null)[] = []

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }

    return days
  }

  const isDateHighlighted = (date: Date | null) => {
    if (!date) return false
    return highlightedDates.some(
      (highlightedDate) =>
        highlightedDate.getDate() === date.getDate() &&
        highlightedDate.getMonth() === date.getMonth() &&
        highlightedDate.getFullYear() === date.getFullYear()
    )
  }

  const isDateSelected = (date: Date | null) => {
    if (!date) return false
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    )
  }

  const isToday = (date: Date | null) => {
    if (!date) return false
    const today = new Date()
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    )
  }

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))
  }

  const days = getDaysInMonth(currentMonth)

  return (
    <div className="w-full bg-gradient-to-br from-[#4F8CFF]/10 to-[#6BE090]/10 rounded-2xl p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={goToPreviousMonth}
          className="p-2 hover:bg-white/50 dark:hover:bg-black/20 rounded-xl transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-[#64748B] dark:text-[#94A3B8]" />
        </button>
        <h3 className="font-semibold text-[#0E1114] dark:text-[#F6F8FA]">
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </h3>
        <button
          onClick={goToNextMonth}
          className="p-2 hover:bg-white/50 dark:hover:bg-black/20 rounded-xl transition-all"
        >
          <ChevronRight className="w-5 h-5 text-[#64748B] dark:text-[#94A3B8]" />
        </button>
      </div>

      {/* Day names */}
      <div className="grid grid-cols-7 gap-2">
        {dayNames.map((day) => (
          <div key={day} className="text-center text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((date, index) => {
          if (!date) {
            return <div key={`empty-${index}`} className="aspect-square" />
          }

          const highlighted = isDateHighlighted(date)
          const selected = isDateSelected(date)
          const today = isToday(date)

          return (
            <button
              key={date.toISOString()}
              onClick={() => onSelectDate(date)}
              className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                selected
                  ? 'bg-[#4F8CFF] text-white shadow-lg scale-105'
                  : highlighted
                  ? 'bg-[#6BE090]/20 text-[#6BE090] border-2 border-[#6BE090]'
                  : today
                  ? 'bg-white dark:bg-[#1E293B] text-[#4F8CFF] border-2 border-[#4F8CFF]'
                  : 'bg-white/50 dark:bg-[#1E293B]/50 text-[#0E1114] dark:text-[#F6F8FA] hover:bg-white dark:hover:bg-[#1E293B] hover:scale-105'
              }`}
            >
              {date.getDate()}
            </button>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-[#4F8CFF]" />
          <span className="text-[#64748B] dark:text-[#94A3B8]">Selecionado</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full bg-[#6BE090]" />
          <span className="text-[#64748B] dark:text-[#94A3B8]">Destaque</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded-full border-2 border-[#4F8CFF]" />
          <span className="text-[#64748B] dark:text-[#94A3B8]">Hoje</span>
        </div>
      </div>
    </div>
  )
}
