-- ============================================================================
-- ITIHAS UNCOVERED – Normalized 16-Table Schema, RLS Policies & Seed Data
-- Target: Supabase PostgreSQL (Project: ibetdqlxywaysddmqniq)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. USERS
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'CONTRIBUTOR' CHECK (role IN ('VISITOR', 'CONTRIBUTOR', 'ADMIN')),
  avatar_url TEXT,
  bio TEXT,
  district TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. REGIONS / DISTRICTS / MUNICIPALITIES
CREATE TABLE IF NOT EXISTS public.regions_districts_municipalities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  province TEXT NOT NULL DEFAULT 'Sudurpashchim Province',
  district TEXT NOT NULL,
  municipality TEXT NOT NULL,
  center_lat DOUBLE PRECISION NOT NULL,
  center_lng DOUBLE PRECISION NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(province, district, municipality)
);

-- 3. HERITAGE CATEGORIES
CREATE TABLE IF NOT EXISTS public.heritage_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  marker_color TEXT NOT NULL DEFAULT '#C85A32',
  icon_name TEXT NOT NULL DEFAULT 'temple',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. HERITAGE LOCATIONS
CREATE TABLE IF NOT EXISTS public.heritage_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  nepali_name TEXT,
  region_id UUID NOT NULL REFERENCES public.regions_districts_municipalities(id) ON DELETE RESTRICT,
  category_id UUID NOT NULL REFERENCES public.heritage_categories(id) ON DELETE RESTRICT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  elevation_m INTEGER,
  short_description TEXT NOT NULL,
  historical_importance_tier TEXT NOT NULL DEFAULT 'NATIONAL' CHECK (historical_importance_tier IN ('NATIONAL', 'PROVINCIAL', 'LOCAL')),
  verification_status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION' CHECK (verification_status IN ('PENDING_VERIFICATION', 'APPROVED', 'REJECTED', 'MODIFICATION_REQUESTED')),
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_lesser_known BOOLEAN NOT NULL DEFAULT true,
  created_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
  approved_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_heritage_locations_region ON public.heritage_locations(region_id);
CREATE INDEX IF NOT EXISTS idx_heritage_locations_category ON public.heritage_locations(category_id);
CREATE INDEX IF NOT EXISTS idx_heritage_locations_status ON public.heritage_locations(verification_status);
CREATE INDEX IF NOT EXISTS idx_heritage_locations_created_by ON public.heritage_locations(created_by);

-- 5. HERITAGE HISTORY
CREATE TABLE IF NOT EXISTS public.heritage_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID UNIQUE NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  historical_background TEXT,
  regional_significance TEXT,
  cultural_significance TEXT,
  estimated_era TEXT,
  ruling_dynasty TEXT,
  key_festivals TEXT,
  source_attributions TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. ARCHITECTURAL DETAILS
CREATE TABLE IF NOT EXISTS public.architectural_details (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID UNIQUE NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  architectural_style TEXT,
  building_typology TEXT,
  structural_system TEXT,
  foundation_system TEXT,
  wall_construction TEXT,
  roof_construction TEXT,
  flooring_system TEXT,
  doors_and_windows TEXT,
  structural_spatial_characteristics TEXT,
  traditional_craftsmanship TEXT,
  ornamentation_detailing TEXT,
  conservation_condition TEXT,
  restoration_requirements TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. CONSTRUCTION MATERIALS
CREATE TABLE IF NOT EXISTS public.construction_materials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  architectural_detail_id UUID NOT NULL REFERENCES public.architectural_details(id) ON DELETE CASCADE,
  material_name TEXT NOT NULL,
  local_name TEXT,
  structural_role TEXT NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_construction_materials_arch_id ON public.construction_materials(architectural_detail_id);

-- 8. CONSTRUCTION TECHNIQUES
CREATE TABLE IF NOT EXISTS public.construction_techniques (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  architectural_detail_id UUID NOT NULL REFERENCES public.architectural_details(id) ON DELETE CASCADE,
  technique_name TEXT NOT NULL,
  description TEXT NOT NULL,
  seismic_resilience_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_construction_techniques_arch_id ON public.construction_techniques(architectural_detail_id);

-- 9. HERITAGE IMAGES
CREATE TABLE IF NOT EXISTS public.heritage_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  image_type TEXT NOT NULL DEFAULT 'PHOTOGRAPH' CHECK (image_type IN ('PHOTOGRAPH', 'MEASURED_DRAWING', 'SKETCH', 'ARCHIVAL')),
  caption TEXT NOT NULL,
  attribution TEXT NOT NULL,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_heritage_images_heritage_id ON public.heritage_images(heritage_id);

-- 10. HERITAGE 3D MODELS
CREATE TABLE IF NOT EXISTS public.heritage_3d_models (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT,
  model_url TEXT NOT NULL,
  model_format TEXT NOT NULL DEFAULT 'GLB',
  architectural_summary TEXT NOT NULL,
  material_breakdown TEXT NOT NULL,
  historical_context TEXT NOT NULL,
  poly_count INTEGER DEFAULT 14200,
  hotspots_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_verified BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_heritage_3d_models_heritage_id ON public.heritage_3d_models(heritage_id);

-- 11. CONTRIBUTIONS
CREATE TABLE IF NOT EXISTS public.contributions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contributor_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  contributor_name TEXT NOT NULL,
  contributor_email TEXT,
  target_heritage_id UUID REFERENCES public.heritage_locations(id) ON DELETE SET NULL,
  submission_type TEXT NOT NULL DEFAULT 'NEW_LOCATION' CHECK (submission_type IN ('NEW_LOCATION', 'ARCHITECTURAL_ADDITION', 'PHOTO_DOCUMENTATION')),
  place_name TEXT NOT NULL,
  province TEXT NOT NULL DEFAULT 'Sudurpashchim Province',
  district TEXT NOT NULL,
  municipality TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  category_slug TEXT NOT NULL,
  historical_description TEXT NOT NULL,
  cultural_importance TEXT NOT NULL,
  architectural_importance TEXT,
  construction_materials_techniques TEXT,
  image_urls JSONB NOT NULL DEFAULT '[]'::jsonb,
  references_evidence TEXT,
  status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION' CHECK (status IN ('PENDING_VERIFICATION', 'APPROVED', 'REJECTED', 'MODIFICATION_REQUESTED')),
  admin_feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contributions_status ON public.contributions(status);
CREATE INDEX IF NOT EXISTS idx_contributions_contributor ON public.contributions(contributor_id);
CREATE INDEX IF NOT EXISTS idx_contributions_target ON public.contributions(target_heritage_id);

-- 12. VERIFICATION RECORDS
CREATE TABLE IF NOT EXISTS public.verification_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contribution_id UUID NOT NULL REFERENCES public.contributions(id) ON DELETE CASCADE,
  admin_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  admin_name TEXT NOT NULL,
  action TEXT NOT NULL CHECK (action IN ('APPROVED', 'REJECTED', 'MODIFICATION_REQUESTED')),
  review_notes TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_verification_records_contrib ON public.verification_records(contribution_id);
CREATE INDEX IF NOT EXISTS idx_verification_records_admin ON public.verification_records(admin_id);

-- 13. REVIEWS
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  reviewer_name TEXT NOT NULL,
  comment TEXT NOT NULL,
  visit_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reviews_heritage_id ON public.reviews(heritage_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON public.reviews(user_id);

-- 14. RATINGS
CREATE TABLE IF NOT EXISTS public.ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ratings_heritage_id ON public.ratings(heritage_id);
CREATE INDEX IF NOT EXISTS idx_ratings_user_id ON public.ratings(user_id);

-- 15. FAVORITES
CREATE TABLE IF NOT EXISTS public.favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  heritage_id UUID NOT NULL REFERENCES public.heritage_locations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(heritage_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_favorites_heritage_id ON public.favorites(heritage_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON public.favorites(user_id);

-- 16. AI CONVERSATION HISTORY
CREATE TABLE IF NOT EXISTS public.ai_conversation_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  user_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  user_query TEXT NOT NULL,
  ai_response TEXT NOT NULL,
  referenced_heritage_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_ai_history_session ON public.ai_conversation_history(session_id);
CREATE INDEX IF NOT EXISTS idx_ai_history_user_id ON public.ai_conversation_history(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) & DATA API GRANTS
-- ============================================================================
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.regions_districts_municipalities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.architectural_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.construction_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.construction_techniques ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.heritage_3d_models ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contributions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversation_history ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA public TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_users" ON public.users;
CREATE POLICY "public_read_users" ON public.users FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_regions" ON public.regions_districts_municipalities;
CREATE POLICY "public_read_regions" ON public.regions_districts_municipalities FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_categories" ON public.heritage_categories;
CREATE POLICY "public_read_categories" ON public.heritage_categories FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_heritage_locations" ON public.heritage_locations;
CREATE POLICY "public_read_heritage_locations" ON public.heritage_locations FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_write_heritage_locations" ON public.heritage_locations;
CREATE POLICY "public_write_heritage_locations" ON public.heritage_locations FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_heritage_locations" ON public.heritage_locations;
CREATE POLICY "public_update_heritage_locations" ON public.heritage_locations FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_history" ON public.heritage_history;
CREATE POLICY "public_read_history" ON public.heritage_history FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_write_history" ON public.heritage_history;
CREATE POLICY "public_write_history" ON public.heritage_history FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_arch" ON public.architectural_details;
CREATE POLICY "public_read_arch" ON public.architectural_details FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_write_arch" ON public.architectural_details;
CREATE POLICY "public_write_arch" ON public.architectural_details FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_materials" ON public.construction_materials;
CREATE POLICY "public_read_materials" ON public.construction_materials FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_techniques" ON public.construction_techniques;
CREATE POLICY "public_read_techniques" ON public.construction_techniques FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_images" ON public.heritage_images;
CREATE POLICY "public_read_images" ON public.heritage_images FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_write_images" ON public.heritage_images;
CREATE POLICY "public_write_images" ON public.heritage_images FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_models" ON public.heritage_3d_models;
CREATE POLICY "public_read_models" ON public.heritage_3d_models FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_read_contributions" ON public.contributions;
CREATE POLICY "public_read_contributions" ON public.contributions FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_contributions" ON public.contributions;
CREATE POLICY "public_insert_contributions" ON public.contributions FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_update_contributions" ON public.contributions;
CREATE POLICY "public_update_contributions" ON public.contributions FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_verifications" ON public.verification_records;
CREATE POLICY "public_read_verifications" ON public.verification_records FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_verifications" ON public.verification_records;
CREATE POLICY "public_insert_verifications" ON public.verification_records FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_reviews" ON public.reviews;
CREATE POLICY "public_read_reviews" ON public.reviews FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_reviews" ON public.reviews;
CREATE POLICY "public_insert_reviews" ON public.reviews FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_ratings" ON public.ratings;
CREATE POLICY "public_read_ratings" ON public.ratings FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_ratings" ON public.ratings;
CREATE POLICY "public_insert_ratings" ON public.ratings FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_favorites" ON public.favorites;
CREATE POLICY "public_read_favorites" ON public.favorites FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_favorites" ON public.favorites;
CREATE POLICY "public_insert_favorites" ON public.favorites FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "public_read_ai_history" ON public.ai_conversation_history;
CREATE POLICY "public_read_ai_history" ON public.ai_conversation_history FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "public_insert_ai_history" ON public.ai_conversation_history;
CREATE POLICY "public_insert_ai_history" ON public.ai_conversation_history FOR INSERT TO anon, authenticated WITH CHECK (true);
