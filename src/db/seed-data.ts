// ============================================================================
// ITIHAS UNCOVERED – Verified Sudurpashchim Province Seed Dataset
// Mirrors the normalized 16-table Supabase PostgreSQL schema (ibetdqlxywaysddmqniq)
// ============================================================================

import type {
  User,
  RegionDistrictMunicipality,
  HeritageCategory,
  HeritageLocationFull,
  ContributionRecord,
  VerificationAuditRecord
} from '../shared/types.ts';

export const SEED_USERS: User[] = [
  {
    id: 'u-admin-1',
    email: 'admin@itihasuncovered.org.np',
    full_name: 'Ar. Prakash Saud',
    role: 'ADMIN',
    district: 'Dadeldhura',
    bio: 'Lead Conservation Architect & Heritage Verification Chair for Sudurpashchim Province.',
    created_at: '2026-11-01T08:00:00Z'
  },
  {
    id: 'u-contrib-1',
    email: 'kabita.joshi@itihasuncovered.org.np',
    full_name: 'Er. Kabita Joshi',
    role: 'CONTRIBUTOR',
    district: 'Doti',
    bio: 'Structural Engineer researching dry-stone Dewal seismic resilience in Western Nepal.',
    created_at: '2026-11-02T09:30:00Z'
  },
  {
    id: 'u-contrib-2',
    email: 'ramesh.bhatta@itihasuncovered.org.np',
    full_name: 'Ramesh Bhatta',
    role: 'CONTRIBUTOR',
    district: 'Baitadi',
    bio: 'Cultural historian & architectural photographer documenting Mahakali corridor shrines.',
    created_at: '2026-11-03T11:15:00Z'
  },
  {
    id: 'u-contrib-3',
    email: 'sita.rawal@itihasuncovered.org.np',
    full_name: 'Sita Rawal',
    role: 'CONTRIBUTOR',
    district: 'Achham',
    bio: 'Field researcher cataloging medieval Khasa-Malla stone inscriptions and Naula water spouts.',
    created_at: '2026-11-04T14:20:00Z'
  }
];

export const SEED_REGIONS: RegionDistrictMunicipality[] = [
  {
    id: 'reg-dadeldhura-ajaymeru',
    province: 'Sudurpashchim Province',
    district: 'Dadeldhura',
    municipality: 'Ajaymeru Rural Municipality',
    center_lat: 29.3350,
    center_lng: 80.4950,
    description: 'Historic heartland of the Katyuri and Doti kingdom capitals, renowned for 13th-century mortarless stone Dewals and ridge forts.'
  },
  {
    id: 'reg-dadeldhura-amargadhi',
    province: 'Sudurpashchim Province',
    district: 'Dadeldhura',
    municipality: 'Amargadhi Municipality',
    center_lat: 29.3019,
    center_lng: 80.5886,
    description: 'Administrative highland seat housing the 1790 CE Amargadhi Fort and the sacred Ugratara Bhagwati Deodar forest sanctuary.'
  },
  {
    id: 'reg-doti-dipayal',
    province: 'Sudurpashchim Province',
    district: 'Doti',
    municipality: 'Dipayal Silgadhi Municipality',
    center_lat: 29.2636,
    center_lng: 80.9858,
    description: 'Ancient administrative seat of the Doti Kingdom along the Seti River valley and Shaileshwari ridge.'
  },
  {
    id: 'reg-achham-binayak',
    province: 'Sudurpashchim Province',
    district: 'Achham',
    municipality: 'Panchadewal Binayak Municipality',
    center_lat: 29.1167,
    center_lng: 81.3833,
    description: 'Karnali-basin highland famous for the five clustered Khasa-Malla dry-stone Shikhara Dewals.'
  },
  {
    id: 'reg-achham-ramaroshan',
    province: 'Sudurpashchim Province',
    district: 'Achham',
    municipality: 'Ramaroshan Rural Municipality',
    center_lat: 29.2150,
    center_lng: 81.4650,
    description: 'High-altitude wetland corridor of 12 glacial lakes (Bara Banda, Aathara Khanda) and sacred stone shrines.'
  },
  {
    id: 'reg-baitadi-dasharathchand',
    province: 'Sudurpashchim Province',
    district: 'Baitadi',
    municipality: 'Dasharathchand Municipality',
    center_lat: 29.5558,
    center_lng: 80.4150,
    description: 'Border hill district home to the revered Tripurasundari and Ninglashaini Bhagwati pagoda complexes.'
  },
  {
    id: 'reg-darchula-malikarjun',
    province: 'Sudurpashchim Province',
    district: 'Darchula',
    municipality: 'Malikarjun Rural Municipality',
    center_lat: 29.7331,
    center_lng: 80.4364,
    description: 'Dramatic Himalayan frontier beneath Shailyashikhar Peak and the Api Nampa conservation corridor.'
  },
  {
    id: 'reg-bajura-triveni',
    province: 'Sudurpashchim Province',
    district: 'Bajura',
    municipality: 'Triveni Municipality',
    center_lat: 29.3833,
    center_lng: 81.5000,
    description: 'Alpine pilgrimage ridge reaching 4,210m at the sacred Badimalika Bhagwati Sanctuary.'
  },
  {
    id: 'reg-bajhang-khaptad',
    province: 'Sudurpashchim Province',
    district: 'Bajhang',
    municipality: 'Khaptadchhanna Rural Municipality',
    center_lat: 29.3861,
    center_lng: 81.1444,
    description: 'Sub-alpine plateau of Khaptad National Park, Khaptad Baba Ashram, and the Surma Sarovar pilgrimage trail.'
  },
  {
    id: 'reg-kailali-chure',
    province: 'Sudurpashchim Province',
    district: 'Kailali',
    municipality: 'Chure Rural Municipality',
    center_lat: 28.9850,
    center_lng: 80.6550,
    description: 'Siwalik foothills housing the historic Garbhakot Rana-era timber-and-brick Durbar complex.'
  },
  {
    id: 'reg-kanchanpur-bedkot',
    province: 'Sudurpashchim Province',
    district: 'Kanchanpur',
    municipality: 'Bedkot Municipality',
    center_lat: 29.0180,
    center_lng: 80.2640,
    description: 'Chure-Terai transition zone containing Bedkot Tal and ancient Ghatal Baba stone sanctums.'
  }
];

export const SEED_CATEGORIES: HeritageCategory[] = [
  {
    id: 'cat-stone-dewal',
    slug: 'stone-dewal',
    name: 'Katyuri Stone Dewal',
    description: '11th–14th century mortarless dressed-stone Nagara Shikhara temples with corbelled roofs and Amalaka crowns.',
    marker_color: '#C85A32',
    icon_name: 'shikhara'
  },
  {
    id: 'cat-hill-pagoda',
    slug: 'hill-pagoda',
    name: 'Far-Western Hill Pagoda',
    description: 'Multi-tiered slate and copper-roofed sanctuaries with carved Sal timber struts (Tundals) and stone courtyards.',
    marker_color: '#B68B40',
    icon_name: 'pagoda'
  },
  {
    id: 'cat-fortress-kot',
    slug: 'fortress-kot',
    name: 'Fortress & Palace-Kot',
    description: 'Strategic ridge-top military and royal fortifications built of interlocked dry/mud-stone ramparts and bastions.',
    marker_color: '#3B4A54',
    icon_name: 'fortress'
  },
  {
    id: 'cat-sacred-landscape',
    slug: 'sacred-landscape',
    name: 'Sacred Alpine Sanctuary',
    description: 'High-altitude pilgrimage corridors combining open-air stone sanctums, timber hermitages, and glacial lakes.',
    marker_color: '#2C4C3E',
    icon_name: 'mountain'
  },
  {
    id: 'cat-vernacular-durbar',
    slug: 'vernacular-durbar',
    name: 'Vernacular Durbar & Naula',
    description: 'Historic hill palaces, stepped stone water reservoirs (Naulas), and traditional resting pavilions (Dharmashalas).',
    marker_color: '#7B341E',
    icon_name: 'arch'
  }
];

export const SEED_HERITAGE_LOCATIONS: HeritageLocationFull[] = [
  {
    id: 'loc-ajaymerukot',
    slug: 'ajaymerukot-palace-fort',
    name: 'Ajaymerukot Palace-Fort & Stone Dewals',
    nepali_name: 'अजयमेरुकोट दरबार तथा देवल परिसर',
    province: 'Sudurpashchim Province',
    district: 'Dadeldhura',
    municipality: 'Ajaymeru Rural Municipality',
    category_slug: 'stone-dewal',
    category_name: 'Katyuri Stone Dewal',
    marker_color: '#C85A32',
    latitude: 29.3350,
    longitude: 80.4950,
    elevation_m: 1540,
    short_description: '13th-century medieval capital of the Katyuri/Doti kings featuring intricately carved dry-stone Nagara Dewals, fortified ridge ramparts, subterranean stone tunnels, and stepped Naula water reservoirs.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: true,
    primary_image_url: '/assets/heritage/ajaymerukot-dewal.svg',
    has_3d_model: true,
    average_rating: 5.0,
    rating_count: 2,
    favorite_count: 2,
    estimated_era: '13th – 14th Century CE (1419 BS Inscriptions)',
    architectural_style: 'Katyuri Nagara-Shikhara Dry-Stone Dewal & Hill Fortification',
    approved_at: '2026-10-29T10:00:00Z',
    history: {
      id: 'hist-ajaymerukot',
      heritage_id: 'loc-ajaymerukot',
      historical_background: 'Constructed during the 13th century CE under King Nirayapaldeo of the Katyuri / early Doti dynasty (with copper-plate inscriptions dated to 1419 BS / 1362 CE), Ajaymerukot served as the winter and strategic seat of the autonomous Doti Kingdom before its relocation to Dipayal.',
      regional_significance: 'Represents the political and architectural zenith of medieval Far-Western Nepal, linking the Khasa-Malla imperial network of the Karnali basin with Kumaoni Katyuri stone craftsmanship.',
      cultural_significance: 'Local oral epics (Bharo and Hudkeli ballads) celebrate the mythical artisans who carved the Dewals overnight with one hand. The site remains a focal point for Gaura Parba and Bisu Parba rituals.',
      estimated_era: '13th – 14th Century CE (1419 BS Inscriptions)',
      ruling_dynasty: 'Katyuri / Raika Doti Dynasty',
      key_festivals: 'Gaura Parba, Bisu Parba, Baishakh Sankranti',
      source_attributions: 'Department of Archaeology (DoA) Nepal Survey Reports; Copper-plate Inscriptions of King Nirayapaldeo (1419 BS).'
    },
    architecture: {
      id: 'arch-ajaymerukot',
      heritage_id: 'loc-ajaymerukot',
      architectural_style: 'Katyuri Nagara-Shikhara Dry-Stone Dewal & Hill Fortification',
      building_typology: 'Royal Citadel (Kot), Stone Sanctuaries (Dewals), Stepped Water Spouts (Naulas) & Meeting Pavilion (Baithak)',
      structural_system: 'Load-bearing mortarless dressed ashlar stone masonry using gravity-interlocked corbelling and iron/stone dowel clamps (Sankal).',
      foundation_system: 'Stepped stone plinth (Jagati) anchored directly onto excavated metamorphic bedrock ridges.',
      wall_construction: 'Thick dry-stacked local sandstone and quartzite ashlar blocks (450mm–650mm thickness) laid in precision horizontal courses without lime or mud mortar.',
      roof_construction: 'Curvilinear Nagara Shikhara tower terminated by a monolithic fluted circular stone disc (Amalaka) and stone finial; interior ceiling formed by diagonally corbelled stone slabs (Kadalika-karana).',
      flooring_system: 'Heavy dressed flagstone paving over compacted stone rubble infill.',
      doors_and_windows: 'Low monolithic carved stone doorframes (Garbhagriha threshold) oriented east toward the river gorge; absence of windows to maintain structural integrity of the stone tower.',
      structural_spatial_characteristics: 'Tripartite vertical elevation (Bada, Gandi, Mastaka) organized along a steep defensible river meander ridge with a 275-stepped subterranean tunnel descending to the Guad River.',
      traditional_craftsmanship: 'Master Katyuri stone-carvers (Silpakars) utilizing chisels and iron wedges to achieve sub-millimeter joints.',
      ornamentation_detailing: 'Deep relief carvings of lotus rosettes (Padma), geometric diamond friezes, mythical Makara gargoyles, and Shaiva-Shakta guardian figures.',
      conservation_condition: 'Vulnerable — Upper palace ramparts are partially collapsed; two stone Dewals remain standing near the river terrace while carved stone fragments are scattered across the site.',
      restoration_requirements: 'Requires non-invasive anastylosis (re-assembly of original fallen stone blocks), 3D laser photogrammetry documentation, and bedrock drainage stabilization without Portland cement.',
      materials: [
        {
          id: 'mat-aj-1',
          architectural_detail_id: 'arch-ajaymerukot',
          material_name: 'Metamorphic Quartzite & Fine Sandstone',
          local_name: 'Dhunga / Silauto Stone',
          structural_role: 'Primary load-bearing ashlar blocks & carved reliefs',
          notes: 'Quarried from adjacent Seti-Mahakali ridge outcrops'
        },
        {
          id: 'mat-aj-2',
          architectural_detail_id: 'arch-ajaymerukot',
          material_name: 'Wrought Iron Dowel Clamps',
          local_name: 'Falamko Sankal',
          structural_role: 'Horizontal shear keys locking stone courses against seismic shake',
          notes: 'Embedded inside carved mortise pockets'
        },
        {
          id: 'mat-aj-3',
          architectural_detail_id: 'arch-ajaymerukot',
          material_name: 'Slate Flagstones',
          local_name: 'Patthar / Slate',
          structural_role: 'Plinth paving and subterranean water conduit lining',
          notes: 'High water-resistance'
        }
      ],
      techniques: [
        {
          id: 'tech-aj-1',
          architectural_detail_id: 'arch-ajaymerukot',
          technique_name: 'Mortarless Ashlar Interlocking (Dry Masonry)',
          description: 'Precision-dressed stone blocks stacked without mortar so frictional interfaces dissipate earthquake energy via micro-slippage.',
          seismic_resilience_note: 'Survived major Himalayan seismic events over 700 years without brittle mortar fracture.'
        },
        {
          id: 'tech-aj-2',
          architectural_detail_id: 'arch-ajaymerukot',
          technique_name: 'Corbelled Stone Vaulting (Kadalika-karana)',
          description: 'Successive stone courses project inward in alternating square and diagonal tiers to close the sanctum ceiling.',
          seismic_resilience_note: 'Eliminates lateral outward thrust common in true arches.'
        }
      ]
    },
    images: [
      {
        id: 'img-aj-1',
        heritage_id: 'loc-ajaymerukot',
        image_url: '/assets/heritage/ajaymerukot-dewal.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Elevation & carved Nagara Shikhara profile of the surviving Ajaymerukot Stone Dewal',
        attribution: 'Itihas Architectural Survey / DoA Archive',
        is_primary: true
      },
      {
        id: 'img-aj-2',
        heritage_id: 'loc-ajaymerukot',
        image_url: '/assets/heritage/ajaymerukot-plan.svg',
        image_type: 'MEASURED_DRAWING',
        caption: 'Measured architectural plan & corbelled section of the Garbhagriha sanctum',
        attribution: 'Sudurpashchim Heritage Documentation Unit',
        is_primary: false
      }
    ],
    models_3d: [
      {
        id: 'mod-ajaymerukot',
        heritage_id: 'loc-ajaymerukot',
        heritage_slug: 'ajaymerukot-palace-fort',
        heritage_name: 'Ajaymerukot Palace-Fort & Stone Dewals',
        district: 'Dadeldhura',
        title: 'Ajaymerukot Katyuri Stone Dewal (3D Reconstruction)',
        subtitle: '13th-Century Dry-Stone Nagara Shikhara Sanctuary',
        model_url: '/models/ajaymerukot-dewal.glb',
        model_format: 'GLB',
        architectural_summary: 'Interactive 3D structural massing model illustrating the stepped Jagati plinth, cube-proportioned Garbhagriha sanctum, 5-tiered curvilinear Shikhara tower, and crowning fluted Amalaka stone disc.',
        material_breakdown: '100% dry-stacked dressed quartzite and fine-grained sandstone blocks interlocked with wrought-iron shear clamps.',
        historical_context: 'Built circa 13th–14th century CE as the royal ritual centerpiece of the Katyuri/Doti capital at Ajaymerukot, Dadeldhura.',
        poly_count: 18400,
        hotspots: [
          {
            id: 'hs-amalaka',
            label: 'Amalaka & Kalasha Crown',
            position: [0, 4.4, 0],
            detail: 'Monolithic fluted circular stone disc locking the top corbelled courses of the Shikhara.'
          },
          {
            id: 'hs-shikhara',
            label: 'Curvilinear Nagara Shikhara',
            position: [0.85, 2.7, 0.85],
            detail: 'Dry-stacked horizontal stone tiers with carved chaitya-arch (Gavaksha) motifs.'
          },
          {
            id: 'hs-garbhagriha',
            label: 'Garbhagriha Sanctum Entrance',
            position: [0, 1.2, 1.35],
            detail: 'East-facing monolithic stone doorway with carved lotus lintel and high sill.'
          },
          {
            id: 'hs-jagati',
            label: 'Stepped Jagati Plinth',
            position: [1.5, 0.3, 1.5],
            detail: 'Three-tiered dressed stone foundation platform anchored to bedrock.'
          }
        ],
        is_verified: true
      }
    ],
    reviews: [
      {
        id: 'rev-1',
        heritage_id: 'loc-ajaymerukot',
        reviewer_name: 'Er. Kabita Joshi',
        comment: 'The precision of the mortarless stone joints and the 275-step underground water tunnel to the Guad river are a masterclass in medieval Katyuri engineering.',
        score: 5,
        visit_date: '2026-10-14',
        created_at: '2026-10-15T10:00:00Z'
      }
    ],
    related_locations: []
  },
  {
    id: 'loc-amargadhi',
    slug: 'amargadhi-fort-dadeldhura',
    name: 'Amargadhi Fort (Killa)',
    nepali_name: 'अमरगढी किल्ला',
    province: 'Sudurpashchim Province',
    district: 'Dadeldhura',
    municipality: 'Amargadhi Municipality',
    category_slug: 'fortress-kot',
    category_name: 'Fortress & Palace-Kot',
    marker_color: '#3B4A54',
    latitude: 29.3019,
    longitude: 80.5886,
    elevation_m: 1910,
    short_description: 'Historic 1790 CE hill fortress constructed by Badakaji Amar Singh Thapa during the unification of Nepal, featuring concentric dressed-stone ramparts, angled musket embrasures, and underground munitions chambers.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: false,
    primary_image_url: '/assets/heritage/amargadhi-fort.svg',
    has_3d_model: true,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: '1790 CE (1847 BS)',
    architectural_style: 'Gorkhali Himalayan Military Fortification (Gadhi Architecture)',
    approved_at: '2026-10-31T10:00:00Z',
    history: {
      id: 'hist-amargadhi',
      heritage_id: 'loc-amargadhi',
      historical_background: 'Built on 31 Bhadra 1847 BS (1790 CE) under Supreme Commander Badakaji Amar Singh Thapa following the Gorkhali victory over the Doti Kingdom. It served as the western military command headquarters during the expansion toward Kumaon-Garhwal and the 1814–1816 Anglo-Nepalese War.',
      regional_significance: 'Commands a 360-degree strategic vantage over the Mahabharat range and Mahakali-Seti military corridors.',
      cultural_significance: 'Houses the historic Ugrabhairav shrine inside the inner citadel where traditional military Kot Puja and Dashain Fulpati honors are performed.',
      estimated_era: '1790 CE (1847 BS)',
      ruling_dynasty: 'Shah / Gorkhali Unification Era',
      key_festivals: 'Dashain Fulpati Military Procession, Kot Puja',
      source_attributions: 'Nepali Army Military History Archive; Amargadhi Municipality Heritage Register.'
    },
    architecture: {
      id: 'arch-amargadhi',
      heritage_id: 'loc-amargadhi',
      architectural_style: 'Gorkhali Himalayan Military Fortification (Gadhi Architecture)',
      building_typology: 'Concentric Ridge-Top Military Fortress & Armory',
      structural_system: 'Massive battered dry-and-mud stone gravity retaining ramparts (up to 1.8m thick at base) with internal timber bracing.',
      foundation_system: 'Direct bedrock trenching along the natural contour of the lion-head ridge.',
      wall_construction: 'Double-wythe dressed granite and greywacke stone masonry with compacted stone core and splayed firing embrasures (Khopa).',
      roof_construction: 'Internal command quarters and watch-post roofs framed in seasoned Sal timber and clad with thick overlapping local slate slabs.',
      flooring_system: 'Stone-flagged parade courtyard with perimeter drainage channels.',
      doors_and_windows: 'Heavy iron-studded Sal timber fortification gates with recessed timber crossbar locks (Aglo).',
      structural_spatial_characteristics: 'Polygonal star-adapted perimeter featuring 22 defensive bastions/watch-points, underground tunnel networks, and a central Bhairav sanctum.',
      traditional_craftsmanship: 'Military mason-engineers combining Katyuri dry-stone techniques with 18th-century Gorkhali artillery defense geometry.',
      ornamentation_detailing: 'Austere functional military stonework accented by carved stone lintels over the inner command gateway.',
      conservation_condition: 'Fair — Main perimeter stone walls are intact; interior historic barracks and subterranean passages require structural consolidation.',
      restoration_requirements: 'Authentic lime-surkhi and dry-stone repointing; removal of modern concrete walkway additions.',
      materials: [
        {
          id: 'mat-am-1',
          architectural_detail_id: 'arch-amargadhi',
          material_name: 'Dressed Greywacke & Granite Blocks',
          local_name: 'Killa Dhunga',
          structural_role: '1.8m-thick defensive perimeter ramparts',
          notes: 'Battered outer slope for artillery deflection'
        },
        {
          id: 'mat-am-2',
          architectural_detail_id: 'arch-amargadhi',
          material_name: 'Seasoned Sal Timber',
          local_name: 'Salko Kath',
          structural_role: 'Fortified gateway portals, lintels & roof trusses',
          notes: 'High rot and impact resistance'
        }
      ],
      techniques: [
        {
          id: 'tech-am-1',
          architectural_detail_id: 'arch-amargadhi',
          technique_name: 'Battered Double-Wythe Rampart Masonry',
          description: 'Inward-sloping outer stone wall faces filled with interlocking rubble core to resist both cannon impact and hillside soil pressure.',
          seismic_resilience_note: 'Wide base-to-height ratio provides exceptional overturning stability.'
        }
      ]
    },
    images: [
      {
        id: 'img-am-1',
        heritage_id: 'loc-amargadhi',
        image_url: '/assets/heritage/amargadhi-fort.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Concentric stone ramparts and ridge bastion of Amargadhi Fort at 1,910m',
        attribution: 'Amargadhi Heritage Archive',
        is_primary: true
      }
    ],
    models_3d: [
      {
        id: 'mod-amargadhi',
        heritage_id: 'loc-amargadhi',
        heritage_slug: 'amargadhi-fort-dadeldhura',
        heritage_name: 'Amargadhi Fort (Killa)',
        district: 'Dadeldhura',
        title: 'Amargadhi Fort (Killa) – Defensive Bastion 3D Model',
        subtitle: '1790 CE Gorkhali Ridge-Top Military Fortress',
        model_url: '/models/amargadhi-fort.glb',
        model_format: 'GLB',
        architectural_summary: '3D architectural model demonstrating the polygonal stone ramparts, corner watch-bastions, recessed musket firing ports, and central Ugrabhairav courtyard.',
        material_breakdown: 'Dressed greywacke/granite stone blocks, Sal timber gate framing, and hand-split slate roofing.',
        historical_context: 'Constructed in 1790 CE by Badakaji Amar Singh Thapa as the western command citadel.',
        poly_count: 16200,
        hotspots: [
          {
            id: 'hs-bastion',
            label: 'Polygonal Corner Bastion',
            position: [2.0, 1.5, 2.0],
            detail: 'Battered dressed-stone bastion providing interlocking fields of fire along the ridge.'
          },
          {
            id: 'hs-gate',
            label: 'Fortified Sal-Timber Gateway',
            position: [0, 1.0, 2.2],
            detail: 'Recessed stone portal with heavy timber doors and overhead guard gallery.'
          },
          {
            id: 'hs-keep',
            label: 'Central Command & Ugrabhairav Shrine',
            position: [0, 2.2, 0],
            detail: 'Slate-roofed inner command pavilion and sacred military shrine.'
          }
        ],
        is_verified: true
      }
    ],
    reviews: [
      {
        id: 'rev-2',
        heritage_id: 'loc-amargadhi',
        reviewer_name: 'Ramesh Bhatta',
        comment: 'Standing on the dressed granite bastions at 1,910m gives a complete strategic view of how Amar Singh Thapa defended the western frontier.',
        score: 5,
        visit_date: '2026-10-22',
        created_at: '2026-10-23T12:00:00Z'
      }
    ],
    related_locations: []
  },
  {
    id: 'loc-ugratara',
    slug: 'ugratara-bhagwati-temple',
    name: 'Ugratara Bhagwati Temple',
    nepali_name: 'उग्रतारा भगवती मन्दिर',
    province: 'Sudurpashchim Province',
    district: 'Dadeldhura',
    municipality: 'Amargadhi Municipality',
    category_slug: 'hill-pagoda',
    category_name: 'Far-Western Hill Pagoda',
    marker_color: '#B68B40',
    latitude: 29.3342,
    longitude: 80.5694,
    elevation_m: 1820,
    short_description: 'Revered multi-tiered hill pagoda shrine nestled within an ancient Deodar and pine forest in Dadeldhura, showcasing Khas-Kumaoni carved timber struts, copper-gilt roofs, and stone ritual plazas.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: false,
    primary_image_url: '/assets/heritage/ugratara-pagoda.svg',
    has_3d_model: true,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: 'Medieval Origin (Reconstructed 18th–20th Century)',
    architectural_style: 'Sudurpashchim Multi-Tiered Hill Pagoda',
    approved_at: '2026-11-02T10:00:00Z',
    history: {
      id: 'hist-ugratara',
      heritage_id: 'loc-ugratara',
      historical_background: 'Rooted in ancient Shakta traditions of the Doti kingdom, legend holds that the self-manifested idol of Goddess Ugratara emerged when a local farmer\'s plow struck a bleeding stone in the Latauli forest.',
      regional_significance: 'Regarded as one of the Nine Sacred Bhagwati (Nau Bhagwati) sisters of Sudurpashchim Province.',
      cultural_significance: 'The annual Dehi Jatra on Kartik Shukla Purnima draws tens of thousands of pilgrims and traditional Chhalia sword-dancers from across Far-Western Nepal and Kumaon.',
      estimated_era: 'Medieval Origin (Reconstructed 18th–20th Century)',
      ruling_dynasty: 'Doti / Shah Period Patronage',
      key_festivals: 'Ugratara Dehi Jatra (Kartik Purnima), Maha Ashtami, Gaura Parba',
      source_attributions: 'Ugratara Chhetri Vikas Samiti Records; Sudurpashchim Cultural Gazetteer.'
    },
    architecture: {
      id: 'arch-ugratara',
      heritage_id: 'loc-ugratara',
      architectural_style: 'Sudurpashchim Multi-Tiered Hill Pagoda',
      building_typology: 'Freestanding Shakta Sanctuary within Forested Courtyard Compound',
      structural_system: 'Composite stone-and-brick load-bearing core surrounded by a carved timber colonnade and tiered cantilevered roof trusses.',
      foundation_system: 'Raised stepped stone plinth clad in dressed sandstone slabs.',
      wall_construction: 'Thick masonry sanctum walls braced with horizontal timber ring-beams and lime-surkhi render.',
      roof_construction: 'Three diminishing square pitched roof tiers clad in hand-beaten copper sheets, supported by inclined carved Sal wood struts (Tundals) and crowned by a gilded brass Gajur.',
      flooring_system: 'Dressed stone courtyard flagstones designed for ritual circumambulation (Pradakshina).',
      doors_and_windows: 'Intricately carved triple-bay wooden Torana doorway plated with repoussé brass and copper motifs.',
      structural_spatial_characteristics: 'Axial approach through ceremonial entrance gates leading to a central square sanctuary surrounded by pilgrim Pati shelters and sacred Deodar groves.',
      traditional_craftsmanship: 'Blend of local Doteli woodcarvers and traditional Newar-influenced metal repoussé artisans.',
      ornamentation_detailing: 'Suspended brass bells (Ghanta), carved peacock and Devi strut figures, and hammered copper cornice bells.',
      conservation_condition: 'Good — Well maintained by the temple trust, though surrounding concrete structures encroach upon the historic forest ambiance.',
      restoration_requirements: 'Preserve the traditional timber-and-stone Dharmashalas and restrict unharmonious concrete construction within the sacred grove buffer zone.',
      materials: [
        {
          id: 'mat-ug-1',
          architectural_detail_id: 'arch-ugratara',
          material_name: 'Hand-Beaten Copper Sheet',
          local_name: 'Tamako Chhana',
          structural_role: 'Multi-tiered pagoda roof weatherproofing',
          notes: 'Patina protects against monsoon moisture'
        },
        {
          id: 'mat-ug-2',
          architectural_detail_id: 'arch-ugratara',
          material_name: 'Carved Sal & Deodar Timber',
          local_name: 'Sal / Devdar Kath',
          structural_role: 'Inclined roof struts (Tundals), pillars & Torana',
          notes: 'Aromatic resinous highland timber'
        }
      ],
      techniques: [
        {
          id: 'tech-ug-1',
          architectural_detail_id: 'arch-ugratara',
          technique_name: 'Cantilevered Timber Pagoda Framing',
          description: 'Interlocking pegged wooden rafters and angled struts distribute heavy roof loads flexibly onto the core masonry.',
          seismic_resilience_note: 'Timber joinery absorbs lateral seismic sway without rigid shear failure.'
        }
      ]
    },
    images: [
      {
        id: 'img-ug-1',
        heritage_id: 'loc-ugratara',
        image_url: '/assets/heritage/ugratara-pagoda.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Three-tiered copper-roofed pagoda of Ugratara Bhagwati amidst Dadeldhura pine groves',
        attribution: 'Itihas Field Documentation',
        is_primary: true
      }
    ],
    models_3d: [
      {
        id: 'mod-ugratara',
        heritage_id: 'loc-ugratara',
        heritage_slug: 'ugratara-bhagwati-temple',
        heritage_name: 'Ugratara Bhagwati Temple',
        district: 'Dadeldhura',
        title: 'Ugratara Bhagwati – 3-Tiered Hill Pagoda 3D Model',
        subtitle: 'Traditional Far-Western Multi-Roofed Shakti Sanctuary',
        model_url: '/models/ugratara-pagoda.glb',
        model_format: 'GLB',
        architectural_summary: 'Interactive 3D architectural model showcasing the raised stone plinth, colonnaded circumambulatory veranda, three diminishing pitched copper roofs, angled Tundal struts, and gilded Gajur pinnacle.',
        material_breakdown: 'Dressed stone base, seasoned Sal/Deodar timber structural framing, and hand-beaten copper roof sheets.',
        historical_context: 'One of the nine supreme Bhagwati shrines of Sudurpashchim Province in Amargadhi, Dadeldhura.',
        poly_count: 19800,
        hotspots: [
          {
            id: 'hs-gajur',
            label: 'Gilded Brass Gajur Finial',
            position: [0, 4.8, 0],
            detail: 'Sacred pinnacle composed of lotus base, bell, and Kalasha vessel.'
          },
          {
            id: 'hs-tiers',
            label: 'Triple Pitched Copper Roofs',
            position: [1.2, 3.0, 1.2],
            detail: 'Overhanging eaves protecting the timber core from heavy hill monsoons.'
          },
          {
            id: 'hs-tundal',
            label: 'Carved Sal Timber Struts (Tundals)',
            position: [1.0, 2.0, 1.0],
            detail: 'Inclined structural brackets carved with protective Shakta deities.'
          },
          {
            id: 'hs-pradakshina',
            label: 'Colonnaded Pradakshina Veranda',
            position: [0, 0.9, 1.5],
            detail: 'Stone-floored ambulatory arcade around the central sanctum.'
          }
        ],
        is_verified: true
      }
    ],
    reviews: [
      {
        id: 'rev-3',
        heritage_id: 'loc-ugratara',
        reviewer_name: 'Sita Rawal',
        comment: 'The carved Sal wood Tundals and triple copper roofs surrounded by tall Deodar trees make Ugratara one of the most serene sanctuaries in Nepal.',
        score: 5,
        visit_date: '2026-10-28',
        created_at: '2026-10-29T09:00:00Z'
      }
    ],
    related_locations: []
  },
  {
    id: 'loc-shaileshwari',
    slug: 'shaileshwari-temple-doti',
    name: 'Shaileshwari Temple Complex',
    nepali_name: 'शैलेश्वरी मन्दिर परिसर, सिलगढी',
    province: 'Sudurpashchim Province',
    district: 'Doti',
    municipality: 'Dipayal Silgadhi Municipality',
    category_slug: 'hill-pagoda',
    category_name: 'Far-Western Hill Pagoda',
    marker_color: '#B68B40',
    latitude: 29.2636,
    longitude: 80.9858,
    elevation_m: 1360,
    short_description: 'Ancient Shaiva-Shakta pilgrimage complex in Silgadhi, Doti mentioned in the Manas Khanda of the Skanda Purana, integrating a twin-tiered pagoda sanctuary with medieval stone shrines and Masta altars.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: false,
    primary_image_url: '/assets/heritage/shaileshwari-doti.svg',
    has_3d_model: false,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: 'Ancient Puranic Origin / 18th Century Renovation',
    architectural_style: 'Twin-Tiered Pagoda & Auxiliary Stone Shrine Ensemble',
    approved_at: '2026-11-03T10:00:00Z',
    history: {
      id: 'hist-shaileshwari',
      heritage_id: 'loc-shaileshwari',
      historical_background: 'Revered in the Skanda Purana (Manas Khanda) as the site where Goddess Parvati and Lord Shiva resided as Shaileshwari after their marriage. Historically patronized by the Raika Kings of Doti and later Shah monarchs.',
      regional_significance: 'Anchors the historic hill town of Silgadhi, which served as the administrative gateway of Far-Western Nepal during the Rana and Shah eras.',
      cultural_significance: 'Uniquely synthesizes classical Puranic Shaiva-Shakta worship with indigenous Khas-Doteli Masta spirit traditions.',
      estimated_era: 'Ancient Puranic Origin / 18th Century Renovation',
      ruling_dynasty: 'Raika Doti Kings & Shah Dynasty',
      key_festivals: 'Shaileshwari Jatra (Bhadra Purnima), Gaura Parba, Shivaratri',
      source_attributions: 'Skanda Purana (Manas Khanda); Shaileshwari Area Development Committee.'
    },
    architecture: {
      id: 'arch-shaileshwari',
      heritage_id: 'loc-shaileshwari',
      architectural_style: 'Twin-Tiered Pagoda & Auxiliary Stone Shrine Ensemble',
      building_typology: 'Walled Multi-Shrine Temple Courtyard (Mandir Parisar)',
      structural_system: 'Load-bearing stone and brick masonry with timber roof framing.',
      foundation_system: null, // Explicitly undocumented to demonstrate "Information not yet documented"
      wall_construction: 'Whitewashed lime-plastered stone masonry walls with carved wooden cornices.',
      roof_construction: 'Two-tiered pitched copper roof with decorative corner upturned eaves.',
      flooring_system: 'Cut stone flagstone courtyard integrating satellite shrines (Chaturbhuj Narayan, Bhairab, Ganesh).',
      doors_and_windows: 'Silver-and-brass clad sanctum portals with carved wooden Toranas.',
      structural_spatial_characteristics: 'Clustered mandala courtyard layout where the central Shaileshwari pagoda is flanked by smaller stone Dewals and open ritual pavilions.',
      traditional_craftsmanship: 'Doteli stone and metal craft traditions.',
      ornamentation_detailing: 'Repoussé metal Toranas, stone Nandi sculptures, and inscribed votive bells.',
      conservation_condition: 'Good — Actively maintained.',
      restoration_requirements: 'Subsurface foundation documentation and archival cataloging of 18th-century votive bell inscriptions.',
      materials: [
        {
          id: 'mat-sh-1',
          architectural_detail_id: 'arch-shaileshwari',
          material_name: 'Lime-Plastered Stone Masonry',
          local_name: 'Chuna-Surkhi Dhunga',
          structural_role: 'Main sanctum load-bearing walls',
          notes: 'Breathable traditional lime coat'
        }
      ],
      techniques: [
        {
          id: 'tech-sh-1',
          architectural_detail_id: 'arch-shaileshwari',
          technique_name: 'Mandala Courtyard Spatial Grouping',
          description: 'Central pagoda sanctuary surrounded by cardinal stone sub-shrines and paved circumambulation court.',
          seismic_resilience_note: 'Symmetrical square plan prevents torsional eccentricity.'
        }
      ]
    },
    images: [
      {
        id: 'img-sh-1',
        heritage_id: 'loc-shaileshwari',
        image_url: '/assets/heritage/shaileshwari-doti.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Twin-tiered Shaileshwari Pagoda and stone courtyard ensemble in Silgadhi, Doti',
        attribution: 'Er. Kabita Joshi / Itihas Archive',
        is_primary: true
      }
    ],
    models_3d: [],
    reviews: [],
    related_locations: []
  },
  {
    id: 'loc-panchadewal',
    slug: 'panchadewal-binayak-achham',
    name: 'Panchadewal Stone Temple Ensemble',
    nepali_name: 'पञ्चदेवल स्मारक समूह, विनायक अछाम',
    province: 'Sudurpashchim Province',
    district: 'Achham',
    municipality: 'Panchadewal Binayak Municipality',
    category_slug: 'stone-dewal',
    category_name: 'Katyuri Stone Dewal',
    marker_color: '#C85A32',
    latitude: 29.1167,
    longitude: 81.3833,
    elevation_m: 1480,
    short_description: 'Extraordinary cluster of five 13th-century Khasa-Malla dry-stone Shikhara temples in Binayak, Achham built on a single raised terrace to symbolize the five Pandava brothers.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: true,
    primary_image_url: '/assets/heritage/panchadewal-achham.svg',
    has_3d_model: false,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: 'Late 13th Century CE',
    architectural_style: 'Khasa-Malla Quinconx (Panchayatana) Dry-Stone Shikhara Ensemble',
    approved_at: '2026-11-04T10:00:00Z',
    history: {
      id: 'hist-panchadewal',
      heritage_id: 'loc-panchadewal',
      historical_background: 'Built around the 13th–14th century CE during the height of the Khasa-Malla empire (circa 1280s CE), the five stone Dewals stand alongside an ancient stone water spout (Naula) in Binayak along the Karnali tributary ridge.',
      regional_significance: 'One of the finest surviving multi-temple dry-stone ensembles in the Karnali-Seti watershed.',
      cultural_significance: 'Associated in local folklore with the Pancha Pandavas and medieval Khas stone-craft guilds.',
      estimated_era: 'Late 13th Century CE',
      ruling_dynasty: 'Khasa-Malla Empire',
      key_festivals: 'Shivaratri, Bhuwa Parba (Traditional Sword & Shield Dance)',
      source_attributions: 'Department of Archaeology Inventory of Western Nepal; Sita Rawal Field Survey.'
    },
    architecture: {
      id: 'arch-panchadewal',
      heritage_id: 'loc-panchadewal',
      architectural_style: 'Khasa-Malla Quinconx (Panchayatana) Dry-Stone Shikhara Ensemble',
      building_typology: 'Five Clustered Stone Sanctuaries (Pancha-Dewal)',
      structural_system: 'Dry-stone ashlar corbelled masonry without mortar.',
      foundation_system: 'Shared elevated stone platform (Mahapitha) leveling the hillside slope.',
      wall_construction: 'Finely dressed sandstone blocks with stepped exterior projections (Ratha offsets).',
      roof_construction: 'Five independent curvilinear stone Shikhara towers crowned with circular Amalaka stones.',
      flooring_system: 'Dressed stone slabs.',
      doors_and_windows: 'Low carved stone portals facing opposite cardinal axes.',
      structural_spatial_characteristics: 'Compact geometric grouping of five towers creating a dramatic rhythmic silhouette against the Achham ridges.',
      traditional_craftsmanship: 'Khasa-Malla stone masonry guild work.',
      ornamentation_detailing: 'Carved floral medallions, stepped diamond bands, and miniature Shikhara reliefs.',
      conservation_condition: 'At Risk — Weathering of sandstone carvings and slight tilting in two outer Dewal plinths due to hillside runoff.',
      restoration_requirements: 'Slope drainage diversion and structural monitoring of plinth settlement.',
      materials: [
        {
          id: 'mat-pd-1',
          architectural_detail_id: 'arch-panchadewal',
          material_name: 'Carved Karnali Sandstone',
          local_name: 'Kundeo Dhunga',
          structural_role: 'Dry-stone Shikhara walls and corbelled vaults',
          notes: 'Warm ochre sandstone'
        }
      ],
      techniques: [
        {
          id: 'tech-pd-1',
          architectural_detail_id: 'arch-panchadewal',
          technique_name: 'Panchayatana Five-Shrine Terrace Massing',
          description: 'Five stone Shikhara towers balanced across a shared load-distributing stone terrace.',
          seismic_resilience_note: 'Independent stone towers prevent pounding damage during ground motion.'
        }
      ]
    },
    images: [
      {
        id: 'img-pd-1',
        heritage_id: 'loc-panchadewal',
        image_url: '/assets/heritage/panchadewal-achham.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Clustered five dry-stone Shikhara towers of Panchadewal in Binayak, Achham',
        attribution: 'Sita Rawal / Achham Heritage Survey',
        is_primary: true
      }
    ],
    models_3d: [],
    reviews: [
      {
        id: 'rev-4',
        heritage_id: 'loc-panchadewal',
        reviewer_name: 'Er. Kabita Joshi',
        comment: 'Five dry-stone Shikhara towers standing side by side for over 700 years without a drop of cement—essential visiting for every Nepali architect.',
        score: 5,
        visit_date: '2026-11-02',
        created_at: '2026-11-03T08:30:00Z'
      }
    ],
    related_locations: []
  },
  {
    id: 'loc-tripurasundari',
    slug: 'tripurasundari-temple-baitadi',
    name: 'Tripurasundari (Ransaini Bhagwati) Temple',
    nepali_name: 'त्रिपुरासुन्दरी (रणसैनी भगवती) मन्दिर, बैतडी',
    province: 'Sudurpashchim Province',
    district: 'Baitadi',
    municipality: 'Dasharathchand Municipality',
    category_slug: 'hill-pagoda',
    category_name: 'Far-Western Hill Pagoda',
    marker_color: '#B68B40',
    latitude: 29.5558,
    longitude: 80.4150,
    elevation_m: 1610,
    short_description: 'Prominent hilltop Bhagwati sanctuary in Dasharathchand, Baitadi overlooking the Mahakali border hills, celebrated for its traditional pagoda woodwork, stone ritual courtyards, and vibrant Jatra.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: false,
    is_lesser_known: true,
    primary_image_url: '/assets/heritage/tripurasundari-baitadi.svg',
    has_3d_model: false,
    average_rating: 4.5,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: '16th–18th Century CE',
    architectural_style: 'Baitadi Hill Pagoda with Stone Courtyard Pavilions',
    approved_at: '2026-11-06T10:00:00Z',
    history: {
      id: 'hist-tripurasundari',
      heritage_id: 'loc-tripurasundari',
      historical_background: 'Established centuries ago as the guardian deity (Ransaini Bhagwati) of the Baitadi Chanda rulers, the temple draws devotees across the Nepal-Uttarakhand border.',
      regional_significance: 'Anchors the sacred Seven Bhagwati pilgrimage circuit of Baitadi and Darchula.',
      cultural_significance: 'Center of the grand Aswin/Kartik Jatra and Gaura celebrations featuring traditional Chhalia and Deuda performances.',
      estimated_era: '16th–18th Century CE',
      ruling_dynasty: 'Chanda / Doti Regional Rulers',
      key_festivals: 'Tripurasundari Jatra, Gaura Parba, Chaitra Dashain',
      source_attributions: 'Baitadi Cultural Heritage Survey; Ramesh Bhatta Field Notes.'
    },
    architecture: {
      id: 'arch-tripurasundari',
      heritage_id: 'loc-tripurasundari',
      architectural_style: 'Baitadi Hill Pagoda with Stone Courtyard Pavilions',
      building_typology: 'Hilltop Shakti Sanctuary',
      structural_system: 'Stone masonry core with multi-tiered timber and copper roof assembly.',
      foundation_system: 'Terraced stone retaining platform on hilltop crest.',
      wall_construction: 'Dressed stone and lime-plastered masonry walls.',
      roof_construction: 'Multi-tiered copper-clad pitched roofs with carved wooden eaves.',
      flooring_system: null, // Explicitly undocumented
      doors_and_windows: 'Carved Sal timber portals with brass repoussé plaques.',
      structural_spatial_characteristics: 'Elevated hilltop courtyard flanked by traditional pilgrim shelters (Dharmashalas) and sacrificial stone altars.',
      traditional_craftsmanship: 'Mahakali-corridor wood and stone artisans.',
      ornamentation_detailing: 'Lion guardians, brass bells, and carved wooden struts.',
      conservation_condition: 'Good — Active community stewardship.',
      restoration_requirements: 'Documentation of historic timber joinery before routine repainting.',
      materials: [],
      techniques: []
    },
    images: [
      {
        id: 'img-tr-1',
        heritage_id: 'loc-tripurasundari',
        image_url: '/assets/heritage/tripurasundari-baitadi.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Hilltop sanctuary of Tripurasundari Bhagwati in Gothalapani, Baitadi',
        attribution: 'Ramesh Bhatta Photography',
        is_primary: true
      }
    ],
    models_3d: [],
    reviews: [],
    related_locations: []
  },
  {
    id: 'loc-malikarjun',
    slug: 'shailyashikhar-malikarjun-darchula',
    name: 'Shailyashikhar Malikarjun Dham',
    nepali_name: 'शैल्यशिखर मालिकार्जुन धाम, दार्चुला',
    province: 'Sudurpashchim Province',
    district: 'Darchula',
    municipality: 'Malikarjun Rural Municipality',
    category_slug: 'sacred-landscape',
    category_name: 'Sacred Alpine Sanctuary',
    marker_color: '#2C4C3E',
    latitude: 29.7331,
    longitude: 80.4364,
    elevation_m: 2150,
    short_description: 'Sacred Himalayan Shaiva-Shakta sanctuary in Darchula pairing the slate-and-timber Malikarjun Temple at Mad village with the high-altitude limestone cliff shrine of Shailyashikhar Peak.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: false,
    is_lesser_known: true,
    primary_image_url: '/assets/heritage/malikarjun-darchula.svg',
    has_3d_model: false,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 1,
    estimated_era: 'Ancient Himalayan Shaiva Tradition',
    architectural_style: 'Himalayan Slate-and-Timber Shrine & Sacred Cliff Sanctuary',
    approved_at: '2026-11-07T10:00:00Z',
    history: {
      id: 'hist-malikarjun',
      heritage_id: 'loc-malikarjun',
      historical_background: 'Recognized as one of the twelve sacred Jyotirlinga-affiliated Himalayan seats in regional tradition, linking the lower Malikarjun shrine (1,950m) with the sacred rock cleft of Shailyashikhar (3,180m).',
      regional_significance: 'Designated by the Government of Nepal among the nation\'s premier cultural and spiritual destinations.',
      cultural_significance: 'Pilgrims observe strict ascetic vows before ascending the vertical limestone trail during Asar Shukla Chaturdashi and Kartik Shukla.',
      estimated_era: 'Ancient Himalayan Shaiva Tradition',
      ruling_dynasty: 'Katyuri / Darchula Pal Rulers',
      key_festivals: 'Shailyashikhar Puja (Asar Chaturdashi & Kartik Trayodashi), Gaura',
      source_attributions: 'Malikarjun Rural Municipality Cultural Dossier.'
    },
    architecture: {
      id: 'arch-malikarjun',
      heritage_id: 'loc-malikarjun',
      architectural_style: 'Himalayan Slate-and-Timber Shrine & Sacred Cliff Sanctuary',
      building_typology: 'Dual-Altitude Sanctuary (Valley Temple + High-Mountain Rock Shrine)',
      structural_system: 'Coursed stone masonry with seismic timber tie-beams (Kath-Kuni / Kumaoni hill influence).',
      foundation_system: 'Stepped stone terrace cut into mountain slope.',
      wall_construction: 'Local limestone and quartzite blocks laced with Deodar timber runners.',
      roof_construction: 'Steeply pitched gable-and-pagoda roof clad in heavy hand-split Himalayan slate to shed snow and monsoon rain.',
      flooring_system: 'Natural slate flagstones.',
      doors_and_windows: 'Carved Deodar wood portals and latticework screens.',
      structural_spatial_characteristics: 'Harmonic integration of built stone-and-slate temple architecture with the raw geological monumentality of Shailyashikhar peak.',
      traditional_craftsmanship: 'Darchula-Byans highland stone and timber builders.',
      ornamentation_detailing: 'Carved wooden bargeboards, stone Shiva Lingam sanctum, and ritual copper trident (Trishul) installations.',
      conservation_condition: 'Good — Trail and lower temple are well preserved.',
      restoration_requirements: 'Eco-sensitive stone trail maintenance along the steep Shailyashikhar ascent.',
      materials: [],
      techniques: []
    },
    images: [
      {
        id: 'img-mk-1',
        heritage_id: 'loc-malikarjun',
        image_url: '/assets/heritage/malikarjun-darchula.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'Slate-roofed Malikarjun sanctuary beneath the limestone cliffs of Shailyashikhar, Darchula',
        attribution: 'Ramesh Bhatta / Darchula Archive',
        is_primary: true
      }
    ],
    models_3d: [],
    reviews: [],
    related_locations: []
  },
  {
    id: 'loc-badimalika',
    slug: 'badimalika-khaptad-sacred-corridor',
    name: 'Badimalika & Khaptad Sacred Alpine Corridor',
    nepali_name: 'बडीमालिका तथा खप्तड सांस्कृतिक सम्पदा क्षेत्र',
    province: 'Sudurpashchim Province',
    district: 'Bajura',
    municipality: 'Triveni Municipality',
    category_slug: 'sacred-landscape',
    category_name: 'Sacred Alpine Sanctuary',
    marker_color: '#2C4C3E',
    latitude: 29.3833,
    longitude: 81.5000,
    elevation_m: 4210,
    short_description: 'High-altitude spiritual and vernacular heritage landscape spanning 3,000m to 4,210m across Bajura and Bajhang, uniting the open-air stone sanctum of Badimalika with Khaptad Baba\'s timber-and-stone Ashram.',
    historical_importance_tier: 'NATIONAL',
    verification_status: 'APPROVED',
    is_featured: true,
    is_lesser_known: true,
    primary_image_url: '/assets/heritage/badimalika-bajura.svg',
    has_3d_model: false,
    average_rating: 5.0,
    rating_count: 1,
    favorite_count: 2,
    estimated_era: 'Ancient Puranic / 20th Century Ashram Architecture',
    architectural_style: 'High-Alpine Dry-Stone Sanctum & Highland Timber Hermitage',
    approved_at: '2026-11-09T10:00:00Z',
    history: {
      id: 'hist-badimalika',
      heritage_id: 'loc-badimalika',
      historical_background: 'Revered in the Swasthani Brata Katha as the Shaktipeeth where Sati Devi\'s left shoulder fell. Every Janai Purnima, official state ritual processions (Sarkari Doli) converge from both Bajura and Jumla/Kalikot.',
      regional_significance: 'Spans the newly declared Badimalika-Ramaroshan and Khaptad conservation belt bridging four hill/mountain districts.',
      cultural_significance: 'Represents a living synthesis of high-Himalayan ecological stewardship and ancient trans-district pilgrimage.',
      estimated_era: 'Ancient Puranic / 20th Century Ashram Architecture',
      ruling_dynasty: 'Bajura & Jumla Royal / Community Patronage',
      key_festivals: 'Badimalika Mai Jatra (Janai Purnima), Ganga Dashahara (Khaptad)',
      source_attributions: 'NTNC Conservation Reports; Bajura District Cultural Profile.'
    },
    architecture: {
      id: 'arch-badimalika',
      heritage_id: 'loc-badimalika',
      architectural_style: 'High-Alpine Dry-Stone Sanctum & Highland Timber Hermitage',
      building_typology: '4,210m Open-Peak Stone Shrine, Pilgrim Pati Shelters & Alpine Ashram',
      structural_system: 'Low-profile wind-resistant dry-stone walls anchored to alpine ridge rock.',
      foundation_system: 'Frost-resistant dry-stone rubble bed.',
      wall_construction: 'Heavy dry-stacked alpine gneiss and slate blocks designed to survive sub-zero freeze-thaw cycles and 120 km/h ridge winds.',
      roof_construction: 'Low-pitched slate and copper canopy over the main sanctum; steep snow-shedding timber roof at Khaptad Ashram.',
      flooring_system: 'Alpine flagstone paving.',
      doors_and_windows: null, // Open-air sanctum / undocumented
      structural_spatial_characteristics: 'Linear ridge-crest pilgrimage sequence passing through 22 lush alpine meadows (Patans) and stone-built resting shelters.',
      traditional_craftsmanship: 'Highland Bajura and Bajhang pastoral stone builders.',
      ornamentation_detailing: 'Hundreds of votive bronze bells, iron tridents, and carved stone boundary markers.',
      conservation_condition: 'Vulnerable to extreme alpine frost heave and seasonal pilgrim pressure.',
      restoration_requirements: 'Frost-resilient dry-stone shelter restoration along the Triveni-Badimalika ridge.',
      materials: [],
      techniques: []
    },
    images: [
      {
        id: 'img-bm-1',
        heritage_id: 'loc-badimalika',
        image_url: '/assets/heritage/badimalika-bajura.svg',
        image_type: 'PHOTOGRAPH',
        caption: 'High-altitude stone sanctum of Badimalika at 4,210m above the Triveni Patan meadows, Bajura',
        attribution: 'Itihas High-Altitude Survey',
        is_primary: true
      }
    ],
    models_3d: [],
    reviews: [],
    related_locations: []
  }
];

export const SEED_CONTRIBUTIONS: ContributionRecord[] = [
  {
    id: 'contrib-pending-1',
    contributor_id: 'u-contrib-2',
    contributor_name: 'Ramesh Bhatta',
    contributor_email: 'ramesh.bhatta@itihasuncovered.org.np',
    submission_type: 'NEW_LOCATION',
    place_name: 'Garbhakot Rana-Era Hill Durbar',
    province: 'Sudurpashchim Province',
    district: 'Kailali',
    municipality: 'Chure Rural Municipality',
    latitude: 28.9850,
    longitude: 80.6550,
    category_slug: 'vernacular-durbar',
    historical_description: 'Built in 1984 BS (1927 CE) by General Khadga Shamsher Rana as a strategic hill palace between the Terai plains and Doti hills.',
    cultural_importance: 'Historic administrative and trade transit center connecting Kailali with the Seti hills.',
    architectural_importance: '52-windowed neo-classical and hill-vernacular hybrid palace utilizing baked Lakhori bricks, lime-surkhi mortar, and carved Sal wood verandahs.',
    construction_materials_techniques: 'Lakhori brick masonry, Black Gram & Lime-Surkhi mortar (Bajra), and seasoned Sal timber colonnades.',
    image_urls: ['/assets/heritage/garbhakot-durbar.svg'],
    references_evidence: 'Chure Rural Municipality Heritage Inventory 2081 BS; Local Elder Oral History.',
    status: 'PENDING_VERIFICATION',
    admin_feedback: null,
    created_at: '2026-11-11T15:30:00Z',
    updated_at: '2026-11-11T15:30:00Z'
  },
  {
    id: 'contrib-pending-2',
    contributor_id: 'u-contrib-3',
    contributor_name: 'Sita Rawal',
    contributor_email: 'sita.rawal@itihasuncovered.org.np',
    submission_type: 'NEW_LOCATION',
    place_name: 'Uku Mahal & Katyuri Stone Inscription Ruins',
    province: 'Sudurpashchim Province',
    district: 'Darchula',
    municipality: 'Malikarjun Rural Municipality',
    latitude: 29.6820,
    longitude: 80.3790,
    category_slug: 'fortress-kot',
    historical_description: 'Medieval royal palace ruins of the Katyuri/Pal dynasty near the Mahakali river bank containing Sanskrit stone inscriptions of King Bharti Pal.',
    cultural_importance: 'Crucial epigraphic link documenting the genealogy of medieval Darchula and Askot rulers.',
    architectural_importance: 'Dry-stone palace foundation terraces, carved stone pillar bases, and inscribed steles.',
    construction_materials_techniques: 'Dressed river-terrace sandstone, dry-stone coursed masonry, and carved epigraphic slabs.',
    image_urls: ['/assets/heritage/malikarjun-darchula.svg'],
    references_evidence: 'Department of Archaeology Epigraphy Bulletin; Darchula Field Survey.',
    status: 'PENDING_VERIFICATION',
    admin_feedback: null,
    created_at: '2026-11-12T07:45:00Z',
    updated_at: '2026-11-12T07:45:00Z'
  },
  {
    id: 'contrib-approved-1',
    contributor_id: 'u-contrib-1',
    contributor_name: 'Er. Kabita Joshi',
    contributor_email: 'kabita.joshi@itihasuncovered.org.np',
    target_heritage_id: 'loc-panchadewal',
    submission_type: 'ARCHITECTURAL_ADDITION',
    place_name: 'Panchadewal Stone Temple Ensemble',
    province: 'Sudurpashchim Province',
    district: 'Achham',
    municipality: 'Panchadewal Binayak Municipality',
    latitude: 29.1167,
    longitude: 81.3833,
    category_slug: 'stone-dewal',
    historical_description: 'Verified structural measurement of the five Khasa-Malla Shikhara towers and adjacent stone Naula water reservoir.',
    cultural_importance: 'Documents the intact Panchayatana layout.',
    architectural_importance: 'Measured corbelled vault geometry and Ratha wall offsets.',
    construction_materials_techniques: 'Dry-stacked sandstone ashlar blocks.',
    image_urls: ['/assets/heritage/panchadewal-achham.svg'],
    references_evidence: 'Field total-station survey notes, Achham 2082 BS.',
    status: 'APPROVED',
    admin_feedback: 'Verified against DoA Western Nepal monument register and approved for public display.',
    created_at: '2026-11-04T08:00:00Z',
    updated_at: '2026-11-04T10:00:00Z'
  }
];

export const SEED_VERIFICATION_LOGS: VerificationAuditRecord[] = [
  {
    id: 'ver-log-1',
    contribution_id: 'contrib-approved-1',
    place_name: 'Panchadewal Stone Temple Ensemble',
    admin_name: 'Ar. Prakash Saud',
    action: 'APPROVED',
    review_notes: 'Verified against DoA Western Nepal monument register and approved for public display.',
    created_at: '2026-11-04T10:00:00Z'
  }
];
