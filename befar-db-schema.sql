-- ============================================================
-- Befar – Supabase Database Schema
-- Run this in your Supabase SQL Editor after creating a project
-- ============================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. PROFILES (extends Supabase Auth)
-- ============================================================
-- Every user gets a profile. Role determines customer vs contractor.

CREATE TYPE user_role AS ENUM ('customer', 'contractor');

CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 2. CONTRACTOR PROFILES (business details)
-- ============================================================

CREATE TYPE trade_type AS ENUM (
  'rorlegger',    -- plumber
  'elektriker',   -- electrician
  'maler',        -- painter
  'snekker',      -- carpenter
  'flislegger',   -- tiler
  'totalleverandor', -- general contractor
  'annet'         -- other
);

CREATE TABLE contractor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL UNIQUE REFERENCES profiles(id) ON DELETE CASCADE,
  company_name TEXT NOT NULL,
  org_number TEXT,              -- Norwegian org number (9 digits)
  trades trade_type[] NOT NULL, -- a contractor can have multiple trades
  service_area TEXT[],          -- e.g. ['Oslo', 'Akershus']
  bio TEXT,
  website TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 3. SUBSCRIPTIONS
-- ============================================================

CREATE TYPE subscription_plan AS ENUM ('starter', 'pro');
CREATE TYPE subscription_status AS ENUM ('active', 'past_due', 'cancelled', 'trialing');

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  contractor_id UUID NOT NULL REFERENCES contractor_profiles(id) ON DELETE CASCADE,
  plan subscription_plan NOT NULL DEFAULT 'starter',
  status subscription_status NOT NULL DEFAULT 'trialing',
  monthly_price_nok INTEGER NOT NULL,        -- price in whole NOK
  is_annual_binding BOOLEAN NOT NULL DEFAULT false,
  cases_used_this_month INTEGER NOT NULL DEFAULT 0,
  cases_limit INTEGER,                        -- NULL = unlimited (pro)
  current_period_start TIMESTAMPTZ NOT NULL DEFAULT now(),
  current_period_end TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 4. INSPECTIONS (Befaringer) – the core entity
-- ============================================================

CREATE TYPE inspection_status AS ENUM (
  'draft',          -- customer is still filling in
  'submitted',      -- sent, waiting for AI analysis
  'analyzed',       -- AI analysis complete, ready for contractor
  'quoted',         -- contractor has sent a quote
  'accepted',       -- customer accepted quote
  'declined',       -- customer declined
  'expired'         -- no response within time limit
);

CREATE TYPE job_type AS ENUM (
  'bad',            -- bathroom
  'kjokken',        -- kitchen
  'elektrisk',      -- electrical
  'maling',         -- painting
  'gulv',           -- flooring
  'tak',            -- roof
  'fasade',         -- facade
  'tilbygg',        -- extension
  'annet'           -- other
);

CREATE TABLE inspections (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  contractor_id UUID REFERENCES contractor_profiles(id),  -- NULL if not yet assigned
  job_type job_type NOT NULL,
  title TEXT NOT NULL,                  -- e.g. "Totalrenovering bad, Torshov"
  description TEXT,                     -- free-text from customer
  address_street TEXT,
  address_city TEXT,
  address_zip TEXT,
  status inspection_status NOT NULL DEFAULT 'draft',
  ai_summary TEXT,                      -- AI-generated summary for contractor
  ai_price_estimate_low INTEGER,        -- estimated price range low (NOK)
  ai_price_estimate_high INTEGER,       -- estimated price range high (NOK)
  ai_needs_physical_inspection BOOLEAN, -- AI recommendation
  ai_analysis_completed_at TIMESTAMPTZ,
  submitted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 5. ROOMS (scanned rooms within an inspection)
-- ============================================================

CREATE TABLE rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inspection_id UUID NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  name TEXT NOT NULL,                    -- e.g. "Bad", "Kjøkken"
  floor_plan_url TEXT,                   -- URL to 2D plan from LiDAR scan
  scan_data_url TEXT,                    -- raw scan data (3D model if available)
  width_cm INTEGER,
  length_cm INTEGER,
  height_cm INTEGER,
  area_sqm NUMERIC(8,2),                -- calculated area in m²
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 6. INSPECTION QUESTIONS & ANSWERS
-- ============================================================
-- Questions are templated per job type. Answers are per inspection.

CREATE TYPE question_input_type AS ENUM (
  'yes_no_unknown',   -- ja / nei / vet ikke
  'single_choice',    -- one option from a list
  'multiple_choice',  -- multiple options
  'text',             -- free text
  'number'            -- numeric input
);

CREATE TABLE question_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  job_type job_type NOT NULL,
  question_text TEXT NOT NULL,            -- e.g. "Er det gulvvarme i badet i dag?"
  input_type question_input_type NOT NULL,
  options JSONB,                          -- for choice types: ["Ja", "Nei", "Vet ikke"]
  image_examples TEXT[],                  -- URLs to example images
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE inspection_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inspection_id UUID NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES question_templates(id),
  answer_value TEXT,                     -- the actual answer
  answer_json JSONB,                     -- structured answer for multi-choice
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(inspection_id, question_id)
);

-- ============================================================
-- 7. PHOTOS (guided photos with AI analysis)
-- ============================================================

CREATE TYPE photo_category AS ENUM (
  'ror_under_vask',      -- pipes under sink
  'sikringsskap',        -- fuse box
  'sluk',                -- drain
  'gulv',                -- floor
  'fliser',              -- tiles
  'vegg',                -- wall
  'tak',                 -- ceiling
  'vindu',               -- window
  'oversikt',            -- overview shot
  'annet'                -- other
);

CREATE TABLE inspection_photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inspection_id UUID NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  room_id UUID REFERENCES rooms(id) ON DELETE SET NULL,
  category photo_category NOT NULL,
  storage_path TEXT NOT NULL,             -- path in Supabase Storage
  url TEXT NOT NULL,                      -- public or signed URL
  caption TEXT,                           -- customer note
  ai_description TEXT,                    -- AI-generated description
  ai_findings JSONB,                      -- structured AI findings
  -- e.g. {"pipe_type": "copper", "estimated_age": "20+ years", "issues": ["corrosion"]}
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 8. QUOTES (Tilbud)
-- ============================================================

CREATE TYPE quote_status AS ENUM (
  'draft',
  'sent',
  'viewed',
  'accepted',
  'declined',
  'expired'
);

CREATE TABLE quotes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inspection_id UUID NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  contractor_id UUID NOT NULL REFERENCES contractor_profiles(id) ON DELETE CASCADE,
  status quote_status NOT NULL DEFAULT 'draft',
  title TEXT NOT NULL,
  description TEXT,
  line_items JSONB NOT NULL DEFAULT '[]',
  -- e.g. [{"description": "Riving av eksisterende bad", "amount": 25000}, ...]
  total_amount INTEGER NOT NULL,          -- total in NOK
  valid_until DATE,
  public_url TEXT,                        -- shareable quote page URL
  sent_at TIMESTAMPTZ,
  viewed_at TIMESTAMPTZ,
  responded_at TIMESTAMPTZ,
  customer_note TEXT,                     -- note from customer on accept/decline
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 9. MESSAGES (in-app communication)
-- ============================================================

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  inspection_id UUID NOT NULL REFERENCES inspections(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES profiles(id),
  body TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- 10. NOTIFICATIONS
-- ============================================================

CREATE TYPE notification_channel AS ENUM ('in_app', 'email', 'sms');
CREATE TYPE notification_status AS ENUM ('pending', 'sent', 'failed');

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  recipient_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  channel notification_channel NOT NULL,
  subject TEXT,
  body TEXT NOT NULL,
  status notification_status NOT NULL DEFAULT 'pending',
  related_inspection_id UUID REFERENCES inspections(id) ON DELETE SET NULL,
  sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- INDEXES for performance
-- ============================================================

CREATE INDEX idx_inspections_customer ON inspections(customer_id);
CREATE INDEX idx_inspections_contractor ON inspections(contractor_id);
CREATE INDEX idx_inspections_status ON inspections(status);
CREATE INDEX idx_inspection_photos_inspection ON inspection_photos(inspection_id);
CREATE INDEX idx_inspection_answers_inspection ON inspection_answers(inspection_id);
CREATE INDEX idx_rooms_inspection ON rooms(inspection_id);
CREATE INDEX idx_quotes_inspection ON quotes(inspection_id);
CREATE INDEX idx_quotes_contractor ON quotes(contractor_id);
CREATE INDEX idx_messages_inspection ON messages(inspection_id);
CREATE INDEX idx_notifications_recipient ON notifications(recipient_id);
CREATE INDEX idx_contractor_profiles_user ON contractor_profiles(user_id);

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE contractor_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspections ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE inspection_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own profile
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);

-- Contractor profiles: public read, owner write
CREATE POLICY "Anyone can view contractor profiles"
  ON contractor_profiles FOR SELECT USING (true);

CREATE POLICY "Contractor can update own profile"
  ON contractor_profiles FOR UPDATE
  USING (user_id = auth.uid());

-- Inspections: customer sees own, contractor sees assigned
CREATE POLICY "Customer can view own inspections"
  ON inspections FOR SELECT
  USING (customer_id = auth.uid());

CREATE POLICY "Contractor can view assigned inspections"
  ON inspections FOR SELECT
  USING (
    contractor_id IN (
      SELECT id FROM contractor_profiles WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Customer can create inspections"
  ON inspections FOR INSERT
  WITH CHECK (customer_id = auth.uid());

CREATE POLICY "Customer can update own draft inspections"
  ON inspections FOR UPDATE
  USING (customer_id = auth.uid() AND status = 'draft');

-- Rooms: follows inspection access
CREATE POLICY "Users can view rooms for their inspections"
  ON rooms FOR SELECT
  USING (
    inspection_id IN (
      SELECT id FROM inspections
      WHERE customer_id = auth.uid()
         OR contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Customer can add rooms to own inspections"
  ON rooms FOR INSERT
  WITH CHECK (
    inspection_id IN (
      SELECT id FROM inspections WHERE customer_id = auth.uid() AND status = 'draft'
    )
  );

-- Photos: follows inspection access
CREATE POLICY "Users can view photos for their inspections"
  ON inspection_photos FOR SELECT
  USING (
    inspection_id IN (
      SELECT id FROM inspections
      WHERE customer_id = auth.uid()
         OR contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Customer can upload photos to own inspections"
  ON inspection_photos FOR INSERT
  WITH CHECK (
    inspection_id IN (
      SELECT id FROM inspections WHERE customer_id = auth.uid() AND status = 'draft'
    )
  );

-- Quotes: contractor can manage, customer can view
CREATE POLICY "Contractor can manage own quotes"
  ON quotes FOR ALL
  USING (
    contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
  );

CREATE POLICY "Customer can view quotes for own inspections"
  ON quotes FOR SELECT
  USING (
    inspection_id IN (SELECT id FROM inspections WHERE customer_id = auth.uid())
  );

-- Messages: both parties on an inspection can read/write
CREATE POLICY "Users can view messages for their inspections"
  ON messages FOR SELECT
  USING (
    inspection_id IN (
      SELECT id FROM inspections
      WHERE customer_id = auth.uid()
         OR contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Users can send messages to their inspections"
  ON messages FOR INSERT
  WITH CHECK (
    sender_id = auth.uid()
    AND inspection_id IN (
      SELECT id FROM inspections
      WHERE customer_id = auth.uid()
         OR contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
    )
  );

-- Question templates: public read
CREATE POLICY "Anyone can read question templates"
  ON question_templates FOR SELECT USING (true);

-- Answers: follows inspection access
CREATE POLICY "Users can view answers for their inspections"
  ON inspection_answers FOR SELECT
  USING (
    inspection_id IN (
      SELECT id FROM inspections
      WHERE customer_id = auth.uid()
         OR contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
    )
  );

CREATE POLICY "Customer can submit answers"
  ON inspection_answers FOR INSERT
  WITH CHECK (
    inspection_id IN (
      SELECT id FROM inspections WHERE customer_id = auth.uid() AND status = 'draft'
    )
  );

-- Subscriptions: contractor can view own
CREATE POLICY "Contractor can view own subscription"
  ON subscriptions FOR SELECT
  USING (
    contractor_id IN (SELECT id FROM contractor_profiles WHERE user_id = auth.uid())
  );

-- Notifications: user can view own
CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT
  USING (recipient_id = auth.uid());

-- ============================================================
-- HELPER FUNCTION: auto-create profile on signup
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, role, full_name, email)
  VALUES (
    NEW.id,
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'customer'),
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    NEW.email
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- HELPER FUNCTION: auto-update updated_at
-- ============================================================

CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER set_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON contractor_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON subscriptions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON inspections
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER set_updated_at BEFORE UPDATE ON quotes
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

-- ============================================================
-- SEED DATA: Question templates for bathroom renovation
-- ============================================================

INSERT INTO question_templates (job_type, question_text, input_type, options, sort_order) VALUES
  ('bad', 'Er det gulvvarme i badet i dag?', 'yes_no_unknown', '["Ja", "Nei", "Vet ikke"]', 1),
  ('bad', 'Hva slags fliser er det på gulvet?', 'single_choice', '["Keramiske fliser", "Naturstein", "Vinyl", "Annet", "Vet ikke"]', 2),
  ('bad', 'Når ble badet sist totalrenovert?', 'single_choice', '["Aldri", "0–5 år siden", "5–15 år siden", "15+ år siden", "Vet ikke"]', 3),
  ('bad', 'Har badet membran (vanntetting)?', 'yes_no_unknown', '["Ja", "Nei", "Vet ikke"]', 4),
  ('bad', 'Hva slags sluk har du?', 'single_choice', '["Rundt sluk i gulv", "Langsgående renne", "Vet ikke"]', 5),
  ('bad', 'Hva slags rør ser du under vasken?', 'single_choice', '["Kobberrør", "Plastrør", "Blandede", "Vet ikke"]', 6),
  ('bad', 'Er det takhøyde nok til innbygging av dusj?', 'yes_no_unknown', '["Ja", "Nei", "Vet ikke"]', 7),
  ('bad', 'Ønsker du badekar, dusj, eller begge?', 'single_choice', '["Kun dusj", "Kun badekar", "Begge", "Usikker"]', 8),
  ('bad', 'Har du valgt fliser/materialer, eller trenger du hjelp?', 'single_choice', '["Har valgt", "Trenger hjelp", "Har noen ideer"]', 9),
  ('bad', 'Er det noe spesielt håndverkeren bør vite?', 'text', NULL, 10);

-- Kjøkken questions
INSERT INTO question_templates (job_type, question_text, input_type, options, sort_order) VALUES
  ('kjokken', 'Hva slags kjøkken har du i dag?', 'single_choice', '["IKEA", "HTH", "Sigdal", "Annet merke", "Vet ikke"]', 1),
  ('kjokken', 'Skal kjøkkeninnredningen byttes helt?', 'yes_no_unknown', '["Ja", "Nei", "Usikker"]', 2),
  ('kjokken', 'Skal det flyttes på vann- eller avløpspunkter?', 'yes_no_unknown', '["Ja", "Nei", "Vet ikke"]', 3),
  ('kjokken', 'Har du valgt nytt kjøkken / ny innredning?', 'single_choice', '["Ja, bestilt", "Ja, men ikke bestilt", "Nei, trenger hjelp"]', 4),
  ('kjokken', 'Trenger du ny belysning / el-opplegg?', 'yes_no_unknown', '["Ja", "Nei", "Vet ikke"]', 5),
  ('kjokken', 'Når ble kjøkkenet sist renovert?', 'single_choice', '["Aldri", "0–5 år siden", "5–15 år siden", "15+ år siden"]', 6);
