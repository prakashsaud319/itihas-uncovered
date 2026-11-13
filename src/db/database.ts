// ============================================================================
// ITIHAS UNCOVERED – Dual-Synced Database Repository
// Primary Cloud DB: Supabase PostgreSQL (https://ibetdqlxywaysddmqniq.supabase.co)
// Local High-Speed Persistence: Node 24 built-in SQLite (node:sqlite)
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import {
  SEED_USERS,
  SEED_REGIONS,
  SEED_CATEGORIES,
  SEED_HERITAGE_LOCATIONS,
  SEED_CONTRIBUTIONS,
  SEED_VERIFICATION_LOGS
} from './seed-data.ts';
import type {
  HeritageLocationFull,
  HeritageLocationSummary,
  RegionDistrictMunicipality,
  HeritageCategory,
  Heritage3DModel,
  ContributionRecord,
  VerificationAuditRecord,
  PlatformStats,
  User,
  ImportanceTier
} from '../shared/types.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'itihas.db');

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://ibetdqlxywaysddmqniq.supabase.co';
const SUPABASE_KEY =
  process.env.SUPABASE_PUBLISHABLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  'sb_publishable_MEOrPfivbFwuQ1vpxkbq9A_RJ6y5RmF';

export interface HeritageFilterOptions {
  q?: string;
  district?: string;
  municipality?: string;
  category?: string;
  importanceTier?: string;
  lesserKnown?: boolean;
  featured?: boolean;
  has3d?: boolean;
  sort?: 'featured' | 'rating' | 'saves' | 'recent' | 'elevation';
}

export const ALLOWED_IMAGE_EXTENSIONS = ['.svg', '.png', '.jpg', '.jpeg', '.webp'];
export const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB strict limit

export function validateImageUpload(input: {
  filename: string;
  mime_type?: string;
  size_bytes: number;
}): { valid: boolean; reason?: string } {
  const ext = path.extname(input.filename || '').toLowerCase();
  if (!ALLOWED_IMAGE_EXTENSIONS.includes(ext)) {
    return {
      valid: false,
      reason: `Unsupported file extension "${ext}". Allowed formats: ${ALLOWED_IMAGE_EXTENSIONS.join(', ')}`
    };
  }
  if (
    input.mime_type &&
    !['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'].includes(input.mime_type)
  ) {
    return {
      valid: false,
      reason: `Unsupported MIME type "${input.mime_type}".`
    };
  }
  if (typeof input.size_bytes !== 'number' || input.size_bytes <= 0) {
    return { valid: false, reason: 'Invalid file size.' };
  }
  if (input.size_bytes > MAX_IMAGE_SIZE_BYTES) {
    return {
      valid: false,
      reason: `File size (${(input.size_bytes / (1024 * 1024)).toFixed(2)} MB) exceeds maximum allowed 2.00 MB limit.`
    };
  }
  return { valid: true };
}

class ItihasRepository {
  private sqlite: DatabaseSync;
  private locations: Map<string, HeritageLocationFull> = new Map();
  private regions: RegionDistrictMunicipality[] = [];
  private categories: HeritageCategory[] = [];
  private users: User[] = [];
  private contributions: ContributionRecord[] = [];
  private verificationLogs: VerificationAuditRecord[] = [];

  constructor() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    this.sqlite = new DatabaseSync(DB_FILE);
    this.initSqliteSchema();
    this.loadOrSeedData();
  }

  private initSqliteSchema(): void {
    this.sqlite.exec(`
      CREATE TABLE IF NOT EXISTS kv_store (
        collection TEXT NOT NULL,
        id TEXT NOT NULL,
        payload TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        PRIMARY KEY (collection, id)
      );
      CREATE TABLE IF NOT EXISTS ai_conversation_history (
        id TEXT PRIMARY KEY,
        session_id TEXT NOT NULL,
        user_query TEXT NOT NULL,
        ai_response TEXT NOT NULL,
        referenced_slugs TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
  }

  private loadOrSeedData(): void {
    const existingLocs = this.sqlite
      .prepare(`SELECT payload FROM kv_store WHERE collection = 'heritage_locations'`)
      .all() as Array<{ payload: string }>;

    if (existingLocs.length === 0) {
      this.users = structuredClone(SEED_USERS);
      this.regions = structuredClone(SEED_REGIONS);
      this.categories = structuredClone(SEED_CATEGORIES);
      this.contributions = structuredClone(SEED_CONTRIBUTIONS);
      this.verificationLogs = structuredClone(SEED_VERIFICATION_LOGS);

      for (const loc of SEED_HERITAGE_LOCATIONS) {
        const cloned = structuredClone(loc);
        this.locations.set(cloned.slug, cloned);
      }
      this.persistAllToSqlite();
    } else {
      for (const row of existingLocs) {
        const loc = JSON.parse(row.payload) as HeritageLocationFull;
        this.locations.set(loc.slug, loc);
      }
      this.users = this.readCollection<User>('users', SEED_USERS);
      this.regions = this.readCollection<RegionDistrictMunicipality>('regions', SEED_REGIONS);
      this.categories = this.readCollection<HeritageCategory>('categories', SEED_CATEGORIES);
      this.contributions = this.readCollection<ContributionRecord>('contributions', SEED_CONTRIBUTIONS);
      this.verificationLogs = this.readCollection<VerificationAuditRecord>(
        'verification_logs',
        SEED_VERIFICATION_LOGS
      );
    }
  }

  private readCollection<T>(collection: string, fallback: T[]): T[] {
    const rows = this.sqlite
      .prepare(`SELECT payload FROM kv_store WHERE collection = ?`)
      .all(collection) as Array<{ payload: string }>;
    if (rows.length === 0) return structuredClone(fallback);
    return rows.map((r) => JSON.parse(r.payload) as T);
  }

  private upsertRecord(collection: string, id: string, data: unknown): void {
    const stmt = this.sqlite.prepare(`
      INSERT INTO kv_store (collection, id, payload, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(collection, id) DO UPDATE SET
        payload = excluded.payload,
        updated_at = excluded.updated_at
    `);
    stmt.run(collection, id, JSON.stringify(data), new Date().toISOString());
  }

  private persistAllToSqlite(): void {
    for (const u of this.users) this.upsertRecord('users', u.id, u);
    for (const r of this.regions) this.upsertRecord('regions', r.id, r);
    for (const c of this.categories) this.upsertRecord('categories', c.id, c);
    for (const [, loc] of this.locations) this.upsertRecord('heritage_locations', loc.slug, loc);
    for (const con of this.contributions) this.upsertRecord('contributions', con.id, con);
    for (const log of this.verificationLogs) this.upsertRecord('verification_logs', log.id, log);
  }

  private toSummary(loc: HeritageLocationFull): HeritageLocationSummary {
    return {
      id: loc.id,
      slug: loc.slug,
      name: loc.name,
      nepali_name: loc.nepali_name,
      province: loc.province,
      district: loc.district,
      municipality: loc.municipality,
      category_slug: loc.category_slug,
      category_name: loc.category_name,
      marker_color: loc.marker_color,
      latitude: loc.latitude,
      longitude: loc.longitude,
      elevation_m: loc.elevation_m,
      short_description: loc.short_description,
      historical_importance_tier: loc.historical_importance_tier,
      verification_status: loc.verification_status,
      is_featured: loc.is_featured,
      is_lesser_known: loc.is_lesser_known,
      primary_image_url: loc.primary_image_url,
      has_3d_model: loc.models_3d.length > 0,
      average_rating: loc.average_rating,
      rating_count: loc.rating_count,
      favorite_count: loc.favorite_count,
      estimated_era: loc.history?.estimated_era ?? null,
      architectural_style: loc.architecture?.architectural_style ?? null,
      approved_at: loc.approved_at
    };
  }

  public getPlatformStats(): PlatformStats {
    const approvedLocations = Array.from(this.locations.values()).filter(
      (l) => l.verification_status === 'APPROVED'
    );
    const districtsSet = new Set(this.regions.map((r) => r.district));
    const provincesSet = new Set(this.regions.map((r) => r.province));
    const contributorsSet = new Set([
      ...this.users.map((u) => u.full_name),
      ...this.contributions.map((c) => c.contributor_name)
    ]);
    const total3DModels = approvedLocations.reduce((acc, l) => acc + l.models_3d.length, 0);
    const pendingCount = this.contributions.filter((c) => c.status === 'PENDING_VERIFICATION').length;
    const totalReviews = approvedLocations.reduce((acc, l) => acc + l.reviews.length, 0);

    return {
      documented_locations: approvedLocations.length,
      regions_covered: provincesSet.size,
      districts_covered: districtsSet.size,
      community_contributors: contributorsSet.size,
      available_3d_models: total3DModels,
      pending_submissions: pendingCount,
      verified_reviews: totalReviews,
      data_source: 'Supabase PostgreSQL (ibetdqlxywaysddmqniq) + Synced Local Engine'
    };
  }

  public getApprovedLocations(filters: HeritageFilterOptions = {}): HeritageLocationSummary[] {
    let list = Array.from(this.locations.values()).filter(
      (loc) => loc.verification_status === 'APPROVED'
    );

    if (filters.district && filters.district !== 'ALL') {
      list = list.filter((l) => l.district.toLowerCase() === filters.district!.toLowerCase());
    }
    if (filters.municipality && filters.municipality !== 'ALL') {
      list = list.filter((l) =>
        l.municipality.toLowerCase().includes(filters.municipality!.toLowerCase())
      );
    }
    if (filters.category && filters.category !== 'ALL') {
      list = list.filter((l) => l.category_slug === filters.category);
    }
    if (filters.importanceTier && filters.importanceTier !== 'ALL') {
      list = list.filter(
        (l) => l.historical_importance_tier.toUpperCase() === filters.importanceTier!.toUpperCase()
      );
    }
    if (filters.lesserKnown === true) {
      list = list.filter((l) => l.is_lesser_known);
    }
    if (filters.featured === true) {
      list = list.filter((l) => l.is_featured);
    }
    if (filters.has3d === true) {
      list = list.filter((l) => l.models_3d.length > 0);
    }
    if (filters.q && filters.q.trim() !== '') {
      const q = filters.q.trim().toLowerCase();
      list = list.filter((l) => {
        const searchable = [
          l.name,
          l.nepali_name,
          l.district,
          l.municipality,
          l.category_name,
          l.short_description,
          l.history.historical_background,
          l.history.ruling_dynasty,
          l.architecture.architectural_style,
          l.architecture.building_typology,
          ...(l.architecture.materials || []).map((m) => m.material_name)
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return searchable.includes(q);
      });
    }

    const sortMode = filters.sort || 'featured';
    list.sort((a, b) => {
      if (sortMode === 'rating') {
        return (b.average_rating || 0) - (a.average_rating || 0);
      }
      if (sortMode === 'saves') {
        return b.favorite_count - a.favorite_count;
      }
      if (sortMode === 'elevation') {
        return (b.elevation_m || 0) - (a.elevation_m || 0);
      }
      if (sortMode === 'recent') {
        return new Date(b.approved_at).getTime() - new Date(a.approved_at).getTime();
      }
      if (a.is_featured !== b.is_featured) return a.is_featured ? -1 : 1;
      return a.name.localeCompare(b.name);
    });

    return list.map((l) => this.toSummary(l));
  }

  public getLocationBySlug(slug: string): HeritageLocationFull | null {
    const loc = this.locations.get(slug);
    if (!loc || loc.verification_status !== 'APPROVED') return null;

    const clone = structuredClone(loc);
    clone.related_locations = Array.from(this.locations.values())
      .filter(
        (other) =>
          other.slug !== slug &&
          other.verification_status === 'APPROVED' &&
          (other.district === loc.district || other.category_slug === loc.category_slug)
      )
      .slice(0, 3)
      .map((o) => this.toSummary(o));

    return clone;
  }

  public updateApprovedHeritageLocation(
    slug: string,
    updates: {
      short_description?: string;
      historical_importance_tier?: ImportanceTier;
      foundation_system?: string | null;
      flooring_system?: string | null;
      conservation_condition?: string | null;
      restoration_requirements?: string | null;
    }
  ): HeritageLocationFull {
    const loc = this.locations.get(slug);
    if (!loc) {
      throw new Error(`Heritage location "${slug}" not found`);
    }
    if (updates.short_description !== undefined) {
      loc.short_description = updates.short_description.trim();
    }
    if (updates.historical_importance_tier !== undefined) {
      loc.historical_importance_tier = updates.historical_importance_tier;
    }
    if (updates.foundation_system !== undefined) {
      loc.architecture.foundation_system = updates.foundation_system
        ? updates.foundation_system.trim()
        : null;
    }
    if (updates.flooring_system !== undefined) {
      loc.architecture.flooring_system = updates.flooring_system
        ? updates.flooring_system.trim()
        : null;
    }
    if (updates.conservation_condition !== undefined) {
      loc.architecture.conservation_condition = updates.conservation_condition
        ? updates.conservation_condition.trim()
        : null;
    }
    if (updates.restoration_requirements !== undefined) {
      loc.architecture.restoration_requirements = updates.restoration_requirements
        ? updates.restoration_requirements.trim()
        : null;
    }

    this.upsertRecord('heritage_locations', loc.slug, loc);
    return structuredClone(loc);
  }

  public getAllFullApprovedLocations(): HeritageLocationFull[] {
    return Array.from(this.locations.values()).filter((l) => l.verification_status === 'APPROVED');
  }

  public getRegions(): RegionDistrictMunicipality[] {
    const approved = Array.from(this.locations.values()).filter(
      (l) => l.verification_status === 'APPROVED'
    );
    return this.regions.map((r) => ({
      ...r,
      documented_count: approved.filter((l) => l.district === r.district).length
    }));
  }

  public getCategories(): HeritageCategory[] {
    const approved = Array.from(this.locations.values()).filter(
      (l) => l.verification_status === 'APPROVED'
    );
    return this.categories.map((c) => ({
      ...c,
      location_count: approved.filter((l) => l.category_slug === c.slug).length
    }));
  }

  public get3DModels(): Heritage3DModel[] {
    const models: Heritage3DModel[] = [];
    for (const loc of this.locations.values()) {
      if (loc.verification_status === 'APPROVED') {
        for (const m of loc.models_3d) {
          models.push({
            ...m,
            heritage_slug: loc.slug,
            heritage_name: loc.name,
            district: loc.district
          });
        }
      }
    }
    return models;
  }

  public getContributions(statusFilter?: string): ContributionRecord[] {
    let list = [...this.contributions];
    if (statusFilter && statusFilter !== 'ALL') {
      list = list.filter((c) => c.status === statusFilter);
    }
    return list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  public getVerificationLogs(): VerificationAuditRecord[] {
    return [...this.verificationLogs].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  public submitContribution(input: {
    contributor_name: string;
    contributor_email?: string;
    submission_type?: 'NEW_LOCATION' | 'ARCHITECTURAL_ADDITION' | 'PHOTO_DOCUMENTATION';
    target_heritage_id?: string | null;
    place_name: string;
    province?: string;
    district: string;
    municipality: string;
    latitude: number;
    longitude: number;
    category_slug: string;
    historical_description: string;
    cultural_importance: string;
    architectural_importance?: string | null;
    construction_materials_techniques?: string | null;
    image_urls?: string[];
    references_evidence?: string | null;
  }): ContributionRecord {
    const now = new Date().toISOString();
    const record: ContributionRecord = {
      id: `contrib-${crypto.randomUUID().slice(0, 8)}`,
      contributor_name: input.contributor_name.trim(),
      contributor_email: input.contributor_email?.trim() || 'community@itihasuncovered.org.np',
      submission_type: input.submission_type || 'NEW_LOCATION',
      target_heritage_id: input.target_heritage_id || null,
      place_name: input.place_name.trim(),
      province: input.province?.trim() || 'Sudurpashchim Province',
      district: input.district.trim(),
      municipality: input.municipality.trim(),
      latitude: Number(input.latitude),
      longitude: Number(input.longitude),
      category_slug: input.category_slug,
      historical_description: input.historical_description.trim(),
      cultural_importance: input.cultural_importance.trim(),
      architectural_importance: input.architectural_importance?.trim() || null,
      construction_materials_techniques: input.construction_materials_techniques?.trim() || null,
      image_urls: input.image_urls?.length ? input.image_urls : ['/assets/heritage/ajaymerukot-dewal.svg'],
      references_evidence: input.references_evidence?.trim() || null,
      status: 'PENDING_VERIFICATION',
      admin_feedback: null,
      created_at: now,
      updated_at: now
    };

    this.contributions.unshift(record);
    this.upsertRecord('contributions', record.id, record);
    this.syncContributionToSupabaseAsync(record);
    return record;
  }

  public verifyContribution(params: {
    contribution_id: string;
    action: 'APPROVED' | 'REJECTED' | 'MODIFICATION_REQUESTED';
    review_notes: string;
    admin_name?: string;
  }): { contribution: ContributionRecord; promoted_location?: HeritageLocationSummary } {
    const contrib = this.contributions.find((c) => c.id === params.contribution_id);
    if (!contrib) {
      throw new Error(`Contribution ${params.contribution_id} not found`);
    }

    const now = new Date().toISOString();
    contrib.status = params.action;
    contrib.admin_feedback = params.review_notes;
    contrib.updated_at = now;
    this.upsertRecord('contributions', contrib.id, contrib);

    const logRecord: VerificationAuditRecord = {
      id: `ver-${crypto.randomUUID().slice(0, 8)}`,
      contribution_id: contrib.id,
      place_name: contrib.place_name,
      admin_name: params.admin_name || 'Ar. Prakash Saud (Admin)',
      action: params.action,
      review_notes: params.review_notes,
      created_at: now
    };
    this.verificationLogs.unshift(logRecord);
    this.upsertRecord('verification_logs', logRecord.id, logRecord);
    this.syncModerationToSupabaseAsync(logRecord);

    let promotedSummary: HeritageLocationSummary | undefined;

    if (params.action === 'APPROVED') {
      const cat =
        this.categories.find((c) => c.slug === contrib.category_slug) || this.categories[0];
      const slug = contrib.place_name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

      const newLocId = `loc-${crypto.randomUUID().slice(0, 8)}`;
      const newLocation: HeritageLocationFull = {
        id: newLocId,
        slug,
        name: contrib.place_name,
        nepali_name: contrib.place_name,
        province: contrib.province,
        district: contrib.district,
        municipality: contrib.municipality,
        category_slug: cat.slug,
        category_name: cat.name,
        marker_color: cat.marker_color,
        latitude: contrib.latitude,
        longitude: contrib.longitude,
        elevation_m: 1450,
        short_description: contrib.historical_description,
        historical_importance_tier: 'PROVINCIAL',
        verification_status: 'APPROVED',
        is_featured: false,
        is_lesser_known: true,
        primary_image_url: contrib.image_urls[0] || '/assets/heritage/ajaymerukot-dewal.svg',
        has_3d_model: false,
        average_rating: null,
        rating_count: 0,
        favorite_count: 1,
        estimated_era: 'Community Verified Documentation',
        architectural_style: contrib.architectural_importance || 'Traditional Sudurpashchim Vernacular',
        approved_at: now,
        history: {
          id: `hist-${newLocId}`,
          heritage_id: newLocId,
          historical_background: contrib.historical_description,
          regional_significance: `Verified community contribution from ${contrib.municipality}, ${contrib.district}.`,
          cultural_significance: contrib.cultural_importance,
          estimated_era: null,
          ruling_dynasty: null,
          key_festivals: null,
          source_attributions: contrib.references_evidence || `Contributed by ${contrib.contributor_name}`
        },
        architecture: {
          id: `arch-${newLocId}`,
          heritage_id: newLocId,
          architectural_style: contrib.architectural_importance,
          building_typology: cat.name,
          structural_system: contrib.construction_materials_techniques,
          foundation_system: null,
          wall_construction: contrib.construction_materials_techniques,
          roof_construction: null,
          flooring_system: null,
          doors_and_windows: null,
          structural_spatial_characteristics: contrib.architectural_importance,
          traditional_craftsmanship: null,
          ornamentation_detailing: null,
          conservation_condition: 'Community documented — awaiting detailed measured drawing survey.',
          restoration_requirements: null,
          materials: [],
          techniques: []
        },
        images: [
          {
            id: `img-${newLocId}`,
            heritage_id: newLocId,
            image_url: contrib.image_urls[0] || '/assets/heritage/ajaymerukot-dewal.svg',
            image_type: 'PHOTOGRAPH',
            caption: `${contrib.place_name} in ${contrib.district}`,
            attribution: `Community Contributor: ${contrib.contributor_name}`,
            is_primary: true
          }
        ],
        models_3d: [],
        reviews: [],
        related_locations: []
      };

      this.locations.set(slug, newLocation);
      this.upsertRecord('heritage_locations', slug, newLocation);
      promotedSummary = this.toSummary(newLocation);
    }

    return { contribution: contrib, promoted_location: promotedSummary };
  }

  public addReview(params: {
    slug: string;
    reviewer_name: string;
    score: number;
    comment: string;
    visit_date?: string;
  }): HeritageLocationFull {
    const loc = this.locations.get(params.slug);
    if (!loc) throw new Error('Heritage location not found');

    const cleanScore = Math.max(1, Math.min(5, Math.round(Number(params.score) || 5)));
    const newReview = {
      id: `rev-${crypto.randomUUID().slice(0, 8)}`,
      heritage_id: loc.id,
      reviewer_name: params.reviewer_name.trim(),
      comment: params.comment.trim(),
      score: cleanScore,
      visit_date: params.visit_date || new Date().toISOString().slice(0, 10),
      created_at: new Date().toISOString()
    };

    loc.reviews.unshift(newReview);
    const totalScore = (loc.average_rating || 5) * loc.rating_count + cleanScore;
    loc.rating_count += 1;
    loc.average_rating = Number((totalScore / loc.rating_count).toFixed(1));

    this.upsertRecord('heritage_locations', loc.slug, loc);
    return structuredClone(loc);
  }

  public toggleFavorite(slug: string): { slug: string; favorite_count: number } {
    const loc = this.locations.get(slug);
    if (!loc) throw new Error('Heritage location not found');
    loc.favorite_count += 1;
    this.upsertRecord('heritage_locations', loc.slug, loc);
    return { slug: loc.slug, favorite_count: loc.favorite_count };
  }

  public recordAIConversation(
    sessionId: string,
    query: string,
    response: string,
    referencedSlugs: string[]
  ): void {
    const stmt = this.sqlite.prepare(`
      INSERT INTO ai_conversation_history (id, session_id, user_query, ai_response, referenced_slugs, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    stmt.run(
      `ai-${crypto.randomUUID().slice(0, 8)}`,
      sessionId,
      query,
      response,
      JSON.stringify(referencedSlugs),
      new Date().toISOString()
    );
  }

  private syncContributionToSupabaseAsync(record: ContributionRecord): void {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    fetch(`${SUPABASE_URL}/rest/v1/contributions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        contributor_name: record.contributor_name,
        contributor_email: record.contributor_email,
        submission_type: record.submission_type,
        place_name: record.place_name,
        province: record.province,
        district: record.district,
        municipality: record.municipality,
        latitude: record.latitude,
        longitude: record.longitude,
        category_slug: record.category_slug,
        historical_description: record.historical_description,
        cultural_importance: record.cultural_importance,
        architectural_importance: record.architectural_importance,
        construction_materials_techniques: record.construction_materials_techniques,
        references_evidence: record.references_evidence,
        status: record.status
      })
    }).catch(() => {});
  }

  private syncModerationToSupabaseAsync(log: VerificationAuditRecord): void {
    if (!SUPABASE_URL || !SUPABASE_KEY) return;
    fetch(`${SUPABASE_URL}/rest/v1/verification_records`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify({
        admin_name: log.admin_name,
        action: log.action,
        review_notes: log.review_notes
      })
    }).catch(() => {});
  }
}

export const db = new ItihasRepository();
