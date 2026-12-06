import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export type TeamStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export type PlayerRole = 'Batsman' | 'Bowler' | 'All-rounder' | 'Wicket-keeper'

export type Player = {
  id: string
  team_id: string
  full_name: string
  phone_number: string
  player_role: PlayerRole
  created_at: string
}

export type Team = {
  id: string
  team_name: string
  captain_name: string
  captain_phone: string
  city: string
  utr_id: string
  payment_screenshot_url: string
  status: TeamStatus
  group: string | null
  players: Player[]
  created_at: string
  rejected_reason: string | null
}

export type TournamentConfig = {
  registration_open: boolean
  registration_deadline: string
  tournament_vpa: string
  tournament_amount: number
}