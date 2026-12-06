-- BCT Flood Light Cricket Tournament Database Schema
-- Run this in Supabase SQL Editor

-- Teams table
CREATE TABLE teams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_name TEXT NOT NULL,
  captain_name TEXT NOT NULL,
  captain_phone TEXT NOT NULL,
  team_city TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING', -- PENDING, APPROVED, REJECTED
  utr_id TEXT, -- UPI Transaction Reference
  payment_screenshot_url TEXT, -- URL in Supabase Storage
  rejected_reason TEXT,
  rejected_at TIMESTAMP WITH TIME ZONE,
  group_name TEXT, -- Group A, B, C, D (assigned on approval)
  players JSONB NOT NULL, -- Array of 6 players
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster queries by status
CREATE INDEX idx_teams_status ON teams(status);
CREATE INDEX idx_teams_group ON teams(group_name);

-- Players table (optional, for detailed player tracking)
CREATE TABLE players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id UUID REFERENCES teams(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  role TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tournament settings table
CREATE TABLE tournament_settings (
  id SERIAL PRIMARY KEY,
  max_teams INTEGER DEFAULT 24,
  registration_fee INTEGER DEFAULT 500,
  utr_verification BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert default settings
INSERT INTO tournament_settings (max_teams, registration_fee, utr_verification)
VALUES (24, 500, true);

-- Create the default tournament settings if not exists
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM tournament_settings WHERE id = 1) THEN
    INSERT INTO tournament_settings (max_teams, registration_fee, utr_verification)
    VALUES (24, 500, true);
  END IF;
END $$;

-- Note: Admin credentials are NOT stored in the database
-- They are managed via environment variables:
-- ADMIN_1_USER, ADMIN_1_HASH, ADMIN_2_USER, ADMIN_2_HASH