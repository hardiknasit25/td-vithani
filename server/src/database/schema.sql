-- TD Vithani Corporate, Brand Portfolio & Seller Platform
-- Normalized MySQL 8.0+ Schema

CREATE DATABASE IF NOT EXISTS td_vithani_corp CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE td_vithani_corp;

CREATE TABLE IF NOT EXISTS company_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL,
  subtitle VARCHAR(300) NULL,
  content_json JSON NOT NULL,
  is_published TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS brands (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(180) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  story TEXT NOT NULL,
  philosophy TEXT NOT NULL,
  logo_url VARCHAR(500) NULL,
  hero_image_url VARCHAR(500) NULL,
  official_website_url VARCHAR(500) NULL,
  status ENUM('active', 'upcoming', 'archived') DEFAULT 'active',
  is_featured TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL
);

CREATE TABLE IF NOT EXISTS product_categories (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  description TEXT NULL,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS brand_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand_id VARCHAR(64) NOT NULL,
  category_id VARCHAR(64) NOT NULL,
  UNIQUE KEY uq_brand_cat (brand_id, category_id),
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES product_categories(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(64) PRIMARY KEY,
  brand_id VARCHAR(64) NOT NULL,
  category_id VARCHAR(64) NOT NULL,
  slug VARCHAR(140) NOT NULL UNIQUE,
  name VARCHAR(200) NOT NULL,
  short_description VARCHAR(350) NOT NULL,
  full_description TEXT NOT NULL,
  features_json JSON NOT NULL,
  ingredients_or_specs TEXT NULL,
  usage_info TEXT NULL,
  packaging_and_size VARCHAR(200) NULL,
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('published', 'draft', 'archived') DEFAULT 'published',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES product_categories(id) ON DELETE RESTRICT
);

CREATE TABLE IF NOT EXISTS product_images (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255) NULL,
  sort_order INT DEFAULT 0,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS marketplaces (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(160) NOT NULL,
  ownership_type ENUM('official_store', 'external_marketplace', 'retail_partner') NOT NULL,
  tagline VARCHAR(255) NULL,
  description TEXT NULL,
  base_url VARCHAR(500) NULL,
  logo_url VARCHAR(500) NULL,
  accent_color VARCHAR(32) NULL,
  is_active TINYINT(1) DEFAULT 1,
  sort_order INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS product_listings (
  id VARCHAR(64) PRIMARY KEY,
  product_id VARCHAR(64) NULL,
  brand_id VARCHAR(64) NULL,
  marketplace_id VARCHAR(64) NOT NULL,
  listing_url VARCHAR(500) NOT NULL,
  cta_label VARCHAR(120) DEFAULT 'View Listing',
  is_active TINYINT(1) DEFAULT 1,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  FOREIGN KEY (brand_id) REFERENCES brands(id) ON DELETE CASCADE,
  FOREIGN KEY (marketplace_id) REFERENCES marketplaces(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS seller_applications (
  id VARCHAR(64) PRIMARY KEY,
  application_ref VARCHAR(40) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(180) NOT NULL,
  mobile_number VARCHAR(40) NOT NULL,
  whatsapp_number VARCHAR(40) NULL,
  city VARCHAR(120) NOT NULL,
  state VARCHAR(120) NOT NULL,
  country VARCHAR(120) NOT NULL,
  seller_type VARCHAR(80) NOT NULL,
  business_name VARCHAR(180) NULL,
  gst_number VARCHAR(64) NULL,
  business_address TEXT NULL,
  existing_website VARCHAR(300) NULL,
  social_profile VARCHAR(300) NULL,
  currently_sells TINYINT(1) DEFAULT 0,
  estimated_monthly_capacity VARCHAR(120) NULL,
  preferred_channels_text VARCHAR(255) NULL,
  interested_brands_json JSON NOT NULL,
  interested_products_text TEXT NULL,
  partnership_type VARCHAR(120) NULL,
  additional_message TEXT NULL,
  accepted_seller_terms TINYINT(1) NOT NULL DEFAULT 1,
  accepted_privacy_policy TINYINT(1) NOT NULL DEFAULT 1,
  consent_to_contact TINYINT(1) NOT NULL DEFAULT 1,
  status ENUM('pending', 'under_review', 'approved', 'rejected', 'more_info_required') DEFAULT 'pending',
  admin_notes TEXT NULL,
  reviewed_by VARCHAR(64) NULL,
  reviewed_at TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_seller_email (email),
  INDEX idx_seller_mobile (mobile_number),
  INDEX idx_seller_status (status)
);

CREATE TABLE IF NOT EXISTS seller_application_channels (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seller_application_id VARCHAR(64) NOT NULL,
  channel_name VARCHAR(100) NOT NULL,
  FOREIGN KEY (seller_application_id) REFERENCES seller_applications(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS seller_application_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  seller_application_id VARCHAR(64) NOT NULL,
  category_name VARCHAR(120) NOT NULL,
  FOREIGN KEY (seller_application_id) REFERENCES seller_applications(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS business_enquiries (
  id VARCHAR(64) PRIMARY KEY,
  reference_id VARCHAR(40) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  company_name VARCHAR(180) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NULL,
  partner_type VARCHAR(120) NOT NULL,
  city_region VARCHAR(160) NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'in_progress', 'closed') DEFAULT 'new',
  admin_notes TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS investor_enquiries (
  id VARCHAR(64) PRIMARY KEY,
  reference_id VARCHAR(40) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  firm_name VARCHAR(180) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NULL,
  enquiry_focus VARCHAR(140) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'in_progress', 'closed') DEFAULT 'new',
  admin_notes TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id VARCHAR(64) PRIMARY KEY,
  reference_id VARCHAR(40) NOT NULL UNIQUE,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NULL,
  category VARCHAR(100) NOT NULL,
  organization VARCHAR(180) NULL,
  message TEXT NOT NULL,
  status ENUM('new', 'in_progress', 'closed') DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog_categories (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id VARCHAR(64) PRIMARY KEY,
  category_id VARCHAR(64) NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  title VARCHAR(240) NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image_url VARCHAR(500) NULL,
  is_published TINYINT(1) DEFAULT 1,
  published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES blog_categories(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS media_library (
  id VARCHAR(64) PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  url VARCHAR(500) NOT NULL,
  mime_type VARCHAR(80) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(180) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('super_admin', 'reviewer') DEFAULT 'super_admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS seo_metadata (
  id INT AUTO_INCREMENT PRIMARY KEY,
  route_path VARCHAR(180) NOT NULL UNIQUE,
  meta_title VARCHAR(200) NOT NULL,
  meta_description VARCHAR(320) NOT NULL,
  og_image_url VARCHAR(500) NULL
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id VARCHAR(64) PRIMARY KEY,
  admin_user_id VARCHAR(64) NULL,
  action VARCHAR(120) NOT NULL,
  target_type VARCHAR(80) NOT NULL,
  target_id VARCHAR(64) NOT NULL,
  details_json JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
