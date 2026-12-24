-- ============================================================================
-- Ruled Lines Studio — MySQL 8+ Initial Schema (Migration 001)
-- Target: MySQL 8.0+ / MariaDB 10.6+
-- Run: mysql -u USER -p DATABASE_NAME < db/migrations/mysql/001_init.sql
-- ============================================================================

CREATE TABLE IF NOT EXISTS users (
  id              CHAR(36) PRIMARY KEY,
  email           VARCHAR(255) NOT NULL UNIQUE,
  password_hash   TEXT NOT NULL,
  full_name       VARCHAR(160) NOT NULL,
  role            VARCHAR(64) NOT NULL DEFAULT 'editor',
  job_title       VARCHAR(160) DEFAULT '',
  two_fa_enabled  TINYINT(1) NOT NULL DEFAULT 1,
  two_fa_secret   TEXT NULL,
  is_active       TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at   DATETIME NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
  id              CHAR(36) PRIMARY KEY,
  user_id         CHAR(36) NOT NULL,
  token_hash      VARCHAR(128) NOT NULL UNIQUE,
  ip_address      VARCHAR(64) NULL,
  user_agent      TEXT NULL,
  expires_at      DATETIME NOT NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sessions_user_id (user_id),
  INDEX idx_sessions_expires_at (expires_at),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS verification_codes (
  id              CHAR(36) PRIMARY KEY,
  user_id         CHAR(36) NOT NULL,
  purpose         VARCHAR(32) NOT NULL,
  code_hash       VARCHAR(128) NOT NULL,
  attempts        TINYINT NOT NULL DEFAULT 0,
  used_at         DATETIME NULL,
  expires_at      DATETIME NOT NULL,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_verification_codes_user_purpose (user_id, purpose),
  CONSTRAINT fk_verification_codes_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id              CHAR(36) PRIMARY KEY,
  name            VARCHAR(160) NOT NULL,
  company         VARCHAR(160) DEFAULT '',
  email           VARCHAR(255) NOT NULL,
  phone           VARCHAR(64) DEFAULT '',
  budget          VARCHAR(120) NOT NULL,
  message         TEXT NOT NULL,
  status          VARCHAR(32) NOT NULL DEFAULT 'new',
  ip_address      VARCHAR(64) NULL,
  email_sent      TINYINT(1) NOT NULL DEFAULT 0,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_contact_inquiries_status (status),
  INDEX idx_contact_inquiries_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS projects (
  id                   CHAR(36) PRIMARY KEY,
  slug                 VARCHAR(180) NOT NULL UNIQUE,
  code                 VARCHAR(40) DEFAULT '',
  title                VARCHAR(220) NOT NULL,
  category             ENUM('Residential', 'Pavilion', 'Interior') NOT NULL,
  location             VARCHAR(180) NOT NULL,
  year                 VARCHAR(16) NOT NULL,
  area                 VARCHAR(64) NOT NULL,
  budget               VARCHAR(80) DEFAULT '',
  status               VARCHAR(100) NOT NULL DEFAULT 'Published',
  summary              TEXT NOT NULL,
  architectural_story  JSON NOT NULL,
  materials            TEXT NULL,
  hero_image           TEXT NOT NULL,
  specs                JSON NOT NULL,
  sort_order           INT NOT NULL DEFAULT 0,
  is_featured          TINYINT(1) NOT NULL DEFAULT 0,
  created_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_projects_category (category),
  INDEX idx_projects_sort_order (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS project_gallery_images (
  id              CHAR(36) PRIMARY KEY,
  project_id      CHAR(36) NOT NULL,
  src             TEXT NOT NULL,
  caption         VARCHAR(255) DEFAULT '',
  sort_order      INT NOT NULL DEFAULT 0,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_project_gallery_project_id (project_id, sort_order),
  CONSTRAINT fk_gallery_project FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS team_members (
  id              CHAR(36) PRIMARY KEY,
  full_name       VARCHAR(160) NOT NULL,
  role            VARCHAR(160) NOT NULL,
  focus           VARCHAR(255) DEFAULT '',
  image           TEXT NOT NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  is_active       TINYINT(1) NOT NULL DEFAULT 1,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS services (
  id              CHAR(36) PRIMARY KEY,
  num             VARCHAR(10) NOT NULL,
  title           VARCHAR(160) NOT NULL,
  tagline         VARCHAR(200) DEFAULT '',
  description     TEXT NOT NULL,
  deliverables    JSON NOT NULL,
  image           TEXT NULL,
  sort_order      INT NOT NULL DEFAULT 0,
  is_active       TINYINT(1) NOT NULL DEFAULT 1,
  created_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS cms_sections (
  id              VARCHAR(120) PRIMARY KEY,
  page            VARCHAR(64) NOT NULL,
  section_name    VARCHAR(180) NOT NULL,
  route           VARCHAR(180) NOT NULL,
  preview_text    TEXT NULL,
  thumbnail       TEXT NULL,
  status          VARCHAR(32) NOT NULL DEFAULT 'Published',
  fields          JSON NOT NULL,
  updated_by      CHAR(36) NULL,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_cms_sections_page (page),
  CONSTRAINT fk_cms_sections_user FOREIGN KEY (updated_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS studio_settings (
  setting_key     VARCHAR(100) PRIMARY KEY,
  setting_value   JSON NOT NULL,
  updated_at      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO studio_settings (setting_key, setting_value)
VALUES
  ('contact', JSON_OBJECT(
    'email', 'ruledlinesstudio@gmail.com',
    'phones', JSON_ARRAY('+265 991 664 223', '+265 882 011 965'),
    'whatsapp', '+265985555854',
    'address', 'Area 47, Sector 4, Lilongwe, Malawi'
  )),
  ('socials', JSON_OBJECT(
    'facebook', 'https://www.facebook.com/ruledlinesstudio',
    'instagram', 'https://www.instagram.com/ruledlinesstudio?jplx=M3N6dmNnNHUxMHNn',
    'tiktok', 'https://www.tiktok.com/@yunathearchitect?_r=1&_t=ZS-9CUXXVj8teB',
    'whatsapp', 'https://wa.me/265985555854'
  )),
  ('map', JSON_OBJECT(
    'latitude', -13.9626,
    'longitude', 33.7741,
    'zoom', 15,
    'mapLink', 'https://maps.google.com/?q=-13.9626,33.7741'
  ));
