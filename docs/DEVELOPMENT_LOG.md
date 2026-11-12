# ITIHAS UNCOVERED – Engineering & Development Log

## Sprint 0 – Project Audit, Domain Research & Architecture Planning
**Timestamp:** 2026-11-12 20:07 – 20:25 (+05:45)
**Status:** COMPLETED (`commit 0e3131b`)

### 1. Workspace & Repository Inspection
- Audited `C:\Users\HP\.gemini\antigravity\scratch\workspace` and verified `.git` initialization on branch `main`.
- Checked GitHub account `prakashsaud319` via GitHub CLI (`gh v2.103.3`); confirmed 0 pre-existing remote repositories so no legacy code conflicts exist.
- Verified Supabase MCP integration and discovered organization `ITIHAS UNCOVERED` (`froumyibcejylqppleqi`) and active Supabase project `itihas-uncovered` (`ibetdqlxywaysddmqniq`, `https://ibetdqlxywaysddmqniq.supabase.co`, status: `ACTIVE_HEALTHY`).

### 2. Domain Research & Architectural Typologies
- Researched and documented 4 foundational architectural typologies across all 9 districts of Sudurpashchim Province (*Dadeldhura, Doti, Achham, Baitadi, Darchula, Bajhang, Bajura, Kailali, Kanchanpur*):
  1. **Katyuri / Khasa-Malla Stone *Dewals*** (11th–14th century dry-stone ashlar *Nagara Shikhara* temples)
  2. **Far-Western Hill Pagodas & Shakti Shrines** (coursed stone, seismic *Sal*/*Deodar* timber lacing, hand-split slate & copper roofs)
  3. **Hill Fortresses (*Kot* / *Gadhi*)** (bedrock-anchored dry/mud-stone defensive ramparts, subterranean water conduits, bastions)
  4. **Sacred Alpine & Vernacular Sanctuaries** (high-altitude stone shrines, *Naula* stepped water spouts, pilgrim *Dharmashalas*)

---

## Sprint 1 – Foundation, Database Schema, UI/UX Design System & Homepage
**Timestamp:** 2026-11-12 20:26 – 21:00 (+05:45)
**Status:** COMPLETED

### 1. Supabase PostgreSQL & Dual-Synced Database Layer
- Created and applied migration [20261112000001_itihas_schema_and_seed.sql](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/supabase/migrations/20261112000001_itihas_schema_and_seed.sql) to Supabase project `ibetdqlxywaysddmqniq` (`initial_itihas_schema_and_rls`).
- Provisioned all 16 normalized tables (`users`, `regions_districts_municipalities`, `heritage_categories`, `heritage_locations`, `heritage_history`, `architectural_details`, `construction_materials`, `construction_techniques`, `heritage_images`, `heritage_3d_models`, `contributions`, `verification_records`, `reviews`, `ratings`, `favorites`, `ai_conversation_history`) with foreign-key indexes and Row-Level Security (RLS) policies.
- Seeded 8 verified Sudurpashchim heritage locations (`APPROVED`), all 9 Sudurpashchim districts, 5 architectural categories, 3 binary `.glb` 3D model records, and 2 `PENDING_VERIFICATION` community submissions.
- Implemented dual-synced persistence in [database.ts](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/src/db/database.ts) pairing live Supabase REST sync with Node 24's built-in `node:sqlite`.

### 2. Design System, Homepage & Full-Stack Foundation
- Built the **"Himalayan Editorial & Stone Craft"** CSS design system in [main.css](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/public/styles/main.css) using Warm Sandstone (`#EFE9DE`), Ivory Parchment (`#FAF7F2`), Terracotta Brick (`#C85A32`), Basalt Charcoal (`#1C1917`), Muted Temple Gold (`#B68B40`), and Himalayan Pine (`#2C4C3E`).
- Generated 10 custom SVG architectural elevation and measured drawing plates in `public/assets/heritage/*.svg` via [generate-heritage-svgs.ts](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/src/scripts/generate-heritage-svgs.ts).
- Generated 3 standards-compliant binary glTF 2.0 (`.glb`) 3D architectural models (`ajaymerukot-dewal.glb`, `ugratara-pagoda.glb`, `amargadhi-fort.glb`) via [generate-glb-models.ts](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/src/scripts/generate-glb-models.ts).
- Implemented the responsive Navigation Bar, all 10 required Homepage sections connected to live backend statistics, and the full SPA router in [index.html](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/public/index.html) and [app.js](file:///C:/Users/HP/.gemini/antigravity/scratch/workspace/public/js/app.js).

### 3. Automated Testing & Verification (`tests/sprint1.test.ts`)
Executed `agy-node.cmd --experimental-strip-types --test tests/sprint1.test.ts`:
- ✔ `1. Health & Supabase Connection Metadata (/api/health)`
- ✔ `2. Homepage & Editorial Navigation Structure (GET /)`
- ✔ `3. Live Platform Statistics Connected to Application Data (/api/stats)`
- ✔ `4. Approved-Only Heritage Exploration & Multi-Facet Filtering (/api/heritage)`
- ✔ `5. Heritage Detail & Anti-Hallucination Undocumented Field Handling (/api/heritage/:slug)`
- ✔ `6. Binary glTF 2.0 (.GLB) 3D Heritage Models Integrity (/models/*.glb)`
- ✔ `7. Itihas AI Grounded Heritage Guide (/api/ai/chat)`
**Result:** 7/7 tests passing (`0` failures).
