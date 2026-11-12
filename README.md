# 🏛️ ITIHAS UNCOVERED – Smart Heritage Discovery & Exploration Platform

> **"Discover the unseen heritage, document the untold history, and preserve the identity of our places through technology."**

**ITIHAS UNCOVERED** is a full-stack Smart Heritage platform engineered to discover, document, preserve, and digitally explore undocumented, lesser-known, and historically significant heritage locations across **Sudurpashchim Province (Far-Western Nepal)** with a scalable nationwide architecture.

---

## ✨ Key Features & Architecture

1. **Editorial Homepage & Design System ("Himalayan Stone & Terracotta")**
   - Live database-driven heritage statistics, featured monuments, 9-district regional explorer, lesser-known heritage spotlight, 3D model showcase, and Itihas AI quick-prompts.
2. **Interactive Sudurpashchim Heritage Map (`#explore`)**
   - Interactive geographical exploration across all **9 districts of Sudurpashchim Province** (*Dadeldhura, Doti, Achham, Baitadi, Darchula, Bajhang, Bajura, Kailali, Kanchanpur*).
   - Multi-facet filtering by district, municipality, architectural category, and lesser-known status.
   - Displays **administrator-approved (`APPROVED`)** heritage locations only.
3. **13-Section Heritage Detail & Architectural Documentation Matrix**
   - Comprehensive architectural monographs covering structural systems, foundation stratigraphy, wall/roof construction, traditional materials (*Quartzite ashlar, Sal/Deodar timber struts, hand-split slate*), and seismic techniques (*mortarless dry-stone corbelling*).
   - **Zero-Hallucination Policy:** Undocumented fields explicitly render `"Information not yet documented"` and invite community contributions.
4. **3D Heritage Exploration Studio (`#3d`)**
   - Standards-compliant binary **glTF 2.0 (`.glb`)** 3D models (`ajaymerukot-dewal.glb`, `ugratara-pagoda.glb`, `amargadhi-fort.glb`) with interactive orbit rotation, zoom, pan, wireframe/solid modes, fullscreen, and clickable structural hotspots.
5. **Itihas AI – Your Smart Heritage Guide (`#ai-guide`)**
   - Context-grounded heritage assistant answering architectural, historical, and travel itinerary questions strictly from verified platform records.
6. **Community Contribution & Admin Verification Console (`#contribute` & `#admin`)**
   - End-to-end submission workflow (`PENDING_VERIFICATION` → Admin Review → `APPROVED` live on map) with moderation audit logs.

---

## 🚀 Quick Start & Commands

1. **Copy Environment Variables:**
   ```bash
   cp .env.example .env
   ```
2. **Generate Binary `.GLB` 3D Models & SVG Architectural Plates:**
   ```bash
   agy-node.cmd --experimental-strip-types src/scripts/generate-glb-models.ts
   agy-node.cmd --experimental-strip-types src/scripts/generate-heritage-svgs.ts
   ```
3. **Run Automated Integration Tests:**
   ```bash
   agy-node.cmd --experimental-strip-types --test tests/sprint1.test.ts
   ```
4. **Start the Full-Stack Server:**
   ```bash
   agy-node.cmd --experimental-strip-types src/server/index.ts
   ```
   Open `http://localhost:3000` in your browser.
