/*
  Generated from the Supabase project with the connector's generate_typescript_types.
  Regenerate it after any migration instead of editing it by hand.
*/
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      add_ons: {
        Row: {
          blurb_en: string
          blurb_id: string
          boats: string[]
          covers_activity: string | null
          created_at: string
          estimated: boolean
          icon: string
          id: string
          is_active: boolean
          name_en: string
          name_id: string
          photo_path: string | null
          pricing: Json
          sort_order: number
          updated_at: string
        }
        Insert: {
          blurb_en: string
          blurb_id: string
          boats: string[]
          covers_activity?: string | null
          created_at?: string
          estimated?: boolean
          icon?: string
          id: string
          is_active?: boolean
          name_en: string
          name_id: string
          photo_path?: string | null
          pricing: Json
          sort_order?: number
          updated_at?: string
        }
        Update: {
          blurb_en?: string
          blurb_id?: string
          boats?: string[]
          covers_activity?: string | null
          created_at?: string
          estimated?: boolean
          icon?: string
          id?: string
          is_active?: boolean
          name_en?: string
          name_id?: string
          photo_path?: string | null
          pricing?: Json
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      admins: {
        Row: {
          user_id: string
        }
        Insert: {
          user_id: string
        }
        Update: {
          user_id?: string
        }
        Relationships: []
      }
      packages: {
        Row: {
          activities: string[]
          blurb_en: string
          blurb_id: string
          boat: string
          created_at: string
          duration_max_minutes: number
          duration_minutes: number
          excludes: Json
          highlights: Json
          id: string
          includes: Json
          is_active: boolean
          name_en: string
          name_id: string
          photo_path: string | null
          sort_order: number
          tiers: Json
          updated_at: string
        }
        Insert: {
          activities?: string[]
          blurb_en: string
          blurb_id: string
          boat: string
          created_at?: string
          duration_max_minutes: number
          duration_minutes: number
          excludes?: Json
          highlights?: Json
          id: string
          includes?: Json
          is_active?: boolean
          name_en: string
          name_id: string
          photo_path?: string | null
          sort_order?: number
          tiers: Json
          updated_at?: string
        }
        Update: {
          activities?: string[]
          blurb_en?: string
          blurb_id?: string
          boat?: string
          created_at?: string
          duration_max_minutes?: number
          duration_minutes?: number
          excludes?: Json
          highlights?: Json
          id?: string
          includes?: Json
          is_active?: boolean
          name_en?: string
          name_id?: string
          photo_path?: string | null
          sort_order?: number
          tiers?: Json
          updated_at?: string
        }
        Relationships: []
      }
      pickup_areas: {
        Row: {
          created_at: string
          estimated: boolean
          id: string
          is_active: boolean
          lead_minutes: number
          on_request: boolean
          name: string
          photo_path: string | null
          sort_order: number
          surcharge_idr: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          estimated?: boolean
          id: string
          is_active?: boolean
          lead_minutes: number
          on_request?: boolean
          name: string
          photo_path?: string | null
          sort_order?: number
          surcharge_idr: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          estimated?: boolean
          id?: string
          is_active?: boolean
          lead_minutes?: number
          on_request?: boolean
          name?: string
          photo_path?: string | null
          sort_order?: number
          surcharge_idr?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
