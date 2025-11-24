export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          birth_date: string | null
          gender: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          birth_date?: string | null
          gender?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string
          birth_date?: string | null
          gender?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      sleep_data: {
        Row: {
          id: string
          user_id: string
          date: string
          sleep_time: string
          wake_time: string
          quality_score: number | null
          duration_minutes: number | null
          cycles: number | null
          deep_sleep_percent: number | null
          light_sleep_percent: number | null
          rem_sleep_percent: number | null
          awakenings: number
          time_to_sleep_minutes: number | null
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          sleep_time: string
          wake_time: string
          quality_score?: number | null
          duration_minutes?: number | null
          cycles?: number | null
          deep_sleep_percent?: number | null
          light_sleep_percent?: number | null
          rem_sleep_percent?: number | null
          awakenings?: number
          time_to_sleep_minutes?: number | null
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          sleep_time?: string
          wake_time?: string
          quality_score?: number | null
          duration_minutes?: number | null
          cycles?: number | null
          deep_sleep_percent?: number | null
          light_sleep_percent?: number | null
          rem_sleep_percent?: number | null
          awakenings?: number
          time_to_sleep_minutes?: number | null
          notes?: string | null
          created_at?: string
        }
      }
      night_routines: {
        Row: {
          id: string
          user_id: string
          title: string
          time: string
          completed: boolean
          order_index: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          time: string
          completed?: boolean
          order_index?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          time?: string
          completed?: boolean
          order_index?: number | null
          created_at?: string
        }
      }
      dreams: {
        Row: {
          id: string
          user_id: string
          date: string
          title: string
          content: string
          emotions: string[]
          tags: string[]
          intensity: number | null
          clarity: number | null
          dream_type: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          title: string
          content: string
          emotions?: string[]
          tags?: string[]
          intensity?: number | null
          clarity?: number | null
          dream_type?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          title?: string
          content?: string
          emotions?: string[]
          tags?: string[]
          intensity?: number | null
          clarity?: number | null
          dream_type?: string | null
          created_at?: string
        }
      }
      sleep_analysis: {
        Row: {
          id: string
          user_id: string
          date: string
          analysis_type: string
          insights: Json | null
          recommendations: string[]
          score: number | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          analysis_type: string
          insights?: Json | null
          recommendations?: string[]
          score?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          analysis_type?: string
          insights?: Json | null
          recommendations?: string[]
          score?: number | null
          created_at?: string
        }
      }
    }
  }
}
