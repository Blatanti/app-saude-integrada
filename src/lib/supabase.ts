import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos do banco de dados
export type Database = {
  users: {
    id: string
    email: string
    name: string
    birth_date: string
    gender?: string
    created_at: string
  }
  sleep_records: {
    id: string
    user_id: string
    date: string
    sleep_time: string
    wake_time: string
    duration_hours: number
    quality_score: number
    cycles_light: number
    cycles_deep: number
    cycles_rem: number
    notes?: string
    created_at: string
  }
  movement_records: {
    id: string
    user_id: string
    date: string
    type: 'run' | 'walk'
    duration_seconds: number
    distance_km: number
    pace_min_km: number
    calories: number
    created_at: string
  }
  nutrition_records: {
    id: string
    user_id: string
    date: string
    meal_type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
    calories: number
    protein_g: number
    carbs_g: number
    fat_g: number
    description?: string
    created_at: string
  }
  wellness_records: {
    id: string
    user_id: string
    date: string
    mood: number
    stress_level: number
    anxiety_level: number
    notes?: string
    created_at: string
  }
  quiz_responses: {
    id: string
    user_id: string
    quiz_type: 'sleep' | 'movement' | 'nutrition' | 'wellness'
    responses: any
    score: number
    completed_at: string
  }
}
