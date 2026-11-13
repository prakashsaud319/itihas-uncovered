// ============================================================================
// ITIHAS UNCOVERED – Full-Stack HTTP & REST API Server
// ============================================================================

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { URL } from 'node:url';
import { db, validateImageUpload } from '../db/database.ts';
import { generateItihasAIResponse } from './ai-guide.ts';
import type { ImportanceTier } from '../shared/types.ts';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

function sendJson(res: http.ServerResponse, status: number, payload: unknown): void {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

async function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    req.on('data', (chunk: Buffer) => {
      totalBytes += chunk.length;
      if (totalBytes > 5 * 1024 * 1024) {
        reject(new Error('Payload exceeds 5MB limit'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export function createItihasServer(): http.Server {
  return http.createServer(async (req, res) => {
    try {
      const method = req.method || 'GET';
      const parsedUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      const pathname = parsedUrl.pathname;

      // ======================================================================
      // REST API ENDPOINTS (/api/*)
      // ======================================================================
      if (pathname === '/api/health' && method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          status: 'healthy',
          platform: 'ITIHAS UNCOVERED',
          supabase_project: 'ibetdqlxywaysddmqniq',
          timestamp: new Date().toISOString()
        });
      }

      if (pathname === '/api/stats' && method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: db.getPlatformStats()
        });
      }

      if (pathname === '/api/regions' && method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: db.getRegions()
        });
      }

      if (pathname === '/api/categories' && method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: db.getCategories()
        });
      }

      if (pathname === '/api/models' && method === 'GET') {
        return sendJson(res, 200, {
          success: true,
          data: db.get3DModels()
        });
      }

      if (pathname === '/api/heritage' && method === 'GET') {
        const q = parsedUrl.searchParams.get('q') || undefined;
        const district = parsedUrl.searchParams.get('district') || undefined;
        const municipality = parsedUrl.searchParams.get('municipality') || undefined;
        const category = parsedUrl.searchParams.get('category') || undefined;
        const importanceTier = parsedUrl.searchParams.get('importanceTier') || undefined;
        const lesserKnown =
          parsedUrl.searchParams.get('lesserKnown') === 'true' ? true : undefined;
        const featured = parsedUrl.searchParams.get('featured') === 'true' ? true : undefined;
        const has3d = parsedUrl.searchParams.get('has3d') === 'true' ? true : undefined;
        const sort =
          (parsedUrl.searchParams.get('sort') as
            | 'featured'
            | 'rating'
            | 'saves'
            | 'recent'
            | 'elevation'
            | null) || 'featured';

        const locations = db.getApprovedLocations({
          q,
          district,
          municipality,
          category,
          importanceTier,
          lesserKnown,
          featured,
          has3d,
          sort
        });

        return sendJson(res, 200, {
          success: true,
          data: locations,
          meta: {
            total: locations.length,
            verification_filter: 'APPROVED_ONLY'
          }
        });
      }

      if (pathname.startsWith('/api/heritage/') && method === 'GET') {
        const slug = decodeURIComponent(pathname.replace('/api/heritage/', ''));
        const detail = db.getLocationBySlug(slug);
        if (!detail) {
          return sendJson(res, 404, {
            success: false,
            error: {
              code: 'NOT_FOUND',
              message: `Verified heritage profile "${slug}" not found.`
            }
          });
        }
        return sendJson(res, 200, {
          success: true,
          data: detail
        });
      }

      if (pathname === '/api/upload/validate' && method === 'POST') {
        const body = await readJsonBody(req);
        const validation = validateImageUpload({
          filename: String(body.filename || ''),
          mime_type: body.mime_type ? String(body.mime_type) : undefined,
          size_bytes: Number(body.size_bytes || 0)
        });
        if (!validation.valid) {
          return sendJson(res, 400, {
            success: false,
            error: {
              code: 'INVALID_IMAGE_UPLOAD',
              message: validation.reason
            }
          });
        }
        return sendJson(res, 200, {
          success: true,
          data: {
            valid: true,
            max_allowed_bytes: 2 * 1024 * 1024
          }
        });
      }

      if (pathname === '/api/contributions' && method === 'GET') {
        const status = parsedUrl.searchParams.get('status') || undefined;
        return sendJson(res, 200, {
          success: true,
          data: db.getContributions(status),
          audit_logs: db.getVerificationLogs()
        });
      }

      if (pathname === '/api/contributions' && method === 'POST') {
        const body = await readJsonBody(req);
        const placeName = String(body.place_name || '').trim();
        const district = String(body.district || '').trim();
        const municipality = String(body.municipality || '').trim();
        const contributorName = String(body.contributor_name || '').trim();
        const historicalDesc = String(body.historical_description || '').trim();
        const culturalImp = String(body.cultural_importance || '').trim();
        const lat = Number(body.latitude);
        const lng = Number(body.longitude);

        if (
          !placeName ||
          !district ||
          !municipality ||
          !contributorName ||
          !historicalDesc ||
          !culturalImp ||
          Number.isNaN(lat) ||
          Number.isNaN(lng)
        ) {
          return sendJson(res, 400, {
            success: false,
            error: {
              code: 'VALIDATION_ERROR',
              message:
                'Required fields missing: place_name, district, municipality, coordinates, contributor_name, historical_description, and cultural_importance are mandatory.'
            }
          });
        }

        // Validate optional uploaded image metadata if provided
        if (body.image_file_meta && typeof body.image_file_meta === 'object') {
          const meta = body.image_file_meta as Record<string, unknown>;
          const check = validateImageUpload({
            filename: String(meta.filename || ''),
            mime_type: meta.mime_type ? String(meta.mime_type) : undefined,
            size_bytes: Number(meta.size_bytes || 0)
          });
          if (!check.valid) {
            return sendJson(res, 400, {
              success: false,
              error: {
                code: 'INVALID_IMAGE_UPLOAD',
                message: check.reason
              }
            });
          }
        }

        const created = db.submitContribution({
          contributor_name: contributorName,
          contributor_email: body.contributor_email ? String(body.contributor_email) : undefined,
          submission_type:
            (body.submission_type as
              | 'NEW_LOCATION'
              | 'ARCHITECTURAL_ADDITION'
              | 'PHOTO_DOCUMENTATION') || 'NEW_LOCATION',
          target_heritage_id: body.target_heritage_id ? String(body.target_heritage_id) : null,
          place_name: placeName,
          province: body.province ? String(body.province) : 'Sudurpashchim Province',
          district,
          municipality,
          latitude: lat,
          longitude: lng,
          category_slug: String(body.category_slug || 'stone-dewal'),
          historical_description: historicalDesc,
          cultural_importance: culturalImp,
          architectural_importance: body.architectural_importance
            ? String(body.architectural_importance)
            : null,
          construction_materials_techniques: body.construction_materials_techniques
            ? String(body.construction_materials_techniques)
            : null,
          image_urls: Array.isArray(body.image_urls) ? (body.image_urls as string[]) : undefined,
          references_evidence: body.references_evidence ? String(body.references_evidence) : null
        });

        return sendJson(res, 201, {
          success: true,
          data: created,
          message:
            'Heritage submission recorded with status PENDING_VERIFICATION. It will appear on the public map once verified by an administrator.'
        });
      }

      if (pathname === '/api/admin/verify' && method === 'POST') {
        const body = await readJsonBody(req);
        const contributionId = String(body.contribution_id || '');
        const action = String(body.action || '') as
          | 'APPROVED'
          | 'REJECTED'
          | 'MODIFICATION_REQUESTED';
        const reviewNotes = String(body.review_notes || '').trim();
        const adminName = String(body.admin_name || 'Ar. Prakash Saud (Admin)');

        if (
          !contributionId ||
          !['APPROVED', 'REJECTED', 'MODIFICATION_REQUESTED'].includes(action) ||
          !reviewNotes
        ) {
          return sendJson(res, 400, {
            success: false,
            error: {
              code: 'VALIDATION_ERROR',
              message: 'contribution_id, valid action, and review_notes are required.'
            }
          });
        }

        const result = db.verifyContribution({
          contribution_id: contributionId,
          action,
          review_notes: reviewNotes,
          admin_name: adminName
        });

        return sendJson(res, 200, {
          success: true,
          data: result,
          stats: db.getPlatformStats()
        });
      }

      if (pathname.startsWith('/api/admin/heritage/') && method === 'PUT') {
        const slug = decodeURIComponent(pathname.replace('/api/admin/heritage/', ''));
        const body = await readJsonBody(req);
        const updated = db.updateApprovedHeritageLocation(slug, {
          short_description:
            body.short_description !== undefined ? String(body.short_description) : undefined,
          historical_importance_tier: body.historical_importance_tier
            ? (String(body.historical_importance_tier) as ImportanceTier)
            : undefined,
          foundation_system:
            body.foundation_system !== undefined
              ? body.foundation_system
                ? String(body.foundation_system)
                : null
              : undefined,
          flooring_system:
            body.flooring_system !== undefined
              ? body.flooring_system
                ? String(body.flooring_system)
                : null
              : undefined,
          conservation_condition:
            body.conservation_condition !== undefined
              ? body.conservation_condition
                ? String(body.conservation_condition)
                : null
              : undefined,
          restoration_requirements:
            body.restoration_requirements !== undefined
              ? body.restoration_requirements
                ? String(body.restoration_requirements)
                : null
              : undefined
        });

        return sendJson(res, 200, {
          success: true,
          data: updated
        });
      }

      if (pathname === '/api/ai/chat' && method === 'POST') {
        const body = await readJsonBody(req);
        const query = String(body.query || '').trim();
        const contextSlug = body.context_slug ? String(body.context_slug) : undefined;
        const sessionId = String(body.session_id || 'default-session');

        if (!query) {
          return sendJson(res, 400, {
            success: false,
            error: { code: 'EMPTY_QUERY', message: 'Please provide a heritage question.' }
          });
        }

        const aiResult = generateItihasAIResponse(query, contextSlug);
        db.recordAIConversation(
          sessionId,
          query,
          aiResult.answer,
          aiResult.referenced_locations.map((r) => r.slug)
        );

        return sendJson(res, 200, {
          success: true,
          data: aiResult
        });
      }

      if (pathname === '/api/reviews' && method === 'POST') {
        const body = await readJsonBody(req);
        const slug = String(body.slug || '');
        const reviewerName = String(body.reviewer_name || '').trim();
        const comment = String(body.comment || '').trim();
        const score = Number(body.score || 5);

        if (!slug || !reviewerName || !comment) {
          return sendJson(res, 400, {
            success: false,
            error: {
              code: 'VALIDATION_ERROR',
              message: 'slug, reviewer_name, and comment are required.'
            }
          });
        }

        const updated = db.addReview({
          slug,
          reviewer_name: reviewerName,
          score,
          comment,
          visit_date: body.visit_date ? String(body.visit_date) : undefined
        });

        return sendJson(res, 201, {
          success: true,
          data: updated
        });
      }

      if (pathname === '/api/favorites' && method === 'POST') {
        const body = await readJsonBody(req);
        const slug = String(body.slug || '');
        if (!slug) {
          return sendJson(res, 400, {
            success: false,
            error: { code: 'VALIDATION_ERROR', message: 'slug is required.' }
          });
        }
        const fav = db.toggleFavorite(slug);
        return sendJson(res, 200, {
          success: true,
          data: fav
        });
      }

      // ======================================================================
      // STATIC ASSETS & SPA ROUTING
      // ======================================================================
      const safeRelPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const candidatePath = path.resolve(PUBLIC_DIR, safeRelPath);

      if (
        candidatePath.startsWith(PUBLIC_DIR) &&
        fs.existsSync(candidatePath) &&
        fs.statSync(candidatePath).isFile()
      ) {
        const ext = path.extname(candidatePath).toLowerCase();
        const mime = MIME_TYPES[ext] || 'application/octet-stream';
        const content = fs.readFileSync(candidatePath);
        res.writeHead(200, { 'Content-Type': mime });
        res.end(content);
        return;
      }

      // SPA Fallback to index.html for client-side navigation routes
      const indexFile = path.join(PUBLIC_DIR, 'index.html');
      if (fs.existsSync(indexFile)) {
        const html = fs.readFileSync(indexFile);
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(html);
        return;
      }

      sendJson(res, 404, { success: false, error: { code: 'NOT_FOUND', message: 'Not found' } });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Internal server error';
      sendJson(res, 500, {
        success: false,
        error: { code: 'SERVER_ERROR', message: msg }
      });
    }
  });
}
