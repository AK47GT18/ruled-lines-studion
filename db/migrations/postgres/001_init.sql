-- ============================================================================
-- Ruled Lines Studio — PostgreSQL Initial Schema (Migration 001)
-- Target: PostgreSQL 14+
-- Run: psql "$DATABASE_URL" -f db/migrations/postgres/001_init.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Users & Authentication (CMS Admins / Studio Team)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  password_hash   TEXT NOT NULL,
  full_name       VARCHAR(160) NOT NULL,
  role            VARCHAR(64) NOT NULL DEFAULT 'editor', -- 'admin' | 'editor'
  job_title       VARCHAR(160) DEFAULT '',
  two_fa_enabled  BOOLEAN NOT NULL DEFAULT TRUE,
  two_fa_secret   TEXT,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash      VARCHAR(128) NOT NULL UNIQUE,
  ip_address      VARCHAR(64),
  user_agent      TEXT,
  expires_at      TIMESTAMPTZ NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS verification_codes (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose         VARCHAR(32) NOT NULL, -- '2fa_login' | 'password_reset' | 'email_verify'
  code_hash       VARCHAR(128) NOT NULL,
  attempts        SMALLINT NOT NULL DEFAULT 0,
  used_at         TIMESTAMPTZ,
  expires_at      TIMESTAMPTZ NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_verification_codes_user_purpose ON verification_codes(user_id, purpose);

-- ----------------------------------------------------------------------------
-- 2. Contact Inquiries
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name            VARCHAR(160) NOT NULL,
  company         VARCHAR(160) DEFAULT '',
  email           VARCHAR(255) NOT NULL,
  phone           VARCHAR(64) DEFAULT '',
  budget          VARCHAR(120) NOT NULL,
  message         TEXT NOT NULL,
  status          VARCHAR(32) NOT NULL DEFAULT 'new', -- 'new' | 'reviewed' | 'replied' | 'archived'
  ip_address      VARCHAR(64),
  email_sent      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_status ON contact_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON contact_inquiries(created_at DESC);

-- ----------------------------------------------------------------------------
-- 3. Portfolio Projects & Gallery
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                 VARCHAR(180) NOT NULL UNIQUE,
  code                 VARCHAR(40) DEFAULT '',
  title                VARCHAR(220) NOT NULL,
  category             VARCHAR(32) NOT NULL CHECK (category IN ('Residential', 'Pavilion', 'Interior')),
  location             VARCHAR(180) NOT NULL,
  year                 VARCHAR(16) NOT NULL,
  area                 VARCHAR(64) NOT NULL,
  budget               VARCHAR(80) DEFAULT '',
  status               VARCHAR(100) NOT NULL DEFAULT 'Published',
  summary              TEXT NOT NULL,
  architectural_story  JSONB NOT NULL DEFAULT '[]'::jsonb,
  materials            TEXT DEFAULT '',
  hero_image           TEXT NOT NULL,
  specs                JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order           INTEGER NOT NULL DEFAULT 0,
  is_featured          BOOLEAN NOT NULL DEFAULT FALSE,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON projects(sort_order ASC);

CREATE TABLE IF NOT EXISTS project_gallery_images (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id      UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  src             TEXT NOT NULL,
  caption         VARCHAR(255) DEFAULT '',
  sort_order      INTEGER NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_project_gallery_project_id ON project_gallery_images(project_id, sort_order ASC);

-- ----------------------------------------------------------------------------
-- 4. Team Members
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS team_members (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name       VARCHAR(160) NOT NULL,
  role            VARCHAR(160) NOT NULL,
  focus           VARCHAR(255) DEFAULT '',
  image           TEXT NOT NULL,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. Services / Disciplines
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS services (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  num             VARCHAR(10) NOT NULL,
  title           VARCHAR(160) NOT NULL,
  tagline         VARCHAR(200) DEFAULT '',
  description     TEXT NOT NULL,
  deliverables    JSONB NOT NULL DEFAULT '[]'::jsonb,
  image           TEXT DEFAULT '',
  sort_order      INTEGER NOT NULL DEFAULT 0,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. CMS Page Sections (Editable Content Blocks)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS cms_sections (
  id              VARCHAR(120) PRIMARY KEY,
  page            VARCHAR(64) NOT NULL,
  section_name    VARCHAR(180) NOT NULL,
  route           VARCHAR(180) NOT NULL,
  preview_text    TEXT DEFAULT '',
  thumbnail       TEXT DEFAULT '',
  status          VARCHAR(32) NOT NULL DEFAULT 'Published', -- 'Published' | 'Draft'
  fields          JSONB NOT NULL DEFAULT '[]'::jsonb,
  updated_by      UUID REFERENCES users(id) ON DELETE SET NULL,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cms_sections_page ON cms_sections(page);

-- ----------------------------------------------------------------------------
-- 7. Studio Settings (Contacts, Social Links, Map Coordinates)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS studio_settings (
  setting_key     VARCHAR(100) PRIMARY KEY,
  setting_value   JSONB NOT NULL,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO studio_settings (setting_key, setting_value)
VALUES
  ('contact', '{
    "email": "ruledlinesstudio@gmail.com",
    "phones": ["+265 991 664 223", "+265 882 011 965"],
    "whatsapp": "+265985555854",
    "address": "Area 47, Sector 4, Lilongwe, Malawi"
  }'::jsonb),
  ('socials', '{
    "facebook": "https://www.facebook.com/ruledlinesstudio",
    "instagram": "https://www.instagram.com/ruledlinesstudio?jplx=M3N6dmNnNHUxMHNn",
    "tiktok": "https://www.tiktok.com/@yunathearchitect?_r=1&_t=ZS-9CUXXVj8teB",
    "whatsapp": "https://wa.me/265985555854"
  }'::jsonb),
  ('map', '{
    "latitude": -13.9626,
    "longitude": 33.7741,
    "zoom": 15,
    "mapLink": "https://maps.google.com/?q=-13.9626,33.7741"
  }'::jsonb)
ON CONFLICT (setting_key) DO NOTHING;

-- Seed initial team members
INSERT INTO team_members (full_name, role, focus, image, sort_order)
VALUES
  ('Tamanda Yuna Msiska', 'Team Lead', '360 Design & Architectural Direction', '/images/Tamanda_Yuna_Msiska_Team_Lead.jpg', 1),
  ('Justina Botha', 'Project Manager', 'Client Delivery & Scheduling', '/images/Justina_Botha_Project_Manager.jpg', 2),
  ('Tayamika Alfazema', 'Site Engineer', 'Site Supervision & Quality Control', '/images/Tayamika_Alfazema_Site_Engineer.jpg', 3),
  ('Mercy Simfukwe', 'Accountant', 'Studio Finance & Procurement', '/images/Mercy_Simfukwe_Accountant.jpg', 4)
ON CONFLICT DO NOTHING;
