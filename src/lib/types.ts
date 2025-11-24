export type Screen = 
  | 'splash' 
  | 'onboarding' 
  | 'login' 
  | 'signup' 
  | 'home' 
  | 'settings' 
  | 'premium' 
  | 'quiz' 
  | 'quiz-result' 
  | 'sleep-plan'
  | 'sleep-report'
  | 'sleep-wind-down'
  | 'sleep-breathing'
  | 'sleep-dreams'
  | 'movement-plan'
  | 'movement-tracking'
  | 'movement-history'
  | 'movement-goals'
  | 'nutrition-plan'
  | 'nutrition-register'
  | 'nutrition-camera'
  | 'nutrition-history'
  | 'wellness-plan'
  | 'wellness-meditation'
  | 'wellness-diary'
  | 'wellness-reports'

export type Tab = 'sleep' | 'movement' | 'nutrition' | 'wellness'

export type OnboardingStep = 0 | 1 | 2

export interface QuizAnswer {
  question: string
  answer: string | number
}

export interface UserProfile {
  id?: string
  name: string
  email: string
  birthDate: string
  gender?: string
}

export interface SleepData {
  date: string
  sleepTime: string
  wakeTime: string
  duration: number
  quality: number
  cyclesLight: number
  cyclesDeep: number
  cyclesRem: number
  notes?: string
}

export interface MovementData {
  date: string
  type: 'run' | 'walk'
  duration: number
  distance: number
  pace: number
  calories: number
}

export interface NutritionData {
  date: string
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  calories: number
  protein: number
  carbs: number
  fat: number
  description?: string
}

export interface WellnessData {
  date: string
  mood: number
  stressLevel: number
  anxietyLevel: number
  notes?: string
}
