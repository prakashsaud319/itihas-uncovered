# ITIHAS UNCOVERED – System & Full-Stack Architecture

## 1. Executive Summary & Mission
**ITIHAS UNCOVERED** is a Smart Heritage Discovery, Architectural Documentation, 3D Exploration, and AI-Guided Platform focused initially on **Sudurpashchim Province (Far-Western Nepal)** with nationwide scalability.

> *"Discover the unseen heritage, document the untold history, and preserve the identity of our places through technology."*

---

## 2. Repository & Environment Audit (Sprint 0)
- **Workspace Root:** `C:\Users\HP\.gemini\antigravity\scratch\workspace`
- **GitHub Account:** `prakashsaud319`
- **Supabase Project:** `itihas-uncovered` (`ref: ibetdqlxywaysddmqniq`, Region: `ap-south-1`, URL: `https://ibetdqlxywaysddmqniq.supabase.co`)
- **Node Runtime:** Node.js `v24.22.0` (native TypeScript execution, `node:http`, `node:sqlite`, `node:test`)

---

## 3. Multi-Tier Architecture

```
+-----------------------------------------------------------------------------------+
|                        CLIENT PRESENTATION LAYER (SPA / SSR)                      |
|  - Editorial Design System ("Himalayan Stone & Terracotta")                       |
|  - Interactive Heritage Map (Leaflet + OSM + Offline GeoJSON District Layer)      |
|  - 3D Architectural Studio (Three.js + GLTFLoader + Interactive 3D Hotspots)      |
|  - Itihas AI Smart Heritage Guide (Context-Grounded Chat Interface)               |
|  - Community Contribution Wizard & Admin Verification Console                     |
+-----------------------------------------+-----------------------------------------+
                                          | REST JSON API (/api/v1/*)
                                          v
+-----------------------------------------------------------------------------------+
|                     APPLICATION & API SERVER (Node.js + TypeScript)               |
|  - /api/stats            : Live aggregated platform counters                      |
|  - /api/heritage         : Filtered, searchable approved heritage locations       |
|  - /api/heritage/:slug   : Complete profile + architectural & construction docs   |
|  - /api/regions          : Province / District / Municipality hierarchy           |
|  - /api/categories       : Architectural & cultural classifications               |
|  - /api/models           : 3D GLB/glTF catalog & hotspot metadata                 |
|  - /api/contributions    : Community submission & status tracking                 |
|  - /api/admin/*          : Protected verification & moderation workflows          |
|  - /api/ai/chat          : Verified-data RAG grounding + deterministic fallback   |
|  - /api/auth/* & social  : User auth, reviews, ratings, favorites                 |
+-----------------------------------------+-----------------------------------------+
                                          | Dual-Synced Data Access Layer
                                          v
+-----------------------------------------------------------------------------------+
|                 DATA & STORAGE LAYER (Supabase PostgreSQL + Local Sync)           |
|  - Primary Cloud DB : Supabase PostgreSQL (16 normalized tables + RLS policies)   |
|  - Local High-Speed : Synchronized SQLite/Memory replica for zero-latency failover|
|  - Asset Storage    : Local & Supabase Storage for photos & binary .GLB models    |
+-----------------------------------------------------------------------------------+
```

---

## 4. Shared API Contracts

All API endpoints return a standardized JSON envelope:

```ts
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    source: 'supabase_pg' | 'synced_replica';
    timestamp: string;
  };
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}
```

---

## 5. Verification & Anti-Hallucination Architecture
1. **Strict Approval Gate:** Public map and search endpoints strictly filter by `verification_status = 'APPROVED'`.
2. **Explicit Undocumented States:** Missing historical or architectural fields are stored as `NULL` and displayed in the UI as `"Information not yet documented"` with an invitation for community contribution—never fabricated.
3. **Grounded Itihas AI:** Every AI response is grounded against approved database records and explicitly labels verified platform knowledge versus undocumented areas.
