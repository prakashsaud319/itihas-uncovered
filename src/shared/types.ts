// ============================================================================
// ITIHAS UNCOVERED – Shared TypeScript Data Models & API Contracts
// ============================================================================

export type UserRole = 'VISITOR' | 'CONTRIBUTOR' | 'ADMIN';
export type VerificationStatus = 'PENDING_VERIFICATION' | 'APPROVED' | 'REJECTED' | 'MODIFICATION_REQUESTED';
export type ImportanceTier = 'NATIONAL' | 'PROVINCIAL' | 'LOCAL';
export type ImageType = 'PHOTOGRAPH' | 'MEASURED_DRAWING' | 'SKETCH' | 'ARCHIVAL';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  district?: string;
  bio?: string;
  avatar_url?: string;
  created_at: string;
}

export interface RegionDistrictMunicipality {
  id: string;
  province: string;
  district: string;
  municipality: string;
  center_lat: number;
  center_lng: number;
  description: string;
  documented_count?: number;
}

export interface HeritageCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  marker_color: string;
  icon_name: string;
  location_count?: number;
}

export interface HeritageHistory {
  id: string;
  heritage_id: string;
  historical_background: string | null;
  regional_significance: string | null;
  cultural_significance: string | null;
  estimated_era: string | null;
  ruling_dynasty: string | null;
  key_festivals: string | null;
  source_attributions: string | null;
}

export interface ConstructionMaterial {
  id: string;
  architectural_detail_id: string;
  material_name: string;
  local_name: string | null;
  structural_role: string;
  notes: string | null;
}

export interface ConstructionTechnique {
  id: string;
  architectural_detail_id: string;
  technique_name: string;
  description: string;
  seismic_resilience_note: string | null;
}

export interface ArchitecturalDetail {
  id: string;
  heritage_id: string;
  architectural_style: string | null;
  building_typology: string | null;
  structural_system: string | null;
  foundation_system: string | null;
  wall_construction: string | null;
  roof_construction: string | null;
  flooring_system: string | null;
  doors_and_windows: string | null;
  structural_spatial_characteristics: string | null;
  traditional_craftsmanship: string | null;
  ornamentation_detailing: string | null;
  conservation_condition: string | null;
  restoration_requirements: string | null;
  materials?: ConstructionMaterial[];
  techniques?: ConstructionTechnique[];
}

export interface HeritageImage {
  id: string;
  heritage_id: string;
  image_url: string;
  image_type: ImageType;
  caption: string;
  attribution: string;
  is_primary: boolean;
}

export interface Hotspot3D {
  id: string;
  label: string;
  position: [number, number, number];
  detail: string;
}

export interface Heritage3DModel {
  id: string;
  heritage_id: string;
  heritage_slug?: string;
  heritage_name?: string;
  district?: string;
  title: string;
  subtitle: string;
  model_url: string;
  model_format: 'GLB' | 'GLTF';
  architectural_summary: string;
  material_breakdown: string;
  historical_context: string;
  poly_count: number;
  hotspots: Hotspot3D[];
  is_verified: boolean;
}

export interface ReviewItem {
  id: string;
  heritage_id: string;
  user_id?: string;
  reviewer_name: string;
  comment: string;
  score: number;
  visit_date: string;
  created_at: string;
}

export interface HeritageLocationSummary {
  id: string;
  slug: string;
  name: string;
  nepali_name: string;
  province: string;
  district: string;
  municipality: string;
  category_slug: string;
  category_name: string;
  marker_color: string;
  latitude: number;
  longitude: number;
  elevation_m: number;
  short_description: string;
  historical_importance_tier: ImportanceTier;
  verification_status: VerificationStatus;
  is_featured: boolean;
  is_lesser_known: boolean;
  primary_image_url: string;
  has_3d_model: boolean;
  average_rating: number | null;
  rating_count: number;
  favorite_count: number;
  estimated_era: string | null;
  architectural_style: string | null;
  approved_at: string;
}

export interface HeritageLocationFull extends HeritageLocationSummary {
  history: HeritageHistory;
  architecture: ArchitecturalDetail;
  images: HeritageImage[];
  models_3d: Heritage3DModel[];
  reviews: ReviewItem[];
  related_locations: HeritageLocationSummary[];
}

export interface ContributionRecord {
  id: string;
  contributor_id?: string;
  contributor_name: string;
  contributor_email?: string;
  target_heritage_id?: string | null;
  submission_type: 'NEW_LOCATION' | 'ARCHITECTURAL_ADDITION' | 'PHOTO_DOCUMENTATION';
  place_name: string;
  province: string;
  district: string;
  municipality: string;
  latitude: number;
  longitude: number;
  category_slug: string;
  historical_description: string;
  cultural_importance: string;
  architectural_importance: string | null;
  construction_materials_techniques: string | null;
  image_urls: string[];
  references_evidence: string | null;
  status: VerificationStatus;
  admin_feedback?: string | null;
  created_at: string;
  updated_at: string;
}

export interface VerificationAuditRecord {
  id: string;
  contribution_id: string;
  place_name: string;
  admin_name: string;
  action: 'APPROVED' | 'REJECTED' | 'MODIFICATION_REQUESTED';
  review_notes: string;
  created_at: string;
}

export interface PlatformStats {
  documented_locations: number;
  regions_covered: number;
  districts_covered: number;
  community_contributors: number;
  available_3d_models: number;
  pending_submissions: number;
  verified_reviews: number;
  data_source: string;
}
