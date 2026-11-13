// ============================================================================
// ITIHAS UNCOVERED – Interactive Client Application (ES Module)
// Connects UI/UX to Backend REST APIs, Interactive Sudurpashchim Geo-Map,
// Binary .GLB 3D Parser & Renderer, Itihas AI Guide, and Admin Moderation.
// ============================================================================

const state = {
  currentView: 'home',
  selectedSlug: null,
  stats: null,
  locations: [],
  regions: [],
  categories: [],
  models3d: [],
  contributions: [],
  auditLogs: [],
  filters: {
    q: '',
    district: 'ALL',
    municipality: 'ALL',
    category: 'ALL',
    lesserKnown: false,
    sort: 'featured',
    viewMode: 'split' // 'split' | 'grid'
  },
  selectedMapLocation: null,
  selected3DModel: null,
  active3DHotspot: null,
  renderMode3D: 'solid', // 'solid' | 'wireframe'
  uploadedImageMeta: null,
  user: {
    name: 'Er. Kabita Joshi',
    email: 'kabita.joshi@itihasuncovered.org.np',
    role: 'CONTRIBUTOR'
  },
  aiMessages: [
    {
      sender: 'ai',
      text: 'Namaste! I am **Itihas AI – Your Smart Heritage Guide**. Ask me about hidden heritage sites in Sudurpashchim, traditional Katyuri dry-stone *Dewal* architecture, construction materials, or a tailored 1-day heritage itinerary.',
      refs: []
    }
  ]
};

// District polygon centers for interactive Sudurpashchim Province Map
const SUDURPASHCHIM_DISTRICTS_GEO = [
  { name: 'Darchula', cx: 210, cy: 95, path: 'M135,55 L265,45 L285,125 L195,145 L130,115 Z' },
  { name: 'Baitadi', cx: 185, cy: 175, path: 'M120,120 L245,135 L250,205 L135,210 Z' },
  { name: 'Dadeldhura', cx: 190, cy: 245, path: 'M135,210 L250,205 L245,280 L145,275 Z' },
  { name: 'Kanchanpur', cx: 155, cy: 335, path: 'M95,280 L205,280 L210,380 L105,375 Z' },
  { name: 'Bajhang', cx: 355, cy: 125, path: 'M265,55 L445,65 L435,185 L255,180 Z' },
  { name: 'Doti', cx: 315, cy: 245, path: 'M250,185 L385,185 L380,295 L245,285 Z' },
  { name: 'Kailali', cx: 295, cy: 345, path: 'M205,285 L395,295 L385,395 L210,385 Z' },
  { name: 'Bajura', cx: 495, cy: 145, path: 'M445,65 L575,80 L555,215 L435,195 Z' },
  { name: 'Achham', cx: 455, cy: 255, path: 'M385,190 L545,215 L525,315 L380,295 Z' }
];

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatMarkdownLite(text) {
  return escapeHtml(text)
    .replace(
      /^### (.*)$/gm,
      '<h4 style="margin:0.5rem 0 0.35rem; font-size:1.1rem; color:var(--accent-terracotta);">$1</h4>'
    )
    .replace(/^#### (.*)$/gm, '<h5 style="margin:0.45rem 0 0.25rem; font-size:0.95rem;">$1</h5>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(
      /`(.*?)`/g,
      '<code style="background:rgba(28,25,23,0.09); padding:0.1rem 0.35rem; border-radius:4px; font-family:var(--font-mono); font-size:0.78rem;">$1</code>'
    )
    .replace(/\n/g, '<br/>');
}

function latLngToSvg(lat, lng) {
  const minLng = 80.05;
  const maxLng = 81.75;
  const minLat = 28.75;
  const maxLat = 30.05;
  const x = 90 + ((lng - minLng) / (maxLng - minLng)) * 500;
  const y = 390 - ((lat - minLat) / (maxLat - minLat)) * 335;
  return {
    x: Math.max(60, Math.min(640, Math.round(x))),
    y: Math.max(45, Math.min(395, Math.round(y)))
  };
}

function syncHashFromState() {
  let targetHash = `#${state.currentView}`;
  if (state.currentView === 'detail' && state.selectedSlug) {
    targetHash = `#heritage/${state.selectedSlug}`;
  }
  if (window.location.hash !== targetHash) {
    window.history.pushState(null, '', targetHash);
  }
}

function parseStateFromHash() {
  const raw = (window.location.hash || '#home').replace(/^#/, '');
  if (raw.startsWith('heritage/')) {
    state.currentView = 'detail';
    state.selectedSlug = decodeURIComponent(raw.replace('heritage/', ''));
    return;
  }
  const allowed = ['home', 'explore', '3d', 'ai-guide', 'contribute', 'admin', 'about'];
  if (allowed.includes(raw)) {
    state.currentView = raw;
  } else {
    state.currentView = 'home';
  }
}

async function fetchInitialData() {
  const [statsRes, locRes, regRes, catRes, modRes, conRes] = await Promise.all([
    fetch('/api/stats').then((r) => r.json()),
    fetch('/api/heritage').then((r) => r.json()),
    fetch('/api/regions').then((r) => r.json()),
    fetch('/api/categories').then((r) => r.json()),
    fetch('/api/models').then((r) => r.json()),
    fetch('/api/contributions').then((r) => r.json())
  ]);

  state.stats = statsRes.data;
  state.locations = locRes.data || [];
  state.regions = regRes.data || [];
  state.categories = catRes.data || [];
  state.models3d = modRes.data || [];
  state.contributions = conRes.data || [];
  state.auditLogs = conRes.audit_logs || [];

  if (!state.selectedMapLocation && state.locations.length > 0) {
    state.selectedMapLocation = state.locations[0];
  }
  if (!state.selected3DModel && state.models3d.length > 0) {
    state.selected3DModel = state.models3d[0];
  }
}

function renderHeritageCard(loc) {
  return `
    <article class="heritage-card" data-card-slug="${escapeHtml(loc.slug)}">
      <div class="card-media">
        <img src="${escapeHtml(loc.primary_image_url)}" alt="${escapeHtml(loc.name)}" loading="lazy" />
        <div class="card-badges-overlay">
          <span class="badge badge-category">${escapeHtml(loc.category_name)}</span>
          ${loc.has_3d_model ? `<span class="badge badge-3d">⬢ 3D GLB</span>` : ''}
        </div>
      </div>
      <div class="card-body">
        <div class="card-meta-row">
          <span>📍 ${escapeHtml(loc.district)} · ${escapeHtml(loc.municipality)}</span>
          <span>▲ ${loc.elevation_m || 1500}m</span>
        </div>
        <h3 class="card-title">${escapeHtml(loc.name)}</h3>
        <div class="card-nepali">${escapeHtml(loc.nepali_name || '')}</div>
        <p class="card-desc">${escapeHtml(loc.short_description)}</p>
        <div class="card-arch-pill">
          <strong>Style:</strong> ${escapeHtml(loc.architectural_style || 'Information not yet documented')}
        </div>
        <div class="card-footer">
          <div style="font-family:var(--font-mono); font-size:0.76rem; color:var(--text-secondary);">
            ⭐ ${loc.average_rating ? `${loc.average_rating}/5 (${loc.rating_count})` : 'New'} · ♥ ${loc.favorite_count}
          </div>
          <div style="display:flex; gap:0.4rem;">
            ${
              loc.has_3d_model
                ? `<button class="btn btn-secondary btn-sm" data-open-3d="${escapeHtml(loc.slug)}">3D View</button>`
                : ''
            }
            <button class="btn btn-primary btn-sm" data-open-detail="${escapeHtml(loc.slug)}">
              Explore Profile →
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}

// ============================================================================
// VIEW A: HOME PAGE (ALL 10 REQUIRED SECTIONS)
// ============================================================================
function renderHomeView() {
  const s = state.stats || {
    documented_locations: 8,
    districts_covered: 9,
    community_contributors: 4,
    available_3d_models: 3,
    pending_submissions: 2
  };

  const featuredLocations = state.locations.filter((l) => l.is_featured).slice(0, 6);
  const lesserKnownLocations = state.locations.filter((l) => l.is_lesser_known).slice(0, 3);
  const uniqueDistricts = [];
  const seenDist = new Set();
  for (const r of state.regions) {
    if (!seenDist.has(r.district)) {
      seenDist.add(r.district);
      uniqueDistricts.push(r);
    }
  }

  return `
    <!-- 2. HERO SECTION -->
    <section class="hero-section">
      <div class="container hero-grid">
        <div>
          <span class="eyebrow" style="color:#E8A856;">SUDURPASHCHIM SMART HERITAGE ECOSYSTEM</span>
          <h1 class="hero-title">
            Discover the Heritage <span>Beyond the Known.</span>
          </h1>
          <p class="hero-lead">
            An architectural documentation, geographical discovery, interactive 3D monument preservation, and AI-guided cultural platform dedicated to the undocumented and historically vital heritage of Far-Western Nepal.
          </p>
          <blockquote class="hero-quote">
            "Discover the unseen heritage, document the untold history, and preserve the identity of our places through technology."
          </blockquote>
          <div class="hero-cta-group">
            <button class="btn btn-primary" data-nav="explore">
              🗺️ Explore Heritage Map
            </button>
            <button class="btn btn-outline-light" id="hero-discover-hidden-btn">
              🧭 Discover Hidden Places
            </button>
            <button class="btn btn-outline-light" data-nav="3d">
              ⬢ Interactive 3D Models
            </button>
          </div>
        </div>

        <div class="hero-visual-card">
          <img src="/assets/heritage/ajaymerukot-dewal.svg" alt="Ajaymerukot 13th Century Katyuri Stone Dewal in Dadeldhura" />
          <div class="hero-visual-meta">
            <span>PLATE 01 · AJAYMERUKOT STONE DEWAL (13TH C.)</span>
            <button class="btn btn-primary btn-sm" data-open-detail="ajaymerukot-palace-fort">Inspect Architecture →</button>
          </div>
        </div>
      </div>
    </section>

    <!-- 9. HERITAGE STATISTICS RIBBON (CONNECTED TO REAL APPLICATION DATA) -->
    <section class="stats-ribbon" aria-label="Live Platform Heritage Statistics">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-value" id="stat-documented-locations">${s.documented_locations}</span>
            <span class="stat-label">Documented Heritage Locations</span>
            <span class="stat-sub">✓ Administrator-Verified Records</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" id="stat-regions-covered">${s.districts_covered} Districts</span>
            <span class="stat-label">Regions Covered (Sudurpashchim)</span>
            <span class="stat-sub">Mahakali · Seti · Karnali Corridors</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" id="stat-contributors">${s.community_contributors}</span>
            <span class="stat-label">Community Contributors</span>
            <span class="stat-sub">+ ${s.pending_submissions} Pending Submissions in Queue</span>
          </div>
          <div class="stat-card">
            <span class="stat-value" id="stat-3d-models">${s.available_3d_models}</span>
            <span class="stat-label">Available 3D GLB Models</span>
            <span class="stat-sub">Interactive WebGL & Hotspot Ready</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FEATURED HERITAGE DESTINATIONS -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">ARCHITECTURAL MONOGRAPHS</span>
            <h2 class="section-title">Featured Heritage Destinations</h2>
          </div>
          <button class="btn btn-secondary" data-nav="explore">View All ${state.locations.length} Verified Monuments →</button>
        </div>
        <div class="cards-grid">
          ${featuredLocations.map((loc) => renderHeritageCard(loc)).join('')}
        </div>
      </div>
    </section>

    <!-- 4. EXPLORE BY GEOGRAPHICAL REGION (ALL 9 DISTRICTS OF SUDURPASHCHIM) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">GEOGRAPHICAL ATLAS</span>
            <h2 class="section-title">Explore by Geographical Region</h2>
            <p style="color:var(--text-secondary); max-width:680px; margin-top:0.35rem;">
              Covering all 9 districts of Sudurpashchim Province from the Chure-Terai foothills of Kailali and Kanchanpur to the 4,210m alpine sanctuaries of Bajura and Darchula.
            </p>
          </div>
        </div>
        <div class="regions-grid">
          ${uniqueDistricts
            .map(
              (reg) => `
            <div class="region-card" data-filter-district="${escapeHtml(reg.district)}">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
                <h3 style="font-size:1.25rem;">${escapeHtml(reg.district)} District</h3>
                <span class="badge badge-verified">${reg.documented_count || 0} Verified</span>
              </div>
              <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--accent-terracotta); margin-bottom:0.5rem;">
                📍 ${escapeHtml(reg.municipality)} · ${reg.center_lat.toFixed(2)}°N, ${reg.center_lng.toFixed(2)}°E
              </div>
              <p style="font-size:0.85rem; color:var(--text-secondary);">${escapeHtml(reg.description)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 5. RECENTLY DISCOVERED & LESSER-KNOWN HERITAGE LOCATIONS -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">BEYOND COMMERCIAL TOURISM</span>
            <h2 class="section-title">Recently Documented & Lesser-Known Sites</h2>
            <p style="color:var(--text-secondary); max-width:680px; margin-top:0.35rem;">
              Highlighting remote dry-stone *Dewal* ensembles, medieval ridge fortresses, and high-altitude sanctuaries rarely covered in mainstream travel directories.
            </p>
          </div>
          <button class="btn btn-secondary" id="home-lesser-known-btn">Filter All Hidden Sites →</button>
        </div>
        <div class="cards-grid">
          ${lesserKnownLocations.map((loc) => renderHeritageCard(loc)).join('')}
        </div>
      </div>
    </section>

    <!-- 6. FEATURED 3D HERITAGE MODELS -->
    <section class="section section-dark">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow" style="color:var(--accent-gold);">DIGITAL PRESERVATION STUDIO</span>
            <h2 class="section-title" style="color:#FAF7F2;">Featured 3D Heritage Models (.GLB)</h2>
            <p style="color:#D6CFC2; max-width:660px; margin-top:0.35rem;">
              Inspect structural massing, mortarless stone corbelling, and multi-tiered pagoda roof geometry in interactive 3D with architectural hotspots.
            </p>
          </div>
          <button class="btn btn-primary" data-nav="3d">Open 3D Exploration Studio →</button>
        </div>

        <div class="cards-grid">
          ${state.models3d
            .map(
              (m) => `
            <div style="background:#26221E; border:1px solid rgba(182,139,64,0.4); border-radius:var(--radius-md); padding:1.5rem; display:flex; flex-direction:column; gap:0.85rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge badge-3d">⬢ ${escapeHtml(m.model_format)} BINARY MODEL</span>
                <span style="font-family:var(--font-mono); font-size:0.75rem; color:#D6CFC2;">${escapeHtml(m.district || 'Dadeldhura')}</span>
              </div>
              <h3 style="color:#FAF7F2; font-size:1.35rem;">${escapeHtml(m.title)}</h3>
              <div style="font-size:0.84rem; color:var(--accent-gold); font-family:var(--font-mono);">${escapeHtml(m.subtitle)}</div>
              <p style="font-size:0.88rem; color:#D6CFC2;">${escapeHtml(m.architectural_summary)}</p>
              <div style="background:rgba(0,0,0,0.28); padding:0.65rem; border-radius:var(--radius-sm); font-size:0.8rem; color:#EFE9DE;">
                <strong>Materials:</strong> ${escapeHtml(m.material_breakdown)}
              </div>
              <div style="margin-top:auto; padding-top:0.75rem; display:flex; justify-content:space-between; align-items:center;">
                <span style="font-family:var(--font-mono); font-size:0.72rem; color:#A8A096;">${m.hotspots.length} Structural Hotspots</span>
                <button class="btn btn-primary btn-sm" data-launch-model="${escapeHtml(m.id)}">Launch 3D Viewer →</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- 7. AI HERITAGE GUIDE INTRODUCTION -->
    <section class="section section-alt">
      <div class="container">
        <div class="detail-hero-grid" style="background:var(--bg-ivory); border:2px solid var(--border-strong); border-radius:var(--radius-lg); padding:2.5rem; align-items:center;">
          <div>
            <span class="eyebrow">CONTEXT-GROUNDED HERITAGE INTELLIGENCE</span>
            <h2 class="section-title" style="margin-bottom:0.75rem;">Itihas AI – Your Smart Heritage Guide</h2>
            <p style="color:var(--text-secondary); margin-bottom:1.25rem;">
              Ask questions about architectural styles, dry-stone construction techniques, historical dynasties, or regional itineraries. Grounded strictly in verified platform records—never fabricating undocumented history.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1.5rem;">
              <button class="btn btn-secondary btn-sm" data-ai-prompt="What are the best hidden heritage places to visit in Sudurpashchim?">
                "Best hidden heritage places in Sudurpashchim?"
              </button>
              <button class="btn btn-secondary btn-sm" data-ai-prompt="What traditional materials were used in Ajaymerukot?">
                "What traditional materials were used in Ajaymerukot?"
              </button>
              <button class="btn btn-secondary btn-sm" data-ai-prompt="Recommend historically important places near Darchula.">
                "Important places near Darchula?"
              </button>
              <button class="btn btn-secondary btn-sm" data-ai-prompt="Suggest an architectural heritage exploration route.">
                "Suggest a 1-day heritage route"
              </button>
            </div>
            <button class="btn btn-primary" data-nav="ai-guide">Ask Itihas AI Now →</button>
          </div>

          <div style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.35rem;">
            <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--accent-pine); margin-bottom:0.5rem;">
              ● VERIFIED KNOWLEDGE GROUNDING PREVIEW
            </div>
            <div style="background:var(--bg-ivory); padding:0.9rem; border-radius:var(--radius-sm); font-size:0.86rem; margin-bottom:0.75rem;">
              <strong>User:</strong> What traditional materials were used in Ajaymerukot?
            </div>
            <div style="background:#FFFDF9; border-left:3px solid var(--accent-terracotta); padding:0.9rem; border-radius:var(--radius-sm); font-size:0.85rem;">
              <strong>Itihas AI:</strong> According to <code>[VERIFIED PLATFORM RECORD]</code>, Ajaymerukot utilizes <strong>Metamorphic Quartzite & Fine Sandstone</strong> (<em>Dhunga</em>) stacked in mortarless ashlar courses locked with <strong>Wrought Iron Dowel Clamps</strong> (<em>Falamko Sankal</em>) and <strong>Slate Flagstones</strong>.
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 8. COMMUNITY CONTRIBUTIONS SECTION -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="eyebrow">CITIZEN & ARCHITECTURAL STEWARDSHIP</span>
            <h2 class="section-title">Community Heritage Documentation</h2>
            <p style="color:var(--text-secondary); max-width:680px; margin-top:0.35rem;">
              Help document forgotten stone *Dewals*, historic forts, *Naula* water spouts, and vernacular *Durbars*. Every submission enters our administrator verification queue before appearing on the public exploration map.
            </p>
          </div>
          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            <button class="btn btn-primary" data-nav="contribute">+ Contribute Heritage Location</button>
            <button class="btn btn-secondary" data-nav="admin">Admin Verification Queue (${s.pending_submissions})</button>
          </div>
        </div>

        <div class="cards-grid">
          ${state.contributions
            .slice(0, 3)
            .map(
              (c) => `
            <div style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.25rem; display:flex; flex-direction:column; gap:0.55rem;">
              <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge ${c.status === 'APPROVED' ? 'badge-verified' : 'badge-pending'}">${escapeHtml(c.status)}</span>
                <span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">${escapeHtml(c.district)}</span>
              </div>
              <h3 style="font-size:1.2rem;">${escapeHtml(c.place_name)}</h3>
              <p style="font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(c.historical_description)}</p>
              <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted); margin-top:auto; padding-top:0.5rem; border-top:1px solid var(--border-subtle);">
                Submitted by <strong>${escapeHtml(c.contributor_name)}</strong> · ${escapeHtml(c.municipality)}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW B: EXPLORE PAGE – INTERACTIVE HERITAGE MAP & FILTER SYSTEM
// ============================================================================
function renderExploreView() {
  const districts = ['ALL', ...new Set(state.regions.map((r) => r.district))];
  const filteredRegions =
    state.filters.district === 'ALL'
      ? state.regions
      : state.regions.filter((r) => r.district === state.filters.district);
  const municipalities = ['ALL', ...new Set(filteredRegions.map((r) => r.municipality))];
  const selected = state.selectedMapLocation || state.locations[0] || null;

  return `
    <section class="section" style="padding-top:2.25rem;">
      <div class="container">
        <div class="section-header" style="margin-bottom:1.25rem;">
          <div>
            <span class="eyebrow">INTERACTIVE GEOGRAPHICAL ATLAS · SUDURPASHCHIM</span>
            <h1 class="section-title">Explore Verified Heritage Locations</h1>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn ${state.filters.viewMode === 'split' ? 'btn-primary' : 'btn-secondary'} btn-sm" id="toggle-view-split">
              🗺️ Interactive Map + Preview
            </button>
            <button class="btn ${state.filters.viewMode === 'grid' ? 'btn-primary' : 'btn-secondary'} btn-sm" id="toggle-view-grid">
              ⊞ Full Grid View (${state.locations.length})
            </button>
          </div>
        </div>

        <!-- SEARCH & MULTI-FACET FILTER BAR (District, Municipality, Category, Sort, Lesser-Known) -->
        <div class="filter-bar">
          <input
            type="search"
            id="explore-search-input"
            class="input-control"
            placeholder="Search name, district, municipality, dynasty, or material..."
            value="${escapeHtml(state.filters.q)}"
          />
          <select id="explore-district-select" class="select-control" aria-label="Filter by District">
            ${districts
              .map(
                (d) =>
                  `<option value="${escapeHtml(d)}" ${state.filters.district === d ? 'selected' : ''}>${
                    d === 'ALL' ? 'All 9 Districts' : `${escapeHtml(d)} District`
                  }</option>`
              )
              .join('')}
          </select>
          <select id="explore-municipality-select" class="select-control" aria-label="Filter by Municipality">
            ${municipalities
              .map(
                (m) =>
                  `<option value="${escapeHtml(m)}" ${state.filters.municipality === m ? 'selected' : ''}>${
                    m === 'ALL' ? 'All Municipalities' : escapeHtml(m)
                  }</option>`
              )
              .join('')}
          </select>
          <select id="explore-category-select" class="select-control" aria-label="Filter by Heritage Category">
            <option value="ALL" ${state.filters.category === 'ALL' ? 'selected' : ''}>All Categories</option>
            ${state.categories
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.slug)}" ${state.filters.category === c.slug ? 'selected' : ''}>${escapeHtml(
                    c.name
                  )}</option>`
              )
              .join('')}
          </select>
          <select id="explore-sort-select" class="select-control" aria-label="Sort Heritage Sites">
            <option value="featured" ${state.filters.sort === 'featured' ? 'selected' : ''}>Sort: Featured</option>
            <option value="rating" ${state.filters.sort === 'rating' ? 'selected' : ''}>Sort: Highest Rated</option>
            <option value="saves" ${state.filters.sort === 'saves' ? 'selected' : ''}>Sort: Most Saved</option>
            <option value="elevation" ${state.filters.sort === 'elevation' ? 'selected' : ''}>Sort: Elevation</option>
            <option value="recent" ${state.filters.sort === 'recent' ? 'selected' : ''}>Sort: Recent</option>
          </select>
          <label style="display:inline-flex; align-items:center; gap:0.4rem; font-size:0.8rem; font-weight:600; cursor:pointer; white-space:nowrap;">
            <input type="checkbox" id="explore-lesser-checkbox" ${state.filters.lesserKnown ? 'checked' : ''} />
            Hidden Only
          </label>
        </div>

        ${
          state.filters.viewMode === 'split'
            ? `
          <div class="explore-split-layout" style="margin-bottom:2.5rem;">
            <!-- INTERACTIVE SUDURPASHCHIM GEOGRAPHICAL MAP -->
            <div class="map-canvas-panel">
              <div style="padding:0.75rem 1rem; background:#11191F; border-bottom:1px solid rgba(250,247,242,0.15); display:flex; justify-content:space-between; align-items:center; color:#FAF7F2; font-family:var(--font-mono); font-size:0.75rem;">
                <span>SUDURPASHCHIM PROVINCE GEO-MAP · APPROVED MONUMENTS ONLY (${state.locations.length})</span>
                <span>28.7°N–30.1°N · 80.1°E–81.8°E</span>
              </div>

              <svg id="sudurpashchim-interactive-map" viewBox="0 0 700 430" style="width:100%; height:100%; flex:1; background:radial-gradient(circle at 50% 40%, #223542 0%, #142028 100%);">
                <defs>
                  <pattern id="map-grid" width="35" height="35" patternUnits="userSpaceOnUse">
                    <path d="M 35 0 L 0 0 0 35" fill="none" stroke="#8ECAE6" stroke-width="0.35" opacity="0.18"/>
                  </pattern>
                </defs>
                <rect width="700" height="430" fill="url(#map-grid)" />

                <!-- 9 Sudurpashchim District Polygons -->
                ${SUDURPASHCHIM_DISTRICTS_GEO.map((d) => {
                  const isFiltered = state.filters.district === d.name;
                  return `
                    <g class="map-district-group" data-map-district="${d.name}" style="cursor:pointer;">
                      <path
                        d="${d.path}"
                        fill="${isFiltered ? 'rgba(200,90,50,0.32)' : 'rgba(250,247,242,0.07)'}"
                        stroke="${isFiltered ? '#E8A856' : 'rgba(250,247,242,0.35)'}"
                        stroke-width="${isFiltered ? '2.2' : '1.2'}"
                      />
                      <text x="${d.cx}" y="${d.cy}" text-anchor="middle" fill="rgba(250,247,242,0.55)" font-family="monospace" font-size="10" font-weight="bold">
                        ${d.name.toUpperCase()}
                      </text>
                    </g>
                  `;
                }).join('')}

                <!-- River Corridors (Mahakali, Seti, Karnali) -->
                <path d="M130,55 Q115,190 98,375" fill="none" stroke="#4EA8DE" stroke-width="2" stroke-dasharray="4 3" opacity="0.55"/>
                <path d="M355,95 Q310,235 280,385" fill="none" stroke="#4EA8DE" stroke-width="1.8" stroke-dasharray="4 3" opacity="0.45"/>
                <path d="M555,80 Q525,240 465,385" fill="none" stroke="#4EA8DE" stroke-width="2" stroke-dasharray="4 3" opacity="0.55"/>

                <!-- Interactive Heritage Category Markers -->
                ${state.locations
                  .map((loc) => {
                    const pt = latLngToSvg(loc.latitude, loc.longitude);
                    const isSelected = selected && selected.slug === loc.slug;
                    return `
                      <g class="map-marker-pin" data-marker-slug="${escapeHtml(loc.slug)}" transform="translate(${pt.x}, ${pt.y})" style="cursor:pointer;">
                        ${
                          isSelected
                            ? `<circle r="18" fill="${loc.marker_color}" opacity="0.32">
                                 <animate attributeName="r" values="13;22;13" dur="2s" repeatCount="indefinite"/>
                               </circle>`
                            : ''
                        }
                        <circle r="${isSelected ? 10 : 8}" fill="${loc.marker_color}" stroke="#FAF7F2" stroke-width="2.2" />
                        <text y="-13" text-anchor="middle" fill="#FAF7F2" font-family="sans-serif" font-size="${isSelected ? '11' : '9.5'}" font-weight="bold" style="text-shadow: 0 1px 4px #000;">
                          ${escapeHtml(loc.name.split(' ')[0])}
                        </text>
                      </g>
                    `;
                  })
                  .join('')}
              </svg>

              <!-- Map Legend -->
              <div style="padding:0.65rem 1rem; background:#11191F; border-top:1px solid rgba(250,247,242,0.15); display:flex; flex-wrap:wrap; gap:1rem; font-size:0.75rem; color:#D6CFC2;">
                ${state.categories
                  .map(
                    (c) => `
                  <span style="display:inline-flex; align-items:center; gap:0.35rem;">
                    <span style="width:10px; height:10px; border-radius:50%; background:${c.marker_color}; display:inline-block; border:1px solid #fff;"></span>
                    ${escapeHtml(c.name)}
                  </span>
                `
                  )
                  .join('')}
              </div>
            </div>

            <!-- DETAILED LOCATION PREVIEW DRAWER -->
            <aside class="map-preview-drawer" aria-label="Selected Heritage Location Preview">
              ${
                selected
                  ? `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="badge badge-verified">✓ APPROVED HERITAGE RECORD</span>
                  <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);">
                    ${selected.latitude.toFixed(4)}°N, ${selected.longitude.toFixed(4)}°E
                  </span>
                </div>
                <img src="${escapeHtml(selected.primary_image_url)}" alt="${escapeHtml(selected.name)}" style="width:100%; border-radius:var(--radius-sm); border:1px solid var(--border-subtle);" />
                <div>
                  <span class="badge badge-category" style="margin-bottom:0.4rem;">${escapeHtml(selected.category_name)}</span>
                  <h2 style="font-size:1.55rem;">${escapeHtml(selected.name)}</h2>
                  <div style="font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(selected.nepali_name)}</div>
                </div>
                <div style="font-family:var(--font-mono); font-size:0.78rem; background:var(--bg-sandstone); padding:0.65rem; border-radius:var(--radius-sm);">
                  <div><strong>District:</strong> ${escapeHtml(selected.district)} (${escapeHtml(selected.municipality)})</div>
                  <div><strong>Elevation:</strong> ${selected.elevation_m}m ASL · <strong>Tier:</strong> ${escapeHtml(selected.historical_importance_tier)}</div>
                  <div><strong>Era:</strong> ${escapeHtml(selected.estimated_era || 'Information not yet documented')}</div>
                </div>
                <p style="font-size:0.9rem; color:var(--text-secondary);">${escapeHtml(selected.short_description)}</p>
                <div class="card-arch-pill">
                  <strong>Architectural Significance:</strong> ${escapeHtml(selected.architectural_style || 'Information not yet documented')}
                </div>
                <div style="display:flex; gap:0.65rem; margin-top:auto;">
                  <button class="btn btn-primary" style="flex:1;" data-open-detail="${escapeHtml(selected.slug)}">
                    View Complete Heritage Profile →
                  </button>
                  ${
                    selected.has_3d_model
                      ? `<button class="btn btn-secondary" data-open-3d="${escapeHtml(selected.slug)}">⬢ 3D</button>`
                      : ''
                  }
                </div>
              `
                  : `<p>No matching approved heritage locations found. Try clearing your search filters.</p>`
              }
            </aside>
          </div>
        `
            : ''
        }

        <!-- SYNCHRONIZED HERITAGE DIRECTORY GRID -->
        <h3 style="margin-bottom:1rem; font-size:1.35rem;">
          Showing ${state.locations.length} Verified Heritage Monument${state.locations.length === 1 ? '' : 's'}
        </h3>
        <div class="cards-grid">
          ${state.locations.map((loc) => renderHeritageCard(loc)).join('')}
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW C & D: HERITAGE DETAIL PROFILE + 13-POINT ARCHITECTURAL DOCUMENTATION
// ============================================================================
function renderSpecCell(label, value, slug) {
  if (!value || String(value).trim() === '') {
    return `
      <div class="arch-spec-cell">
        <div class="arch-spec-label">${escapeHtml(label)}</div>
        <div class="undocumented-notice">
          <span>⚠️ Information not yet documented</span>
          <button class="btn btn-secondary btn-sm" data-contribute-for="${escapeHtml(slug)}">+ Contribute</button>
        </div>
      </div>
    `;
  }
  return `
    <div class="arch-spec-cell">
      <div class="arch-spec-label">${escapeHtml(label)}</div>
      <div style="font-size:0.9rem; color:var(--text-primary);">${escapeHtml(value)}</div>
    </div>
  `;
}

function renderHeritageDetailView(detail) {
  if (!detail) {
    return `<div class="container section"><p>Loading heritage profile...</p></div>`;
  }
  const h = detail.history || {};
  const a = detail.architecture || {};
  const mats = a.materials || [];
  const techs = a.techniques || [];

  return `
    <article class="section" style="padding-top:2rem;">
      <div class="container">
        <!-- Breadcrumb & Actions -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
          <button class="btn btn-secondary btn-sm" data-nav="explore">← Back to Interactive Map</button>
          <div style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap;">
            <span class="badge badge-verified">✓ VERIFIED PLATFORM RECORD</span>
            <button class="btn btn-secondary btn-sm" id="detail-fav-btn" data-fav-slug="${escapeHtml(detail.slug)}">
              ♥ Save Favorite (${detail.favorite_count})
            </button>
            <button class="btn btn-primary btn-sm" data-ai-prompt="What is the architectural importance and construction material of ${escapeHtml(detail.name)}?">
              ✨ Ask Itihas AI About This Site
            </button>
          </div>
        </div>

        <!-- 1. OVERVIEW HERO HEADER -->
        <div class="detail-hero-grid" style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-lg); padding:2rem; margin-bottom:2.5rem;">
          <div>
            <div style="display:flex; gap:0.5rem; align-items:center; margin-bottom:0.65rem; flex-wrap:wrap;">
              <span class="badge badge-category">${escapeHtml(detail.category_name)}</span>
              <span class="badge" style="background:var(--bg-ivory); border:1px solid var(--border-strong);">
                ${escapeHtml(detail.historical_importance_tier)} IMPORTANCE
              </span>
            </div>
            <h1 style="font-size:clamp(2rem, 3.5vw, 2.85rem); margin-bottom:0.25rem;">${escapeHtml(detail.name)}</h1>
            <div style="font-size:1.15rem; color:var(--text-secondary); margin-bottom:1rem;">${escapeHtml(detail.nepali_name)}</div>
            <p style="font-size:1rem; color:var(--text-primary); margin-bottom:1.25rem;">${escapeHtml(detail.short_description)}</p>

            <div class="grid-2-col" style="gap:0.75rem; font-family:var(--font-mono); font-size:0.78rem; background:var(--bg-ivory); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle);">
              <div><strong>Province:</strong> ${escapeHtml(detail.province)}</div>
              <div><strong>District:</strong> ${escapeHtml(detail.district)}</div>
              <div><strong>Municipality:</strong> ${escapeHtml(detail.municipality)}</div>
              <div><strong>Coordinates:</strong> ${detail.latitude.toFixed(4)}°N, ${detail.longitude.toFixed(4)}°E</div>
              <div><strong>Elevation:</strong> ${detail.elevation_m}m ASL</div>
              <div><strong>Estimated Era:</strong> ${escapeHtml(h.estimated_era || 'Information not yet documented')}</div>
            </div>
          </div>

          <div>
            <img src="${escapeHtml(detail.primary_image_url)}" alt="${escapeHtml(detail.name)}" style="width:100%; border-radius:var(--radius-md); border:1px solid var(--border-strong); margin-bottom:0.75rem;" />
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
              <span style="font-size:0.78rem; color:var(--text-secondary);">
                ⭐ Community Rating: <strong>${detail.average_rating ?? 'Unrated'}/5</strong> (${detail.rating_count} verified ratings)
              </span>
              ${
                detail.models_3d && detail.models_3d.length > 0
                  ? `<button class="btn btn-primary btn-sm" data-open-3d="${escapeHtml(detail.slug)}">⬢ Open Interactive 3D Model</button>`
                  : `<button class="btn btn-secondary btn-sm" data-contribute-for="${escapeHtml(detail.slug)}">+ Contribute 3D Scan / Drawing</button>`
              }
            </div>
          </div>
        </div>

        <!-- 2, 3, 4. HISTORICAL, REGIONAL & CULTURAL SIGNIFICANCE -->
        <div style="margin-bottom:2.75rem;">
          <span class="eyebrow">SECTIONS 02 – 04 · HISTORICAL & CULTURAL MONOGRAPH</span>
          <h2 class="section-title" style="margin-bottom:1.25rem;">Historical, Regional & Cultural Context</h2>
          <div class="arch-matrix-grid">
            ${renderSpecCell('2. Historical Background', h.historical_background, detail.slug)}
            ${renderSpecCell('3. Regional Significance', h.regional_significance, detail.slug)}
            ${renderSpecCell('4. Cultural Significance & Living Traditions', h.cultural_significance, detail.slug)}
            ${renderSpecCell('Ruling Dynasty / Patronage', h.ruling_dynasty, detail.slug)}
            ${renderSpecCell('Key Festivals & Rituals (Jatras)', h.key_festivals, detail.slug)}
            ${renderSpecCell('Verified Archival & Epigraphic Sources', h.source_attributions, detail.slug)}
          </div>
        </div>

        <!-- 5, 6, 7, 8, 9. DEDICATED ARCHITECTURAL & CONSTRUCTION DOCUMENTATION MATRIX -->
        <div style="background:var(--bg-sandstone); border:2px solid var(--border-strong); border-radius:var(--radius-lg); padding:2rem; margin-bottom:2.75rem;">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:1rem; margin-bottom:1.5rem;">
            <div>
              <span class="eyebrow">SECTIONS 05 – 09 · ARCHITECTURAL & STRUCTURAL DOCUMENTATION</span>
              <h2 class="section-title">Architectural, Material & Conservation Specifications</h2>
              <p style="font-size:0.9rem; color:var(--text-secondary);">
                Where field measurements are unavailable, we explicitly display "Information not yet documented" rather than inventing architectural facts.
              </p>
            </div>
            <button class="btn btn-primary btn-sm" data-contribute-for="${escapeHtml(detail.slug)}">
              + Contribute Missing Architectural Data
            </button>
          </div>

          <div class="arch-matrix-grid" style="margin-bottom:1.75rem;">
            ${renderSpecCell('Architectural Style', a.architectural_style, detail.slug)}
            ${renderSpecCell('Building Typology', a.building_typology, detail.slug)}
            ${renderSpecCell('Structural System', a.structural_system, detail.slug)}
            ${renderSpecCell('Foundation System', a.foundation_system, detail.slug)}
            ${renderSpecCell('Wall Construction', a.wall_construction, detail.slug)}
            ${renderSpecCell('Roof Construction', a.roof_construction, detail.slug)}
            ${renderSpecCell('Flooring System', a.flooring_system, detail.slug)}
            ${renderSpecCell('Doors & Windows (Joinery)', a.doors_and_windows, detail.slug)}
            ${renderSpecCell('8. Structural & Spatial Characteristics', a.structural_spatial_characteristics, detail.slug)}
            ${renderSpecCell('Traditional Craftsmanship', a.traditional_craftsmanship, detail.slug)}
            ${renderSpecCell('Ornamentation & Detailing', a.ornamentation_detailing, detail.slug)}
            ${renderSpecCell('9. Conservation Condition & Challenges', a.conservation_condition, detail.slug)}
            ${renderSpecCell('Restoration & Preservation Requirements', a.restoration_requirements, detail.slug)}
          </div>

          <!-- 6 & 7. TRADITIONAL MATERIALS & CONSTRUCTION TECHNIQUES -->
          <div class="grid-2-col">
            <div style="background:var(--bg-ivory); padding:1.25rem; border-radius:var(--radius-md); border:1px solid var(--border-subtle);">
              <h3 style="font-size:1.2rem; margin-bottom:0.75rem;">7. Traditional Construction Materials</h3>
              ${
                mats.length > 0
                  ? mats
                      .map(
                        (m) => `
                    <div style="padding:0.65rem 0; border-bottom:1px solid var(--border-subtle); font-size:0.88rem;">
                      <strong>${escapeHtml(m.material_name)}</strong> <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent-terracotta);">(${escapeHtml(m.local_name || 'Local')})</span>
                      <div style="color:var(--text-secondary);">${escapeHtml(m.structural_role)}</div>
                    </div>
                  `
                      )
                      .join('')
                  : `<div class="undocumented-notice"><span>⚠️ Material petrography not yet documented</span></div>`
              }
            </div>

            <div style="background:var(--bg-ivory); padding:1.25rem; border-radius:var(--radius-md); border:1px solid var(--border-subtle);">
              <h3 style="font-size:1.2rem; margin-bottom:0.75rem;">6. Construction Techniques & Seismic Resilience</h3>
              ${
                techs.length > 0
                  ? techs
                      .map(
                        (t) => `
                    <div style="padding:0.65rem 0; border-bottom:1px solid var(--border-subtle); font-size:0.88rem;">
                      <strong>${escapeHtml(t.technique_name)}</strong>
                      <div style="color:var(--text-secondary); margin:0.2rem 0;">${escapeHtml(t.description)}</div>
                      <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--accent-pine);">Seismic Note: ${escapeHtml(t.seismic_resilience_note || 'N/A')}</div>
                    </div>
                  `
                      )
                      .join('')
                  : `<div class="undocumented-notice"><span>⚠️ Structural technique analysis not yet documented</span></div>`
              }
            </div>
          </div>
        </div>

        <!-- 10 & 13. PHOTOGRAPHIC / MEASURED DRAWING GALLERY & 3D MODEL AVAILABILITY -->
        <div class="detail-hero-grid" style="margin-bottom:2.75rem;">
          <div>
            <span class="eyebrow">SECTION 10 · VISUAL & MEASURED DOCUMENTATION</span>
            <h2 class="section-title" style="margin-bottom:1rem;">Photographic & Measured Drawing Gallery</h2>
            <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:1rem;">
              ${(detail.images || [])
                .map(
                  (img) => `
                <figure style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); overflow:hidden;">
                  <img src="${escapeHtml(img.image_url)}" alt="${escapeHtml(img.caption)}" style="width:100%; display:block;" />
                  <figcaption style="padding:0.75rem; font-size:0.82rem;">
                    <span class="badge badge-category" style="margin-bottom:0.35rem;">${escapeHtml(img.image_type)}</span>
                    <div><strong>${escapeHtml(img.caption)}</strong></div>
                    <div style="font-family:var(--font-mono); font-size:0.7rem; color:var(--text-muted);">Source: ${escapeHtml(img.attribution)}</div>
                  </figcaption>
                </figure>
              `
                )
                .join('')}
            </div>
          </div>

          <div>
            <span class="eyebrow">SECTIONS 11 & 13 · 3D & GEOSPATIAL</span>
            <h2 class="section-title" style="margin-bottom:1rem;">3D Model & Location Coordinates</h2>
            <div style="background:var(--bg-charcoal); color:#FAF7F2; padding:1.5rem; border-radius:var(--radius-md); border:1px solid var(--accent-gold); margin-bottom:1rem;">
              ${
                detail.models_3d && detail.models_3d.length > 0
                  ? `
                <span class="badge badge-3d" style="margin-bottom:0.5rem;">⬢ GLB 3D MODEL AVAILABLE</span>
                <h3 style="color:#FAF7F2; margin-bottom:0.4rem;">${escapeHtml(detail.models_3d[0].title)}</h3>
                <p style="font-size:0.86rem; color:#D6CFC2; margin-bottom:1rem;">${escapeHtml(detail.models_3d[0].architectural_summary)}</p>
                <button class="btn btn-primary" data-open-3d="${escapeHtml(detail.slug)}">Interact with 3D Model in Studio →</button>
              `
                  : `
                <span class="badge badge-pending" style="margin-bottom:0.5rem;">3D PHOTOGAMMETRY PENDING</span>
                <h3 style="color:#FAF7F2; margin-bottom:0.4rem;">3D Model Not Yet Captured</h3>
                <p style="font-size:0.86rem; color:#D6CFC2; margin-bottom:1rem;">
                  A verified 3D GLB mesh is not yet available for this structure. Explore the architectural documentation above or contribute measured drawings.
                </p>
                <button class="btn btn-outline-light btn-sm" data-contribute-for="${escapeHtml(detail.slug)}">+ Submit 3D / Measured Survey</button>
              `
              }
            </div>

            <div style="background:var(--bg-sandstone); padding:1.25rem; border-radius:var(--radius-md); border:1px solid var(--border-strong); font-family:var(--font-mono); font-size:0.8rem;">
              <div><strong>11. Exact Geolocation:</strong> ${detail.latitude.toFixed(4)}° N, ${detail.longitude.toFixed(4)}° E</div>
              <div><strong>Elevation:</strong> ${detail.elevation_m} meters above sea level</div>
              <div><strong>Administrative Unit:</strong> ${escapeHtml(detail.municipality)}, ${escapeHtml(detail.district)}</div>
            </div>
          </div>
        </div>

        <!-- COMMUNITY REVIEWS & RATINGS SECTION -->
        <div style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.75rem; margin-bottom:2.75rem;">
          <h2 style="font-size:1.5rem; margin-bottom:1rem;">Community Field Reviews & Ratings (${(detail.reviews || []).length})</h2>
          <div class="detail-hero-grid">
            <div style="display:flex; flex-direction:column; gap:0.85rem;">
              ${
                detail.reviews && detail.reviews.length > 0
                  ? detail.reviews
                      .map(
                        (r) => `
                    <div style="background:var(--bg-ivory); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle);">
                      <div style="display:flex; justify-content:space-between; font-size:0.82rem; margin-bottom:0.35rem;">
                        <strong>${escapeHtml(r.reviewer_name)}</strong>
                        <span style="font-family:var(--font-mono); color:var(--accent-terracotta);">★ ${r.score}/5 · Visited ${escapeHtml(r.visit_date)}</span>
                      </div>
                      <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(r.comment)}</p>
                    </div>
                  `
                      )
                      .join('')
                  : `<p style="font-size:0.9rem; color:var(--text-secondary);">No field reviews submitted yet for this location.</p>`
              }
            </div>

            <form id="detail-review-form" data-review-slug="${escapeHtml(detail.slug)}" style="background:var(--bg-ivory); padding:1.25rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.75rem;">
              <h3 style="font-size:1.1rem;">Submit Field Observation & Rating</h3>
              <input type="text" name="reviewer_name" class="input-control" value="${escapeHtml(state.user.name)}" placeholder="Your Name" required />
              <select name="score" class="select-control">
                <option value="5">★★★★★ (5/5 – Extraordinary Heritage Site)</option>
                <option value="4">★★★★☆ (4/5 – Significant Historical Site)</option>
                <option value="3">★★★☆☆ (3/5 – Needs Conservation Attention)</option>
              </select>
              <textarea name="comment" class="textarea-control" rows="3" placeholder="Share architectural observations, trail conditions, or historical notes..." required></textarea>
              <button type="submit" class="btn btn-primary btn-sm">Publish Verified Review</button>
            </form>
          </div>
        </div>

        <!-- 12. RELATED HERITAGE LOCATIONS -->
        ${
          detail.related_locations && detail.related_locations.length > 0
            ? `
          <div>
            <span class="eyebrow">SECTION 12 · CORRIDOR CONTINUATION</span>
            <h2 class="section-title" style="margin-bottom:1.25rem;">Related Heritage Locations in ${escapeHtml(detail.district)} & Typology</h2>
            <div class="cards-grid">
              ${detail.related_locations.map((loc) => renderHeritageCard(loc)).join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>
    </article>
  `;
}

// ============================================================================
// VIEW E: 3D HERITAGE EXPLORATION STUDIO (REAL .GLB BINARY PARSER + 3D VIEWER)
// ============================================================================
function render3DStudioView() {
  const m = state.selected3DModel || state.models3d[0];
  if (!m) {
    return `<div class="container section"><p>No 3D models available.</p></div>`;
  }

  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div class="section-header" style="margin-bottom:1.5rem;">
          <div>
            <span class="eyebrow">DIGITAL ARCHITECTURAL CONSERVATION · GLB / glTF 2.0</span>
            <h1 class="section-title">3D Heritage Exploration Studio</h1>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            ${state.models3d
              .map(
                (item) => `
              <button class="btn ${item.id === m.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-select-3d="${escapeHtml(item.id)}">
                ⬢ ${escapeHtml(item.title.split('–')[0].trim())}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="studio-3d-layout">
          <div class="webgl-stage" id="webgl-stage-container">
            <div style="padding:0.85rem 1.15rem; background:rgba(0,0,0,0.55); border-bottom:1px solid rgba(182,139,64,0.35); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem; color:#FAF7F2; font-family:var(--font-mono); font-size:0.75rem;">
              <span id="glb-loader-status">● LOADING BINARY GLB: ${escapeHtml(m.model_url)} ...</span>
              <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                <button class="btn btn-outline-light btn-sm" data-3d-mode="solid">Solid Stone</button>
                <button class="btn btn-outline-light btn-sm" data-3d-mode="wireframe">Wireframe Mesh</button>
                <button class="btn btn-outline-light btn-sm" id="btn-3d-reset">Reset Orbit</button>
                <button class="btn btn-outline-light btn-sm" id="btn-3d-fullscreen">⛶ Fullscreen</button>
              </div>
            </div>

            <canvas id="heritage-3d-canvas" class="webgl-canvas" width="820" height="450"></canvas>

            <div style="padding:0.85rem 1.15rem; background:rgba(0,0,0,0.65); border-top:1px solid rgba(182,139,64,0.35); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
              <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
                <span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--accent-gold); align-self:center;">HOTSPOTS:</span>
                ${(m.hotspots || [])
                  .map(
                    (hs, idx) => `
                  <button class="btn btn-outline-light btn-sm" data-hotspot-idx="${idx}" style="font-size:0.74rem; padding:0.3rem 0.65rem;">
                    ${idx + 1}. ${escapeHtml(hs.label)}
                  </button>
                `
                  )
                  .join('')}
              </div>
              <span style="font-family:var(--font-mono); font-size:0.72rem; color:#D6CFC2;">
                Drag to Rotate · Scroll to Zoom · Shift+Drag to Pan
              </span>
            </div>
          </div>

          <aside style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.5rem; display:flex; flex-direction:column; gap:1rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge badge-3d">VERIFIED ${escapeHtml(m.model_format)} ASSET</span>
              <span style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted);" id="glb-binary-metrics">
                Binary glTF 2.0
              </span>
            </div>
            <h2 style="font-size:1.5rem;">${escapeHtml(m.title)}</h2>
            <div style="font-family:var(--font-mono); font-size:0.78rem; color:var(--accent-terracotta);">${escapeHtml(m.subtitle)}</div>

            <div id="active-hotspot-card" style="background:var(--bg-ivory); border-left:3px solid var(--accent-terracotta); padding:0.9rem; border-radius:var(--radius-sm); font-size:0.86rem;">
              <strong>Interactive Hotspot Inspector:</strong> Click any structural hotspot button on the 3D stage to inspect its engineering role.
            </div>

            <div>
              <div class="arch-spec-label">Architectural & Structural Analysis</div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(m.architectural_summary)}</p>
            </div>

            <div>
              <div class="arch-spec-label">Construction Material Breakdown</div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(m.material_breakdown)}</p>
            </div>

            <div>
              <div class="arch-spec-label">Historical Context</div>
              <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(m.historical_context)}</p>
            </div>

            <div style="margin-top:auto; padding-top:0.85rem; border-top:1px solid var(--border-subtle); display:flex; gap:0.65rem;">
              <button class="btn btn-primary" style="flex:1;" data-open-detail="${escapeHtml(m.heritage_slug || 'ajaymerukot-palace-fort')}">
                Open Complete Monument Profile →
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

async function initInteractiveGlbViewer(model) {
  const canvas = document.getElementById('heritage-3d-canvas');
  const statusEl = document.getElementById('glb-loader-status');
  const metricsEl = document.getElementById('glb-binary-metrics');
  if (!canvas || !model) return;

  const ctx = canvas.getContext('2d');
  let vertices = [];
  let normals = [];
  let colors = [];
  let triangles = [];

  try {
    const resp = await fetch(model.model_url);
    const buffer = await resp.arrayBuffer();
    const dv = new DataView(buffer);
    const magic = dv.getUint32(0, true);
    const version = dv.getUint32(4, true);
    const totalBytes = dv.getUint32(8, true);

    if (magic !== 0x46546c67) {
      throw new Error('Invalid GLB magic header');
    }

    const jsonLen = dv.getUint32(12, true);
    const jsonBytes = new Uint8Array(buffer, 20, jsonLen);
    const gltf = JSON.parse(new TextDecoder().decode(jsonBytes));

    const binChunkOffset = 20 + jsonLen + 8;
    const bvPos = gltf.bufferViews[0];
    const bvNorm = gltf.bufferViews[1];
    const bvCol = gltf.bufferViews[2];
    const bvIdx = gltf.bufferViews[3];

    const posFloat = new Float32Array(
      buffer,
      binChunkOffset + bvPos.byteOffset,
      bvPos.byteLength / 4
    );
    const normFloat = new Float32Array(
      buffer,
      binChunkOffset + bvNorm.byteOffset,
      bvNorm.byteLength / 4
    );
    const colFloat = new Float32Array(
      buffer,
      binChunkOffset + bvCol.byteOffset,
      bvCol.byteLength / 4
    );
    const idxUint16 = new Uint16Array(
      buffer,
      binChunkOffset + bvIdx.byteOffset,
      bvIdx.byteLength / 2
    );

    for (let i = 0; i < posFloat.length; i += 3) {
      vertices.push([posFloat[i], posFloat[i + 1], posFloat[i + 2]]);
      normals.push([normFloat[i], normFloat[i + 1], normFloat[i + 2]]);
      colors.push([colFloat[i], colFloat[i + 1], colFloat[i + 2]]);
    }
    for (let i = 0; i < idxUint16.length; i += 3) {
      triangles.push([idxUint16[i], idxUint16[i + 1], idxUint16[i + 2]]);
    }

    if (statusEl) {
      statusEl.textContent = `✓ GLB v${version} LOADED (${(totalBytes / 1024).toFixed(1)} KB · ${triangles.length} Triangles)`;
      statusEl.style.color = '#74C69D';
    }
    if (metricsEl) {
      metricsEl.textContent = `${(totalBytes / 1024).toFixed(1)} KB · ${vertices.length} Verts`;
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = `⚠️ GLB Fallback Mode (${err.message})`;
    }
    return;
  }

  let yaw = 0.65;
  let pitch = 0.28;
  let zoom = 72;
  let panX = 0;
  let panY = 95;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let autoRotate = true;

  function projectPoint([x, y, z]) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);

    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;

    const perspective = 420 / (420 + z2 * 35 + 120);
    const sx = canvas.width / 2 + panX + x1 * zoom * perspective;
    const syScreen = canvas.height / 2 + panY - y2 * zoom * perspective;
    return { sx, sy: syScreen, depth: z2 };
  }

  function drawScene() {
    if (!document.body.contains(canvas)) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = 'rgba(182, 139, 64, 0.2)';
    ctx.lineWidth = 1;
    for (let g = -3; g <= 3; g++) {
      const p1 = projectPoint([g, 0, -3]);
      const p2 = projectPoint([g, 0, 3]);
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p2.sx, p2.sy);
      ctx.stroke();

      const p3 = projectPoint([-3, 0, g]);
      const p4 = projectPoint([3, 0, g]);
      ctx.beginPath();
      ctx.moveTo(p3.sx, p3.sy);
      ctx.lineTo(p4.sx, p4.sy);
      ctx.stroke();
    }

    const projectedTris = triangles.map(([i0, i1, i2]) => {
      const p0 = projectPoint(vertices[i0]);
      const p1 = projectPoint(vertices[i1]);
      const p2 = projectPoint(vertices[i2]);
      const avgDepth = (p0.depth + p1.depth + p2.depth) / 3;
      const n = normals[i0] || [0, 1, 0];
      const c = colors[i0] || [0.75, 0.55, 0.4];
      return { p0, p1, p2, avgDepth, n, c };
    });

    projectedTris.sort((a, b) => b.avgDepth - a.avgDepth);

    for (const tri of projectedTris) {
      const light = Math.max(0.38, Math.min(1.15, 0.65 + tri.n[1] * 0.35 + tri.n[2] * 0.2));
      const r = Math.min(255, Math.round(tri.c[0] * 255 * light));
      const g = Math.min(255, Math.round(tri.c[1] * 255 * light));
      const b = Math.min(255, Math.round(tri.c[2] * 255 * light));

      ctx.beginPath();
      ctx.moveTo(tri.p0.sx, tri.p0.sy);
      ctx.lineTo(tri.p1.sx, tri.p1.sy);
      ctx.lineTo(tri.p2.sx, tri.p2.sy);
      ctx.closePath();

      if (state.renderMode3D === 'wireframe') {
        ctx.strokeStyle = '#E8A856';
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else {
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(28, 25, 23, 0.35)';
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }

    (model.hotspots || []).forEach((hs, idx) => {
      const pt = projectPoint(hs.position);
      ctx.fillStyle = '#C85A32';
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FAF7F2';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#FAF7F2';
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(idx + 1), pt.sx, pt.sy + 3.5);
    });

    if (autoRotate && !isDragging) {
      yaw += 0.0045;
    }
    requestAnimationFrame(drawScene);
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    autoRotate = false;
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    if (e.shiftKey) {
      panX += dx;
      panY += dy;
    } else {
      yaw += dx * 0.01;
      pitch = Math.max(-0.6, Math.min(1.1, pitch + dy * 0.01));
    }
  });
  window.addEventListener('pointerup', () => {
    isDragging = false;
  });
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      zoom = Math.max(35, Math.min(145, zoom - e.deltaY * 0.05));
    },
    { passive: false }
  );

  document.getElementById('btn-3d-reset')?.addEventListener('click', () => {
    yaw = 0.65;
    pitch = 0.28;
    zoom = 72;
    panX = 0;
    panY = 95;
    autoRotate = true;
  });

  const fsBtn = document.getElementById('btn-3d-fullscreen');
  const stageEl = document.getElementById('webgl-stage-container');
  if (fsBtn && stageEl) {
    fsBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        stageEl.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });
  }

  drawScene();
}

// ============================================================================
// VIEW F: ITIHAS AI – SMART HERITAGE GUIDE
// ============================================================================
function renderAIGuideView() {
  const sampleQuestions = [
    'What are the best hidden heritage places to visit in Sudurpashchim?',
    'Recommend historically important places near Darchula.',
    'Which heritage destinations are most popular among visitors?',
    'What traditional materials were used in Ajaymerukot?',
    'Suggest an architectural heritage exploration route.',
    'What is the architectural importance of Panchadewal in Achham?'
  ];

  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div class="section-header" style="margin-bottom:1.5rem;">
          <div>
            <span class="eyebrow">GROUNDED HERITAGE INTELLIGENCE · ANTI-HALLUCINATION RAG</span>
            <h1 class="section-title">Itihas AI – Your Smart Heritage Guide</h1>
          </div>
          <span class="badge badge-verified">✓ GROUNDED ON ${state.locations.length} VERIFIED RECORDS</span>
        </div>

        <div class="ai-chat-container">
          <aside style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.35rem; display:flex; flex-direction:column; gap:1rem;">
            <h3 style="font-size:1.2rem;">Explore Curated Prompts</h3>
            <div style="display:flex; flex-direction:column; gap:0.55rem;">
              ${sampleQuestions
                .map(
                  (q) => `
                <button class="btn btn-secondary btn-sm" data-ai-prompt="${escapeHtml(q)}" style="justify-content:flex-start; text-align:left;">
                  💬 ${escapeHtml(q)}
                </button>
              `
                )
                .join('')}
            </div>

            <div style="margin-top:auto; background:var(--bg-ivory); padding:1rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle); font-size:0.8rem; color:var(--text-secondary);">
              <strong style="color:var(--accent-pine);">Verification Rules:</strong>
              <ul style="padding-left:1.1rem; margin-top:0.35rem;">
                <li>Uses approved heritage records as primary knowledge.</li>
                <li>Explicitly flags undocumented fields rather than inventing facts.</li>
                <li>Distinguishes verified data from pending community submissions.</li>
              </ul>
            </div>
          </aside>

          <div class="ai-messages-box">
            <div class="ai-messages-scroll" id="ai-messages-scroll">
              ${state.aiMessages
                .map(
                  (m) => `
                <div class="chat-bubble ${m.sender === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}">
                  <div>${m.sender === 'user' ? escapeHtml(m.text) : formatMarkdownLite(m.text)}</div>
                  ${
                    m.refs && m.refs.length > 0
                      ? `<div style="margin-top:0.75rem; padding-top:0.5rem; border-top:1px solid var(--border-subtle); display:flex; flex-wrap:wrap; gap:0.4rem;">
                          ${m.refs
                            .map(
                              (r) => `
                            <button class="btn btn-secondary btn-sm" data-open-detail="${escapeHtml(r.slug)}" style="font-size:0.72rem; padding:0.25rem 0.6rem;">
                              🏛️ ${escapeHtml(r.name)} (${escapeHtml(r.district)}) →
                            </button>
                          `
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
              `
                )
                .join('')}
            </div>

            <form id="ai-chat-form" style="padding:1rem; border-top:1px solid var(--border-strong); background:var(--bg-sandstone); display:flex; gap:0.65rem;">
              <input
                type="text"
                id="ai-chat-input"
                class="input-control"
                placeholder="Ask Itihas AI about Sudurpashchim heritage, materials, Dewals, or travel itineraries..."
                required
              />
              <button type="submit" class="btn btn-primary">Ask Itihas AI →</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW G: COMMUNITY CONTRIBUTION SYSTEM (WITH IMAGE & SIZE VALIDATION)
// ============================================================================
function renderContributeView() {
  const districts = [...new Set(state.regions.map((r) => r.district))];

  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div class="section-header" style="margin-bottom:1.5rem;">
          <div>
            <span class="eyebrow">COMMUNITY HERITAGE DOCUMENTATION WORKFLOW</span>
            <h1 class="section-title">Contribute Undocumented Heritage</h1>
            <p style="color:var(--text-secondary); max-width:680px; margin-top:0.35rem;">
              Submit undocumented heritage locations, architectural measurements, or historical records. All submissions are saved with status <code>PENDING_VERIFICATION</code> until approved by an administrator.
            </p>
          </div>
        </div>

        <div class="admin-split-grid">
          <form id="contribute-heritage-form" style="background:var(--bg-sandstone); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:2rem; display:flex; flex-direction:column; gap:1rem;">
            <div id="contrib-feedback-banner" style="display:none;"></div>

            <div class="grid-2-col">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Heritage / Place Name *</label>
                <input type="text" name="place_name" class="input-control" placeholder="e.g. Dehimandau Ninglashaini Shrine" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Heritage Category *</label>
                <select name="category_slug" class="select-control" required>
                  ${state.categories
                    .map((c) => `<option value="${escapeHtml(c.slug)}">${escapeHtml(c.name)}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid-3-col">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Province *</label>
                <input type="text" name="province" class="input-control" value="Sudurpashchim Province" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">District *</label>
                <select name="district" class="select-control" required>
                  ${districts.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Municipality / Rural Mun. *</label>
                <input type="text" name="municipality" class="input-control" placeholder="e.g. Dasharathchand Municipality" required />
              </div>
            </div>

            <div class="grid-2-col">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Latitude (°N) *</label>
                <input type="number" step="0.0001" name="latitude" class="input-control" value="29.3250" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Longitude (°E) *</label>
                <input type="number" step="0.0001" name="longitude" class="input-control" value="80.5420" required />
              </div>
            </div>

            <div>
              <label style="font-size:0.82rem; font-weight:600;">Historical Description *</label>
              <textarea name="historical_description" class="textarea-control" rows="3" placeholder="Provide known historical origin, inscriptions, royal patronage, or oral history..." required></textarea>
            </div>

            <div>
              <label style="font-size:0.82rem; font-weight:600;">Cultural Importance *</label>
              <textarea name="cultural_importance" class="textarea-control" rows="2" placeholder="Describe associated Jatras, rituals, community stewardship, or spiritual significance..." required></textarea>
            </div>

            <div class="grid-2-col">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Architectural Importance (If Known)</label>
                <textarea name="architectural_importance" class="textarea-control" rows="2" placeholder="Style, roof tiers, stone carvings, or spatial layout..."></textarea>
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Construction Materials & Techniques (If Known)</label>
                <textarea name="construction_materials_techniques" class="textarea-control" rows="2" placeholder="e.g. Dry-stone ashlar, Sal timber struts, copper or slate roofing..."></textarea>
              </div>
            </div>

            <!-- PHOTOGRAPH & MEASURED DRAWING UPLOAD WITH VALIDATION -->
            <div style="background:var(--bg-ivory); padding:1rem; border-radius:var(--radius-sm); border:1px dashed var(--border-strong);">
              <label style="font-size:0.82rem; font-weight:600; display:block; margin-bottom:0.35rem;">
                Upload Heritage Photograph / Measured Drawing (.JPG, .PNG, .WEBP, .SVG — Max 2.00 MB)
              </label>
              <input type="file" id="contrib-image-file" accept=".jpg,.jpeg,.png,.webp,.svg" class="input-control" />
              <div id="contrib-image-validation-msg" style="font-family:var(--font-mono); font-size:0.74rem; color:var(--text-muted); margin-top:0.35rem;">
                Select an architectural photograph or measured drawing to validate format and size (≤ 2.00 MB).
              </div>
            </div>

            <div class="grid-2-col">
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Contributor Name *</label>
                <input type="text" name="contributor_name" class="input-control" value="${escapeHtml(state.user.name)}" required />
              </div>
              <div>
                <label style="font-size:0.82rem; font-weight:600;">Supporting Evidence / Archival References</label>
                <input type="text" name="references_evidence" class="input-control" placeholder="e.g. DoA Survey, Local Inscription, Elder Interview" />
              </div>
            </div>

            <button type="submit" class="btn btn-primary" style="align-self:flex-start;">
              Submit Heritage Documentation for Verification →
            </button>
          </form>

          <!-- LIVE SUBMISSION TRACKER -->
          <aside style="display:flex; flex-direction:column; gap:1rem;">
            <div style="background:var(--bg-ivory); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.35rem;">
              <h3 style="font-size:1.25rem; margin-bottom:0.5rem;">Submission Status Tracker</h3>
              <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:1rem;">
                Track real-time verification states across community submissions:
              </p>
              <div style="display:flex; flex-direction:column; gap:0.75rem;">
                ${state.contributions
                  .map(
                    (c) => `
                  <div style="background:var(--bg-sandstone); padding:0.9rem; border-radius:var(--radius-sm); border:1px solid var(--border-subtle);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.3rem;">
                      <strong>${escapeHtml(c.place_name)}</strong>
                      <span class="badge ${c.status === 'APPROVED' ? 'badge-verified' : 'badge-pending'}">${escapeHtml(c.status)}</span>
                    </div>
                    <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">
                      ${escapeHtml(c.district)} · ${escapeHtml(c.municipality)} · By ${escapeHtml(c.contributor_name)}
                    </div>
                    ${
                      c.admin_feedback
                        ? `<div style="margin-top:0.4rem; font-size:0.78rem; color:var(--accent-pine);"><strong>Admin Review:</strong> ${escapeHtml(c.admin_feedback)}</div>`
                        : ''
                    }
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW H: ADMIN DASHBOARD & VERIFICATION SYSTEM
// ============================================================================
function renderAdminView() {
  const pending = state.contributions.filter((c) => c.status === 'PENDING_VERIFICATION');

  return `
    <section class="section" style="padding-top:2rem;">
      <div class="container">
        <div class="section-header" style="margin-bottom:1.5rem;">
          <div>
            <span class="eyebrow">PROTECTED ADMINISTRATOR MODERATION CONSOLE</span>
            <h1 class="section-title">Heritage Verification & Governance Dashboard</h1>
            <p style="color:var(--text-secondary);">
              Authenticated as <strong>Ar. Prakash Saud (Lead Conservation Administrator)</strong>. Approved submissions immediately publish to the live Sudurpashchim Exploration Map.
            </p>
          </div>
          <span class="badge badge-pending" style="font-size:0.85rem; padding:0.45rem 0.9rem;">
            ${pending.length} Pending Verification
          </span>
        </div>

        <div class="admin-split-grid">
          <div style="display:flex; flex-direction:column; gap:1.25rem;">
            <h3 style="font-size:1.3rem;">Pending Community Submissions (${pending.length})</h3>
            ${
              pending.length > 0
                ? pending
                    .map(
                      (c) => `
                  <div style="background:var(--bg-sandstone); border:2px solid var(--border-strong); border-radius:var(--radius-md); padding:1.5rem; display:flex; flex-direction:column; gap:0.75rem;">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                      <span class="badge badge-pending">${escapeHtml(c.status)}</span>
                      <span style="font-family:var(--font-mono); font-size:0.75rem;">
                        📍 ${c.latitude.toFixed(4)}°N, ${c.longitude.toFixed(4)}°E · ${escapeHtml(c.district)}
                      </span>
                    </div>
                    <h3 style="font-size:1.4rem;">${escapeHtml(c.place_name)}</h3>
                    <div style="font-family:var(--font-mono); font-size:0.76rem; color:var(--text-secondary);">
                      Municipality: ${escapeHtml(c.municipality)} · Category: ${escapeHtml(c.category_slug)} · Contributor: ${escapeHtml(c.contributor_name)}
                    </div>
                    <p style="font-size:0.9rem;"><strong>Historical Description:</strong> ${escapeHtml(c.historical_description)}</p>
                    <p style="font-size:0.9rem;"><strong>Cultural Importance:</strong> ${escapeHtml(c.cultural_importance)}</p>
                    <p style="font-size:0.88rem; color:var(--text-secondary);">
                      <strong>Architecture & Materials:</strong> ${escapeHtml(c.architectural_importance || 'Not specified')} — ${escapeHtml(c.construction_materials_techniques || 'Not specified')}
                    </p>
                    <div style="font-family:var(--font-mono); font-size:0.75rem; background:var(--bg-ivory); padding:0.55rem; border-radius:var(--radius-sm);">
                      <strong>Evidence / References:</strong> ${escapeHtml(c.references_evidence || 'Field observation')}
                    </div>

                    <div style="display:flex; gap:0.65rem; flex-wrap:wrap; padding-top:0.5rem;">
                      <button class="btn btn-primary btn-sm" data-admin-action="APPROVED" data-contrib-id="${escapeHtml(c.id)}">
                        ✓ Approve & Publish to Map
                      </button>
                      <button class="btn btn-secondary btn-sm" data-admin-action="MODIFICATION_REQUESTED" data-contrib-id="${escapeHtml(c.id)}">
                        ✎ Request Additional Info
                      </button>
                      <button class="btn btn-secondary btn-sm" data-admin-action="REJECTED" data-contrib-id="${escapeHtml(c.id)}" style="color:#9E2A2B;">
                        ✕ Reject Submission
                      </button>
                    </div>
                  </div>
                `
                    )
                    .join('')
                : `<div style="background:var(--bg-sandstone); padding:2rem; border-radius:var(--radius-md); text-align:center;">
                    All pending community submissions have been reviewed!
                  </div>`
            }
          </div>

          <aside style="background:var(--bg-ivory); border:1px solid var(--border-strong); border-radius:var(--radius-md); padding:1.35rem;">
            <h3 style="font-size:1.25rem; margin-bottom:0.85rem;">Verification Audit Log</h3>
            <div style="display:flex; flex-direction:column; gap:0.75rem;">
              ${state.auditLogs
                .map(
                  (log) => `
                <div style="background:var(--bg-sandstone); padding:0.85rem; border-radius:var(--radius-sm); font-size:0.84rem;">
                  <div style="display:flex; justify-content:space-between; margin-bottom:0.25rem;">
                    <strong>${escapeHtml(log.place_name)}</strong>
                    <span class="badge ${log.action === 'APPROVED' ? 'badge-verified' : 'badge-pending'}">${escapeHtml(log.action)}</span>
                  </div>
                  <p style="color:var(--text-secondary); margin-bottom:0.25rem;">${escapeHtml(log.review_notes)}</p>
                  <div style="font-family:var(--font-mono); font-size:0.7rem; color:var(--text-muted);">
                    By ${escapeHtml(log.admin_name)}
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// VIEW: ABOUT PAGE
// ============================================================================
function renderAboutView() {
  return `
    <section class="section">
      <div class="container">
        <span class="eyebrow">PROJECT VISION & ARCHITECTURAL METHODOLOGY</span>
        <h1 class="section-title" style="margin-bottom:1rem;">About ITIHAS UNCOVERED</h1>
        <p style="font-size:1.08rem; color:var(--text-secondary); max-width:800px; margin-bottom:2rem;">
          ITIHAS UNCOVERED is a Smart Heritage Discovery, Architectural Documentation, 3D Preservation, and AI-Guided Exploration Platform built to safeguard the undocumented and lesser-known heritage of Sudurpashchim Province and all of Nepal.
        </p>

        <div class="cards-grid">
          <div class="heritage-card" style="padding:1.5rem;">
            <h3 style="margin-bottom:0.5rem;">1. Architectural Monograph Rigor</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary);">
              Unlike generic travel templates, every heritage site documents structural systems, foundation stratigraphy, Katyuri dry-stone ashlar corbelling, timber *Tundal* joinery, and conservation challenges.
            </p>
          </div>
          <div class="heritage-card" style="padding:1.5rem;">
            <h3 style="margin-bottom:0.5rem;">2. Zero-Hallucination Integrity</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary);">
              Where historical or structural measurements are not yet verified, our platform and Itihas AI explicitly display "Information not yet documented" and invite community scholars to contribute.
            </p>
          </div>
          <div class="heritage-card" style="padding:1.5rem;">
            <h3 style="margin-bottom:0.5rem;">3. Interactive 3D & Geospatial Tech</h3>
            <p style="font-size:0.9rem; color:var(--text-secondary);">
              Combining a 9-district Sudurpashchim geographical atlas with standards-compliant binary glTF 2.0 (.GLB) 3D models and a 16-table normalized Supabase PostgreSQL architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// MAIN RENDER & EVENT DELEGATION CONTROLLER
// ============================================================================
async function renderApp() {
  const root = document.getElementById('app-root');
  if (!root) return;

  syncHashFromState();

  document.querySelectorAll('.nav-link').forEach((btn) => {
    const navTarget = btn.getAttribute('data-nav');
    btn.classList.toggle('active', navTarget === state.currentView);
  });

  if (state.currentView === 'home') {
    root.innerHTML = renderHomeView();
  } else if (state.currentView === 'explore') {
    root.innerHTML = renderExploreView();
  } else if (state.currentView === 'detail') {
    const res = await fetch(`/api/heritage/${encodeURIComponent(state.selectedSlug)}`);
    const json = await res.json();
    root.innerHTML = renderHeritageDetailView(json.data);
  } else if (state.currentView === '3d') {
    root.innerHTML = render3DStudioView();
    await initInteractiveGlbViewer(state.selected3DModel || state.models3d[0]);
  } else if (state.currentView === 'ai-guide') {
    root.innerHTML = renderAIGuideView();
  } else if (state.currentView === 'contribute') {
    root.innerHTML = renderContributeView();
  } else if (state.currentView === 'admin') {
    root.innerHTML = renderAdminView();
  } else if (state.currentView === 'about') {
    root.innerHTML = renderAboutView();
  }

  bindDynamicViewEvents();
}

async function applyExploreFilters(restoreSearchFocus = false) {
  const params = new URLSearchParams();
  if (state.filters.q) params.set('q', state.filters.q);
  if (state.filters.district && state.filters.district !== 'ALL') {
    params.set('district', state.filters.district);
  }
  if (state.filters.municipality && state.filters.municipality !== 'ALL') {
    params.set('municipality', state.filters.municipality);
  }
  if (state.filters.category && state.filters.category !== 'ALL') {
    params.set('category', state.filters.category);
  }
  if (state.filters.lesserKnown) params.set('lesserKnown', 'true');
  if (state.filters.sort) params.set('sort', state.filters.sort);

  const res = await fetch(`/api/heritage?${params.toString()}`);
  const json = await res.json();
  state.locations = json.data || [];
  if (state.locations.length > 0) {
    state.selectedMapLocation = state.locations[0];
  } else {
    state.selectedMapLocation = null;
  }
  await renderApp();

  if (restoreSearchFocus) {
    const input = document.getElementById('explore-search-input');
    if (input) {
      input.focus();
      const len = input.value.length;
      input.setSelectionRange(len, len);
    }
  }
}

function bindDynamicViewEvents() {
  const hiddenBtn = document.getElementById('hero-discover-hidden-btn');
  const homeLesserBtn = document.getElementById('home-lesser-known-btn');
  [hiddenBtn, homeLesserBtn].forEach((btn) => {
    if (btn) {
      btn.addEventListener('click', async () => {
        state.filters.lesserKnown = true;
        state.currentView = 'explore';
        await applyExploreFilters();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });

  const searchInput = document.getElementById('explore-search-input');
  const distSelect = document.getElementById('explore-district-select');
  const munSelect = document.getElementById('explore-municipality-select');
  const catSelect = document.getElementById('explore-category-select');
  const sortSelect = document.getElementById('explore-sort-select');
  const lesserCheck = document.getElementById('explore-lesser-checkbox');

  if (searchInput) {
    searchInput.addEventListener('input', async (e) => {
      state.filters.q = e.target.value;
      await applyExploreFilters(true);
    });
  }
  if (distSelect) {
    distSelect.addEventListener('change', async (e) => {
      state.filters.district = e.target.value;
      state.filters.municipality = 'ALL';
      await applyExploreFilters();
    });
  }
  if (munSelect) {
    munSelect.addEventListener('change', async (e) => {
      state.filters.municipality = e.target.value;
      await applyExploreFilters();
    });
  }
  if (catSelect) {
    catSelect.addEventListener('change', async (e) => {
      state.filters.category = e.target.value;
      await applyExploreFilters();
    });
  }
  if (sortSelect) {
    sortSelect.addEventListener('change', async (e) => {
      state.filters.sort = e.target.value;
      await applyExploreFilters();
    });
  }
  if (lesserCheck) {
    lesserCheck.addEventListener('change', async (e) => {
      state.filters.lesserKnown = e.target.checked;
      await applyExploreFilters();
    });
  }

  document.getElementById('toggle-view-split')?.addEventListener('click', () => {
    state.filters.viewMode = 'split';
    renderApp();
  });
  document.getElementById('toggle-view-grid')?.addEventListener('click', () => {
    state.filters.viewMode = 'grid';
    renderApp();
  });

  document.querySelectorAll('[data-marker-slug]').forEach((pin) => {
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      const slug = pin.getAttribute('data-marker-slug');
      const found = state.locations.find((l) => l.slug === slug);
      if (found) {
        state.selectedMapLocation = found;
        renderApp();
      }
    });
  });

  document.querySelectorAll('[data-map-district]').forEach((grp) => {
    grp.addEventListener('click', async () => {
      const dist = grp.getAttribute('data-map-district');
      state.filters.district = state.filters.district === dist ? 'ALL' : dist;
      state.filters.municipality = 'ALL';
      await applyExploreFilters();
    });
  });

  document.querySelectorAll('[data-hotspot-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-hotspot-idx'));
      const m = state.selected3DModel || state.models3d[0];
      const hs = m?.hotspots?.[idx];
      const card = document.getElementById('active-hotspot-card');
      if (hs && card) {
        card.innerHTML = `<strong>Hotspot ${idx + 1}: ${escapeHtml(hs.label)}</strong><div style="margin-top:0.25rem; color:var(--text-secondary);">${escapeHtml(hs.detail)}</div>`;
      }
    });
  });

  document.querySelectorAll('[data-3d-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.renderMode3D = btn.getAttribute('data-3d-mode');
    });
  });

  const aiForm = document.getElementById('ai-chat-form');
  if (aiForm) {
    aiForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('ai-chat-input');
      const q = input.value.trim();
      if (!q) return;
      input.value = '';
      await sendQuestionToItihasAI(q);
    });
  }

  // Image file upload validation on Contribute form
  const fileInput = document.getElementById('contrib-image-file');
  const fileMsg = document.getElementById('contrib-image-validation-msg');
  if (fileInput && fileMsg) {
    fileInput.addEventListener('change', async () => {
      const file = fileInput.files?.[0];
      if (!file) {
        state.uploadedImageMeta = null;
        return;
      }
      const res = await fetch('/api/upload/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          mime_type: file.type,
          size_bytes: file.size
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        state.uploadedImageMeta = { invalid: true, message: json.error?.message };
        fileMsg.textContent = `✕ ${json.error?.message || 'Invalid image file'}`;
        fileMsg.style.color = '#9E2A2B';
      } else {
        state.uploadedImageMeta = {
          filename: file.name,
          mime_type: file.type,
          size_bytes: file.size
        };
        fileMsg.textContent = `✓ Verified "${file.name}" (${(file.size / 1024).toFixed(1)} KB <= 2.00 MB limit)`;
        fileMsg.style.color = 'var(--accent-pine)';
      }
    });
  }

  const contribForm = document.getElementById('contribute-heritage-form');
  if (contribForm) {
    contribForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(contribForm);
      const payload = Object.fromEntries(fd.entries());
      if (state.uploadedImageMeta && !state.uploadedImageMeta.invalid) {
        payload.image_file_meta = state.uploadedImageMeta;
      }
      const res = await fetch('/api/contributions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      await fetchInitialData();
      await renderApp();
      const banner = document.getElementById('contrib-feedback-banner');
      if (banner) {
        banner.style.display = 'block';
        banner.className = res.ok ? 'badge badge-verified' : 'badge badge-pending';
        banner.style.padding = '0.75rem 1rem';
        banner.textContent =
          json.message ||
          json.error?.message ||
          'Submitted! Status is now PENDING_VERIFICATION in the Admin Queue.';
      }
    });
  }

  const revForm = document.getElementById('detail-review-form');
  if (revForm) {
    revForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const slug = revForm.getAttribute('data-review-slug');
      const fd = new FormData(revForm);
      const payload = {
        slug,
        reviewer_name: fd.get('reviewer_name'),
        score: Number(fd.get('score')),
        comment: fd.get('comment')
      };
      await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      await fetchInitialData();
      await renderApp();
    });
  }

  const favBtn = document.getElementById('detail-fav-btn');
  if (favBtn) {
    favBtn.addEventListener('click', async () => {
      const slug = favBtn.getAttribute('data-fav-slug');
      await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug })
      });
      await fetchInitialData();
      await renderApp();
    });
  }

  document.querySelectorAll('[data-admin-action]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const action = btn.getAttribute('data-admin-action');
      const contribId = btn.getAttribute('data-contrib-id');
      const notes =
        action === 'APPROVED'
          ? 'Verified coordinates, architectural description, and regional context. Approved for public exploration map.'
          : action === 'MODIFICATION_REQUESTED'
          ? 'Please attach a clearer plinth measurement or local epigraphic citation.'
          : 'Insufficient verifiable location data.';

      await fetch('/api/admin/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contribution_id: contribId,
          action,
          review_notes: notes,
          admin_name: 'Ar. Prakash Saud (Admin)'
        })
      });

      await fetchInitialData();
      await renderApp();
    });
  });
}

async function sendQuestionToItihasAI(question) {
  state.aiMessages.push({ sender: 'user', text: question, refs: [] });
  state.currentView = 'ai-guide';
  await renderApp();

  const res = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: question,
      context_slug: state.selectedSlug
    })
  });
  const json = await res.json();
  if (json.success && json.data) {
    state.aiMessages.push({
      sender: 'ai',
      text: json.data.answer,
      refs: json.data.referenced_locations || []
    });
  }
  await renderApp();
  const scrollEl = document.getElementById('ai-messages-scroll');
  if (scrollEl) scrollEl.scrollTop = scrollEl.scrollHeight;
}

document.addEventListener('click', async (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    e.preventDefault();
    const targetView = navBtn.getAttribute('data-nav');
    state.currentView = targetView;
    if (targetView === 'explore') {
      await applyExploreFilters();
    } else {
      await renderApp();
    }
    document.getElementById('primary-nav-links')?.classList.remove('mobile-open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const detailBtn = e.target.closest('[data-open-detail]');
  if (detailBtn) {
    e.preventDefault();
    state.selectedSlug = detailBtn.getAttribute('data-open-detail');
    state.currentView = 'detail';
    await renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const open3dBtn = e.target.closest('[data-open-3d]');
  if (open3dBtn) {
    e.preventDefault();
    const slug = open3dBtn.getAttribute('data-open-3d');
    const match = state.models3d.find((m) => m.heritage_slug === slug) || state.models3d[0];
    state.selected3DModel = match;
    state.currentView = '3d';
    await renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const launchModelBtn = e.target.closest('[data-launch-model], [data-select-3d]');
  if (launchModelBtn) {
    e.preventDefault();
    const modelId =
      launchModelBtn.getAttribute('data-launch-model') ||
      launchModelBtn.getAttribute('data-select-3d');
    const match = state.models3d.find((m) => m.id === modelId) || state.models3d[0];
    state.selected3DModel = match;
    state.currentView = '3d';
    await renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const distCard = e.target.closest('[data-filter-district]');
  if (distCard) {
    e.preventDefault();
    state.filters.district = distCard.getAttribute('data-filter-district');
    state.filters.municipality = 'ALL';
    state.currentView = 'explore';
    await applyExploreFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const catBtn = e.target.closest('[data-filter-cat]');
  if (catBtn) {
    e.preventDefault();
    state.filters.category = catBtn.getAttribute('data-filter-cat');
    state.currentView = 'explore';
    await applyExploreFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const aiPromptBtn = e.target.closest('[data-ai-prompt]');
  if (aiPromptBtn) {
    e.preventDefault();
    const q = aiPromptBtn.getAttribute('data-ai-prompt');
    await sendQuestionToItihasAI(q);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const contribForBtn = e.target.closest('[data-contribute-for]');
  if (contribForBtn) {
    e.preventDefault();
    state.currentView = 'contribute';
    await renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

window.addEventListener('hashchange', async () => {
  parseStateFromHash();
  await renderApp();
});

document.getElementById('mobile-menu-toggle')?.addEventListener('click', () => {
  document.getElementById('primary-nav-links')?.classList.toggle('mobile-open');
});

const authModal = document.getElementById('auth-modal');
const authTriggerBtn = document.getElementById('auth-trigger-btn');
document.getElementById('auth-close-btn')?.addEventListener('click', () => {
  if (authModal) authModal.style.display = 'none';
});
authTriggerBtn?.addEventListener('click', () => {
  if (authModal) authModal.style.display = 'flex';
});

document.querySelectorAll('[data-user-select]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const type = btn.getAttribute('data-user-select');
    if (type === 'admin') {
      state.user = {
        name: 'Ar. Prakash Saud',
        email: 'admin@itihasuncovered.org.np',
        role: 'ADMIN'
      };
    } else {
      state.user = {
        name: 'Er. Kabita Joshi',
        email: 'kabita.joshi@itihasuncovered.org.np',
        role: 'CONTRIBUTOR'
      };
    }
    if (authTriggerBtn) authTriggerBtn.textContent = `${state.user.name} (${state.user.role})`;
    if (authModal) authModal.style.display = 'none';
    renderApp();
  });
});

document.getElementById('custom-signup-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signup-name-input').value.trim();
  const email = document.getElementById('signup-email-input').value.trim();
  if (name && email) {
    state.user = { name, email, role: 'CONTRIBUTOR' };
    if (authTriggerBtn) authTriggerBtn.textContent = `${state.user.name} (CONTRIBUTOR)`;
    if (authModal) authModal.style.display = 'none';
    renderApp();
  }
});

// Initialize Application
(async function bootstrap() {
  parseStateFromHash();
  await fetchInitialData();
  await renderApp();
})();
