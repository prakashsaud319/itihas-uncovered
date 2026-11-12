-- ============================================================================
-- ITIHAS UNCOVERED – Verified Sudurpashchim Province Seed Dataset
-- ============================================================================

-- 1. Seed Users
INSERT INTO public.users (email, full_name, role, district, bio) VALUES
  ('admin@itihasuncovered.org.np', 'Ar. Prakash Saud', 'ADMIN', 'Dadeldhura', 'Lead Conservation Architect & Heritage Verification Chair for Sudurpashchim Province.'),
  ('kabita.joshi@itihasuncovered.org.np', 'Er. Kabita Joshi', 'CONTRIBUTOR', 'Doti', 'Structural Engineer researching dry-stone Dewal seismic resilience in Western Nepal.'),
  ('ramesh.bhatta@itihasuncovered.org.np', 'Ramesh Bhatta', 'CONTRIBUTOR', 'Baitadi', 'Cultural historian & architectural photographer documenting Mahakali corridor shrines.'),
  ('sita.rawal@itihasuncovered.org.np', 'Sita Rawal', 'CONTRIBUTOR', 'Achham', 'Field researcher cataloging medieval Khasa-Malla stone inscriptions and Naula water spouts.')
ON CONFLICT (email) DO NOTHING;

-- 2. Seed All 9 Districts of Sudurpashchim Province
INSERT INTO public.regions_districts_municipalities (province, district, municipality, center_lat, center_lng, description) VALUES
  ('Sudurpashchim Province', 'Dadeldhura', 'Ajaymeru Rural Municipality', 29.3350, 80.4950, 'Historic heartland of the Katyuri and Doti kingdom capitals, renowned for medieval stone Dewals and ridge forts.'),
  ('Sudurpashchim Province', 'Dadeldhura', 'Amargadhi Municipality', 29.3019, 80.5886, 'Administrative headquarters housing the 1790 CE Amargadhi Fort and sacred Ugratara Bhagwati pine sanctuary.'),
  ('Sudurpashchim Province', 'Doti', 'Dipayal Silgadhi Municipality', 29.2636, 80.9858, 'Ancient administrative seat of the Doti Kingdom along the Seti River valley and Shaileshwari ridge.'),
  ('Sudurpashchim Province', 'Achham', 'Panchadewal Binayak Municipality', 29.1167, 81.3833, 'Karnali-basin highland famous for the five clustered Khasa-Malla dry-stone Shikhara Dewals.'),
  ('Sudurpashchim Province', 'Achham', 'Ramaroshan Rural Municipality', 29.2150, 81.4650, 'High-altitude wetland sanctuary of 12 glacial lakes (Bara Banda, Aathara Khanda) and sacred stone shrines.'),
  ('Sudurpashchim Province', 'Baitadi', 'Dasharathchand Municipality', 29.5558, 80.4150, 'Border hill district home to the revered Tripurasundari and Ninglashaini Bhagwati pagoda complexes.'),
  ('Sudurpashchim Province', 'Darchula', 'Malikarjun Rural Municipality', 29.7331, 80.4364, 'Dramatic Himalayan frontier beneath Shailyashikhar Peak and Api Nampa conservation corridor.'),
  ('Sudurpashchim Province', 'Bajura', 'Triveni Municipality', 29.3833, 81.5000, 'Alpine pilgrimage ridge reaching 4,200m at Badimalika Bhagwati Sanctuary.'),
  ('Sudurpashchim Province', 'Bajhang', 'Khaptadchhanna Rural Municipality', 29.3861, 81.1444, 'Sub-alpine plateau of Khaptad National Park, Khaptad Baba Ashram, and Surma Sarovar trail.'),
  ('Sudurpashchim Province', 'Kailali', 'Chure Rural Municipality', 28.9850, 80.6550, 'Siwalik foothills housing the historic Garbhakot Rana-era timber-and-brick Durbar complex.'),
  ('Sudurpashchim Province', 'Kanchanpur', 'Bedkot Municipality', 29.0180, 80.2640, 'Chure-Terai transition zone containing Bedkot Tal and ancient Ghatal Baba stone sanctums.')
ON CONFLICT (province, district, municipality) DO NOTHING;

-- 3. Seed Architectural & Heritage Categories
INSERT INTO public.heritage_categories (slug, name, description, marker_color, icon_name) VALUES
  ('stone-dewal', 'Katyuri Stone Dewal', '11th–14th century mortarless dressed-stone Nagara Shikhara temples with corbelled roofs and Amalaka crowns.', '#C85A32', 'shikhara'),
  ('hill-pagoda', 'Far-Western Hill Pagoda', 'Multi-tiered slate and copper-roofed sanctuaries with carved Sal timber struts (Tundals) and stone courtyards.', '#B68B40', 'pagoda'),
  ('fortress-kot', 'Fortress & Palace-Kot', 'Strategic ridge-top military and royal fortifications built of interlocked dry/mud-stone ramparts and bastions.', '#4A5568', 'fortress'),
  ('sacred-landscape', 'Sacred Alpine Sanctuary', 'High-altitude pilgrimage corridors combining open-air stone sanctums, timber hermitages, and glacial lakes.', '#2C4C3E', 'mountain'),
  ('vernacular-durbar', 'Vernacular Durbar & Naula', 'Historic hill palaces, stepped stone water reservoirs (Naulas), and traditional resting pavilions (Dharmashalas).', '#7B341E', 'arch')
ON CONFLICT (slug) DO NOTHING;

-- 4. Seed Heritage Locations & Relational Child Records via DO Block
DO $$
DECLARE
  u_admin UUID;
  u_kabita UUID;
  u_ramesh UUID;
  u_sita UUID;

  r_ajaymeru UUID;
  r_amargadhi UUID;
  r_dipayal UUID;
  r_binayak UUID;
  r_ramaroshan UUID;
  r_baitadi UUID;
  r_darchula UUID;
  r_bajura UUID;
  r_bajhang UUID;
  r_kailali UUID;

  c_dewal UUID;
  c_pagoda UUID;
  c_fort UUID;
  c_alpine UUID;
  c_vernacular UUID;

  h_ajaymerukot UUID;
  h_amargadhi UUID;
  h_ugratara UUID;
  h_shaileshwari UUID;
  h_panchadewal UUID;
  h_tripurasundari UUID;
  h_malikarjun UUID;
  h_badimalika UUID;

  a_ajaymerukot UUID;
  a_amargadhi UUID;
  a_ugratara UUID;
  a_shaileshwari UUID;
  a_panchadewal UUID;
  a_tripurasundari UUID;
  a_malikarjun UUID;
  a_badimalika UUID;

  contrib_1 UUID;
  contrib_2 UUID;
BEGIN
  SELECT id INTO u_admin FROM public.users WHERE email = 'admin@itihasuncovered.org.np';
  SELECT id INTO u_kabita FROM public.users WHERE email = 'kabita.joshi@itihasuncovered.org.np';
  SELECT id INTO u_ramesh FROM public.users WHERE email = 'ramesh.bhatta@itihasuncovered.org.np';
  SELECT id INTO u_sita FROM public.users WHERE email = 'sita.rawal@itihasuncovered.org.np';

  SELECT id INTO r_ajaymeru FROM public.regions_districts_municipalities WHERE municipality = 'Ajaymeru Rural Municipality';
  SELECT id INTO r_amargadhi FROM public.regions_districts_municipalities WHERE municipality = 'Amargadhi Municipality';
  SELECT id INTO r_dipayal FROM public.regions_districts_municipalities WHERE municipality = 'Dipayal Silgadhi Municipality';
  SELECT id INTO r_binayak FROM public.regions_districts_municipalities WHERE municipality = 'Panchadewal Binayak Municipality';
  SELECT id INTO r_ramaroshan FROM public.regions_districts_municipalities WHERE municipality = 'Ramaroshan Rural Municipality';
  SELECT id INTO r_baitadi FROM public.regions_districts_municipalities WHERE municipality = 'Dasharathchand Municipality';
  SELECT id INTO r_darchula FROM public.regions_districts_municipalities WHERE municipality = 'Malikarjun Rural Municipality';
  SELECT id INTO r_bajura FROM public.regions_districts_municipalities WHERE municipality = 'Triveni Municipality';
  SELECT id INTO r_bajhang FROM public.regions_districts_municipalities WHERE municipality = 'Khaptadchhanna Rural Municipality';
  SELECT id INTO r_kailali FROM public.regions_districts_municipalities WHERE municipality = 'Chure Rural Municipality';

  SELECT id INTO c_dewal FROM public.heritage_categories WHERE slug = 'stone-dewal';
  SELECT id INTO c_pagoda FROM public.heritage_categories WHERE slug = 'hill-pagoda';
  SELECT id INTO c_fort FROM public.heritage_categories WHERE slug = 'fortress-kot';
  SELECT id INTO c_alpine FROM public.heritage_categories WHERE slug = 'sacred-landscape';
  SELECT id INTO c_vernacular FROM public.heritage_categories WHERE slug = 'vernacular-durbar';

  -- ==========================================================================
  -- SITE 1: AJAYMERUKOT PALACE-FORT & STONE DEWALS (Dadeldhura)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'ajaymerukot-palace-fort',
    'Ajaymerukot Palace-Fort & Stone Dewals',
    'अजयमेरुकोट दरबार तथा देवल परिसर',
    r_ajaymeru, c_dewal, 29.3350, 80.4950, 1540,
    '13th-century medieval capital of the Katyuri/Doti kings featuring intricately carved dry-stone Nagara Dewals, fortified ridge ramparts, subterranean stone tunnels, and stepped Naula water reservoirs.',
    'NATIONAL', 'APPROVED', true, true, u_admin, now() - interval '14 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_ajaymerukot;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_ajaymerukot,
    'Constructed during the 13th century CE under King Nirayapaldeo of the Katyuri / early Doti dynasty (with copper-plate inscriptions dated to 1419 BS / 1362 CE), Ajaymerukot served as the winter and strategic seat of the autonomous Doti Kingdom before its relocation to Dipayal.',
    'Represents the political and architectural zenith of medieval Far-Western Nepal, linking the Khasa-Malla imperial network of the Karnali basin with Kumaoni Katyuri stone craftsmanship.',
    'Local oral epics (Bharo and Hudkeli ballads) celebrate the mythical artisans who carved the Dewals overnight with one hand. The site remains a focal point for Gaura Parba and Bisu Parba rituals.',
    '13th – 14th Century CE (1419 BS Inscriptions)',
    'Katyuri / Raika Doti Dynasty',
    'Gaura Parba, Bisu Parba, Baishakh Sankranti',
    'Department of Archaeology (DoA) Nepal Survey Reports; Copper-plate Inscriptions of King Nirayapaldeo (1419 BS).'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_ajaymerukot,
    'Katyuri Nagara-Shikhara Dry-Stone Dewal & Hill Fortification',
    'Royal Citadel (Kot), Stone Sanctuaries (Dewals), Stepped Water Spouts (Naulas) & Meeting Pavilion (Baithak)',
    'Load-bearing mortarless dressed ashlar stone masonry using gravity-interlocked corbelling and iron/stone dowel clamps (Sankal).',
    'Stepped stone plinth (Jagati) anchored directly onto excavated metamorphic bedrock ridges.',
    'Thick dry-stacked local sandstone and quartzite ashlar blocks (450mm–650mm thickness) laid in precision horizontal courses without lime or mud mortar.',
    'Curvilinear Nagara Shikhara tower terminated by a monolithic fluted circular stone disc (Amalaka) and stone finial; interior ceiling formed by diagonally corbelled stone slabs (Kadalika-karana).',
    'Heavy dressed flagstone paving over compacted stone rubble infill.',
    'Low monolithic carved stone doorframes (Garbhagriha threshold) oriented east toward the river gorge; absence of windows to maintain structural integrity of the stone tower.',
    'Tripartite vertical elevation (Bada, Gandi, Mastaka) organized along a steep defensible river meander ridge with a 275-stepped subterranean tunnel descending to the Guad River.',
    'Master Katyuri stone-carvers (Silpakars) utilizing chisels and iron wedges to achieve sub-millimeter joints.',
    'Deep relief carvings of lotus rosettes (Padma), geometric diamond friezes, mythical Makara gargoyles, and Shaiva-Shakta guardian figures.',
    'Vulnerable — Upper palace ramparts are partially collapsed; two stone Dewals remain standing near the river terrace while carved stone fragments are scattered across the site.',
    'Requires non-invasive anastylosis (re-assembly of original fallen stone blocks), 3D laser photogrammetry documentation, and bedrock drainage stabilization without Portland cement.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_ajaymerukot;

  IF a_ajaymerukot IS NOT NULL THEN
    INSERT INTO public.construction_materials (architectural_detail_id, material_name, local_name, structural_role, notes) VALUES
      (a_ajaymerukot, 'Metamorphic Quartzite & Fine Sandstone', 'Dhunga / Silauto Stone', 'Primary load-bearing ashlar blocks & carved reliefs', 'Quarried from adjacent Seti-Mahakali ridge outcrops'),
      (a_ajaymerukot, 'Wrought Iron Dowel Clamps', 'Falamko Sankal', 'Horizontal shear keys locking stone courses against seismic shake', 'Embedded inside carved mortise pockets'),
      (a_ajaymerukot, 'Slate Flagstones', 'Patthar / Slate', 'Plinth paving and subterranean water conduit lining', 'High water-resistance');

    INSERT INTO public.construction_techniques (architectural_detail_id, technique_name, description, seismic_resilience_note) VALUES
      (a_ajaymerukot, 'Mortarless Ashlar Interlocking (Dry Masonry)', 'Precision-dressed stone blocks stacked without mortar so frictional interfaces dissipate earthquake energy via micro-slippage.', 'Survived major Himalayan seismic events over 700 years without brittle mortar fracture.'),
      (a_ajaymerukot, 'Corbelled Stone Vaulting (Kadalika-karana)', 'Successive stone courses project inward in alternating square and diagonal tiers to close the sanctum ceiling.', 'Eliminates lateral outward thrust common in true arches.');
  END IF;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_ajaymerukot, '/assets/heritage/ajaymerukot-dewal.svg', 'PHOTOGRAPH', 'Elevation & carved Nagara Shikhara profile of the surviving Ajaymerukot Stone Dewal', 'Itihas Architectural Survey / DoA Archive', true),
    (h_ajaymerukot, '/assets/heritage/ajaymerukot-plan.svg', 'MEASURED_DRAWING', 'Measured architectural plan & corbelled section of the Garbhagriha sanctum', 'Sudurpashchim Heritage Documentation Unit', false);

  INSERT INTO public.heritage_3d_models (
    heritage_id, title, subtitle, model_url, model_format, architectural_summary,
    material_breakdown, historical_context, poly_count, hotspots_json, is_verified
  ) VALUES (
    h_ajaymerukot,
    'Ajaymerukot Katyuri Stone Dewal (3D Reconstruction)',
    '13th-Century Dry-Stone Nagara Shikhara Sanctuary',
    '/models/ajaymerukot-dewal.glb',
    'GLB',
    'Interactive 3D structural massing model illustrating the stepped Jagati plinth, cube-proportioned Garbhagriha sanctum, 5-tiered curvilinear Shikhara tower, and crowning fluted Amalaka stone disc.',
    '100% dry-stacked dressed quartzite and fine-grained sandstone blocks interlocked with wrought-iron shear clamps.',
    'Built circa 13th–14th century CE as the royal ritual centerpiece of the Katyuri/Doti capital at Ajaymerukot, Dadeldhura.',
    18400,
    '[
      {"id":"hs-amalaka","label":"Amalaka & Kalasha Crown","position":[0,4.6,0],"detail":"Monolithic fluted circular stone disc locking the top corbelled courses of the Shikhara."},
      {"id":"hs-shikhara","label":"Curvilinear Nagara Shikhara","position":[0.9,2.8,0.9],"detail":"Dry-stacked horizontal stone tiers with carved chaitya-arch (Gavaksha) motifs."},
      {"id":"hs-garbhagriha","label":"Garbhagriha Sanctum Entrance","position":[0,1.2,1.45],"detail":"East-facing monolithic stone doorway with carved lotus lintel and high sill."},
      {"id":"hs-jagati","label":"Stepped Jagati Plinth","position":[1.6,0.3,1.6],"detail":"Three-tiered dressed stone foundation platform anchored to bedrock."}
    ]'::jsonb,
    true
  );

  -- ==========================================================================
  -- SITE 2: AMARGADHI FORT (KILLA) (Dadeldhura)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'amargadhi-fort-dadeldhura',
    'Amargadhi Fort (Killa)',
    'अमरगढी किल्ला',
    r_amargadhi, c_fort, 29.3019, 80.5886, 1910,
    'Historic 1790 CE hill fortress constructed by Badakaji Amar Singh Thapa during the unification of Nepal, featuring concentric dressed-stone ramparts, angled musket embrasures, and underground munitions chambers.',
    'NATIONAL', 'APPROVED', true, false, u_admin, now() - interval '12 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_amargadhi;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_amargadhi,
    'Built on 31 Bhadra 1847 BS (1790 CE) under Supreme Commander Badakaji Amar Singh Thapa following the Gorkhali victory over the Doti Kingdom. It served as the western military command headquarters during the expansion toward Kumaon-Garhwal and the 1814–1816 Anglo-Nepalese War.',
    'Commands a 360-degree strategic vantage over the Mahabharat range and Mahakali-Seti military corridors.',
    'Houses the historic Ugrabhairav shrine inside the inner citadel where traditional military Kot Puja and DashainPhulpati honors are performed.',
    '1790 CE (1847 BS)',
    'Shah / Gorkhali Unification Era',
    'Dashain Fulpati Military Procession, Kot Puja',
    'Nepali Army Military History Archive; Amargadhi Municipality Heritage Register.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_amargadhi,
    'Gorkhali Himalayan Military Fortification (Gadhi Architecture)',
    'Concentric Ridge-Top Military Fortress & Armory',
    'Massive battered dry-and-mud stone gravity retaining ramparts (up to 1.8m thick at base) with internal timber bracing.',
    'Direct bedrock trenching along the natural contour of the lion-head ridge.',
    'Double-wythe dressed granite and greywacke stone masonry with compacted stone core and splayed firing embrasures (Khopa).',
    'Internal command quarters and watch-post roofs framed in seasoned Sal timber and clad with thick overlapping local slate slabs.',
    'Stone-flagged parade courtyard with perimeter drainage channels.',
    'Heavy iron-studded Sal timber fortification gates with recessed timber crossbar locks (Aglo).',
    'Polygonal star-adapted perimeter featuring 22 defensive bastions/watch-points, underground tunnel networks, and a central Bhairav sanctum.',
    'Military mason-engineers combining Katyuri dry-stone techniques with 18th-century Gorkhali artillery defense geometry.',
    'Austere functional military stonework accented by carved stone lintels over the inner command gateway.',
    'Fair — Main perimeter stone walls are intact; interior historic barracks and subterranean passages require structural consolidation.',
    'Authentic lime-surkhi and dry-stone repointing; removal of modern concrete walkway additions.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_amargadhi;

  IF a_amargadhi IS NOT NULL THEN
    INSERT INTO public.construction_materials (architectural_detail_id, material_name, local_name, structural_role, notes) VALUES
      (a_amargadhi, 'Dressed Greywacke & Granite Blocks', 'Killa Dhunga', '1.8m-thick defensive perimeter ramparts', 'Battered outer slope for artillery deflection'),
      (a_amargadhi, 'Seasoned Sal Timber', 'Salko Kath', 'Fortified gateway portals, lintels & roof trusses', 'High rot and impact resistance');

    INSERT INTO public.construction_techniques (architectural_detail_id, technique_name, description, seismic_resilience_note) VALUES
      (a_amargadhi, 'Battered Double-Wythe Rampart Masonry', 'Inward-sloping outer stone wall faces filled with interlocking rubble core to resist both cannon impact and hillside soil pressure.', 'Wide base-to-height ratio provides exceptional overturning stability.');
  END IF;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_amargadhi, '/assets/heritage/amargadhi-fort.svg', 'PHOTOGRAPH', 'Concentric stone ramparts and ridge bastion of Amargadhi Fort at 1,910m', 'Amargadhi Heritage Archive', true);

  INSERT INTO public.heritage_3d_models (
    heritage_id, title, subtitle, model_url, model_format, architectural_summary,
    material_breakdown, historical_context, poly_count, hotspots_json, is_verified
  ) VALUES (
    h_amargadhi,
    'Amargadhi Fort (Killa) – Defensive Bastion 3D Model',
    '1790 CE Gorkhali Ridge-Top Military Fortress',
    '/models/amargadhi-fort.glb',
    'GLB',
    '3D architectural model demonstrating the polygonal stone ramparts, corner watch-bastions, recessed musket firing ports, and central Ugrabhairav courtyard.',
    'Dressed greywacke/granite stone blocks, Sal timber gate framing, and hand-split slate roofing.',
    'Constructed in 1790 CE by Badakaji Amar Singh Thapa as the western command citadel.',
    16200,
    '[
      {"id":"hs-bastion","label":"Polygonal Corner Bastion","position":[2.2,1.6,2.2],"detail":"Battered dressed-stone bastion providing interlocking fields of fire along the ridge."},
      {"id":"hs-gate","label":"Fortified Sal-Timber Gateway","position":[0,1.0,2.5],"detail":"Recessed stone portal with heavy timber doors and overhead guard gallery."},
      {"id":"hs-keep","label":"Central Command & Ugrabhairav Shrine","position":[0,2.4,0],"detail":"Slate-roofed inner command pavilion and sacred military shrine."}
    ]'::jsonb,
    true
  );

  -- ==========================================================================
  -- SITE 3: UGRATARA BHAGWATI TEMPLE (Dadeldhura)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'ugratara-bhagwati-temple',
    'Ugratara Bhagwati Temple',
    'उग्रतारा भगवती मन्दिर',
    r_amargadhi, c_pagoda, 29.3342, 80.5694, 1820,
    'Revered multi-tiered hill pagoda shrine nestled within an ancient Deodar and pine forest in Dadeldhura, showcasing Khas-Kumaoni carved timber struts, copper-gilt roofs, and stone ritual plazas.',
    'NATIONAL', 'APPROVED', true, false, u_admin, now() - interval '10 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_ugratara;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_ugratara,
    'Rooted in ancient Shakta traditions of the Doti kingdom, legend holds that the self-manifested idol of Goddess Ugratara emerged when a local farmer''s plow struck a bleeding stone in the Latauli forest.',
    'Regarded as one of the Nine Sacred Bhagwati (Nau Bhagwati) sisters of Sudurpashchim Province.',
    'The annual Dehi Jatra on Kartik Shukla Purnima draws tens of thousands of pilgrims and traditional Chhalia sword-dancers from across Far-Western Nepal and Kumaon.',
    'Medieval Origin (Reconstructed 18th–20th Century)',
    'Doti / Shah Period Patronage',
    'Ugratara Dehi Jatra (Kartik Purnima), Maha Ashtami, Gaura Parba',
    'Ugratara Chhetri Vikas Samiti Records; Sudurpashchim Cultural Gazetteer.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_ugratara,
    'Sudurpashchim Multi-Tiered Hill Pagoda',
    'Freestanding Shakta Sanctuary within Forested Courtyard Compound',
    'Composite stone-and-brick load-bearing core surrounded by a carved timber colonnade and tiered cantilevered roof trusses.',
    'Raised stepped stone plinth clad in dressed sandstone slabs.',
    'Thick masonry sanctum walls braced with horizontal timber ring-beams and lime-surkhi render.',
    'Three diminishing square pitched roof tiers clad in hand-beaten copper sheets, supported by inclined carved Sal wood struts (Tundals) and crowned by a gilded brass Gajur.',
    'Dressed stone courtyard flagstones designed for ritual circumambulation (Pradakshina).',
    'Intricately carved triple-bay wooden Torana doorway plated with repoussé brass and copper motifs.',
    'Axial approach through ceremonial entrance gates leading to a central square sanctuary surrounded by pilgrim Pati shelters and sacred Deodar groves.',
    'Blend of local Doteli woodcarvers and traditional Newar-influenced metal repoussé artisans.',
    'Suspended brass bells (Ghanta), carved peacock and Devi strut figures, and hammered copper cornice bells.',
    'Good — Well maintained by the temple trust, though surrounding concrete structures encroach upon the historic forest ambiance.',
    'Preserve the traditional timber-and-stone Dharmashalas and restrict unharmonious concrete construction within the sacred grove buffer zone.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_ugratara;

  IF a_ugratara IS NOT NULL THEN
    INSERT INTO public.construction_materials (architectural_detail_id, material_name, local_name, structural_role, notes) VALUES
      (a_ugratara, 'Hand-Beaten Copper Sheet', 'Tamako Chhana', 'Multi-tiered pagoda roof weatherproofing', 'Patina protects against monsoon moisture'),
      (a_ugratara, 'Carved Sal & Deodar Timber', 'Sal / Devdar Kath', 'Inclined roof struts (Tundals), pillars & Torana', 'Aromatic resinous highland timber');

    INSERT INTO public.construction_techniques (architectural_detail_id, technique_name, description, seismic_resilience_note) VALUES
      (a_ugratara, 'Cantilevered Timber Pagoda Framing', 'Interlocking pegged wooden rafters and angled struts distribute heavy roof loads flexibly onto the core masonry.', 'Timber joinery absorbs lateral seismic sway without rigid shear failure.');
  END IF;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_ugratara, '/assets/heritage/ugratara-pagoda.svg', 'PHOTOGRAPH', 'Three-tiered copper-roofed pagoda of Ugratara Bhagwati amidst Dadeldhura pine groves', 'Itihas Field Documentation', true);

  INSERT INTO public.heritage_3d_models (
    heritage_id, title, subtitle, model_url, model_format, architectural_summary,
    material_breakdown, historical_context, poly_count, hotspots_json, is_verified
  ) VALUES (
    h_ugratara,
    'Ugratara Bhagwati – 3-Tiered Hill Pagoda 3D Model',
    'Traditional Far-Western Multi-Roofed Shakti Sanctuary',
    '/models/ugratara-pagoda.glb',
    'GLB',
    'Interactive 3D architectural model showcasing the raised stone plinth, colonnaded circumambulatory veranda, three diminishing pitched copper roofs, angled Tundal struts, and gilded Gajur pinnacle.',
    'Dressed stone base, seasoned Sal/Deodar timber structural framing, and hand-beaten copper roof sheets.',
    'One of the nine supreme Bhagwati shrines of Sudurpashchim Province in Amargadhi, Dadeldhura.',
    19800,
    '[
      {"id":"hs-gajur","label":"Gilded Brass Gajur Finial","position":[0,5.1,0],"detail":"Sacred pinnacle composed of lotus base, bell, and Kalasha vessel."},
      {"id":"hs-tiers","label":"Triple Pitched Copper Roofs","position":[1.3,3.2,1.3],"detail":"Overhanging eaves protecting the timber core from heavy hill monsoons."},
      {"id":"hs-tundal","label":"Carved Sal Timber Struts (Tundals)","position":[1.1,2.2,1.1],"detail":"Inclined structural brackets carved with protective Shakta deities."},
      {"id":"hs-pradakshina","label":"Colonnaded Pradakshina Veranda","position":[0,1.0,1.7],"detail":"Stone-floored ambulatory arcade around the central sanctum."}
    ]'::jsonb,
    true
  );

  -- ==========================================================================
  -- SITE 4: SHAILESHWARI TEMPLE COMPLEX (Silgadhi, Doti)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'shaileshwari-temple-doti',
    'Shaileshwari Temple Complex',
    'शैलेश्वरी मन्दिर परिसर, सिलगढी',
    r_dipayal, c_pagoda, 29.2636, 80.9858, 1360,
    'Ancient Shaiva-Shakta pilgrimage complex in Silgadhi, Doti mentioned in the Manas Khanda of the Skanda Purana, integrating a twin-tiered pagoda sanctuary with medieval stone shrines and Masta altars.',
    'NATIONAL', 'APPROVED', true, false, u_kabita, now() - interval '9 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_shaileshwari;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_shaileshwari,
    'Revered in the Skanda Purana (Manas Khanda) as the site where Goddess Parvati and Lord Shiva resided as Shaileshwari after their marriage. Historically patronized by the Raika Kings of Doti and later Shah monarchs.',
    'Anchors the historic hill town of Silgadhi, which served as the administrative gateway of Far-Western Nepal during the Rana and Shah eras.',
    'Uniquely synthesizes classical Puranic Shaiva-Shakta worship with indigenous Khas-Doteli Masta spirit traditions.',
    'Ancient Puranic Origin / 18th Century Renovation',
    'Raika Doti Kings & Shah Dynasty',
    'Shaileshwari Jatra (Bhadra Purnima), Gaura Parba, Shivaratri',
    'Skanda Purana (Manas Khanda); Shaileshwari Area Development Committee.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_shaileshwari,
    'Twin-Tiered Pagoda & Auxiliary Stone Shrine Ensemble',
    'Walled Multi-Shrine Temple Courtyard (Mandir Parisar)',
    'Load-bearing stone and brick masonry with timber roof framing.',
    NULL, -- Intentionally NULL to demonstrate "Information not yet documented"
    'Whitewashed lime-plastered stone masonry walls with carved wooden cornices.',
    'Two-tiered pitched copper roof with decorative corner upturned eaves.',
    'Cut stone flagstone courtyard integrating satellite shrines (Chaturbhuj Narayan, Bhairab, Ganesh).',
    'Silver-and-brass clad sanctum portals with carved wooden Toranas.',
    'Clustered mandala courtyard layout where the central Shaileshwari pagoda is flanked by smaller stone Dewals and open ritual pavilions.',
    'Doteli stone and metal craft traditions.',
    'Repoussé metal Toranas, stone Nandi sculptures, and inscribed votive bells.',
    'Good — Actively maintained.',
    'Subsurface foundation documentation and archival cataloging of 18th-century votive bell inscriptions.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_shaileshwari;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_shaileshwari, '/assets/heritage/shaileshwari-doti.svg', 'PHOTOGRAPH', 'Twin-tiered Shaileshwari Pagoda and stone courtyard ensemble in Silgadhi, Doti', 'Er. Kabita Joshi / Itihas Archive', true);

  -- ==========================================================================
  -- SITE 5: PANCHADEWAL STONE TEMPLE COMPLEX (Binayak, Achham)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'panchadewal-binayak-achham',
    'Panchadewal Stone Temple Ensemble',
    'पञ्चदेवल स्मारक समूह, विनायक अछाम',
    r_binayak, c_dewal, 29.1167, 81.3833, 1480,
    'Extraordinary cluster of five 13th-century Khasa-Malla dry-stone Shikhara temples in Binayak, Achham built on a single raised terrace to symbolize the five Pandava brothers.',
    'NATIONAL', 'APPROVED', true, true, u_sita, now() - interval '8 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_panchadewal;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_panchadewal,
    'Built around the 13th–14th century CE during the height of the Khasa-Malla empire (circa 1280s CE), the five stone Dewals stand alongside an ancient stone water spout (Naula) in Binayak along the Karnali tributary ridge.',
    'One of the finest surviving multi-temple dry-stone ensembles in the Karnali-Seti watershed.',
    'Associated in local folklore with the Pancha Pandavas and medieval Khas stone-craft guilds.',
    'Late 13th Century CE',
    'Khasa-Malla Empire',
    'Shivaratri, Bhuwa Parba (Traditional Sword & Shield Dance)',
    'Department of Archaeology Inventory of Western Nepal; Sita Rawal Field Survey.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_panchadewal,
    'Khasa-Malla Quinconx (Panchayatana) Dry-Stone Shikhara Ensemble',
    'Five Clustered Stone Sanctuaries (Pancha-Dewal)',
    'Dry-stone ashlar corbelled masonry without mortar.',
    'Shared elevated stone platform (Mahapitha) leveling the hillside slope.',
    'Finely dressed sandstone blocks with stepped exterior projections (Ratha offsets).',
    'Five independent curvilinear stone Shikhara towers crowned with circular Amalaka stones.',
    'Dressed stone slabs.',
    'Low carved stone portals facing opposite cardinal axes.',
    'Compact geometric grouping of five towers creating a dramatic rhythmic silhouette against the Achham ridges.',
    'Khasa-Malla stone masonry guild work.',
    'Carved floral medallions, stepped diamond bands, and miniature Shikhara reliefs.',
    'At Risk — Weathering of sandstone carvings and slight tilting in two outer Dewal plinths due to hillside runoff.',
    'Slope drainage diversion and structural monitoring of plinth settlement.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_panchadewal;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_panchadewal, '/assets/heritage/panchadewal-achham.svg', 'PHOTOGRAPH', 'Clustered five dry-stone Shikhara towers of Panchadewal in Binayak, Achham', 'Sita Rawal / Achham Heritage Survey', true);

  -- ==========================================================================
  -- SITE 6: TRIPURASUNDARI (RANSAINI BHAGWATI) TEMPLE (Baitadi)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'tripurasundari-temple-baitadi',
    'Tripurasundari (Ransaini Bhagwati) Temple',
    'त्रिपुरासुन्दरी (रणसैनी भगवती) मन्दिर, बैतडी',
    r_baitadi, c_pagoda, 29.5558, 80.4150, 1610,
    'Prominent hilltop Bhagwati sanctuary in Dasharathchand, Baitadi overlooking the Mahakali border hills, celebrated for its traditional pagoda woodwork, stone ritual courtyards, and vibrant Jatra.',
    'NATIONAL', 'APPROVED', false, true, u_ramesh, now() - interval '6 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_tripurasundari;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_tripurasundari,
    'Established centuries ago as the guardian deity (Ransaini Bhagwati) of the Baitadi Chanda rulers, the temple draws devotees across the Nepal-Uttarakhand border.',
    'Anchors the sacred Seven Bhagwati pilgrimage circuit of Baitadi and Darchula.',
    'Center of the grand Aswin/Kartik Jatra and Gaura celebrations featuring traditional Chhalia and Deuda performances.',
    '16th–18th Century CE',
    'Chanda / Doti Regional Rulers',
    'Tripurasundari Jatra, Gaura Parba, Chaitra Dashain',
    'Baitadi Cultural Heritage Survey; Ramesh Bhatta Field Notes.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_tripurasundari,
    'Baitadi Hill Pagoda with Stone Courtyard Pavilions',
    'Hilltop Shakti Sanctuary',
    'Stone masonry core with multi-tiered timber and copper roof assembly.',
    'Terraced stone retaining platform on hilltop crest.',
    'Dressed stone and lime-plastered masonry walls.',
    'Multi-tiered copper-clad pitched roofs with carved wooden eaves.',
    NULL,
    'Carved Sal timber portals with brass repoussé plaques.',
    'Elevated hilltop courtyard flanked by traditional pilgrim shelters (Dharmashalas) and sacrificial stone altars.',
    'Mahakali-corridor wood and stone artisans.',
    'Lion guardians, brass bells, and carved wooden struts.',
    'Good — Active community stewardship.',
    'Documentation of historic timber joinery before routine repainting.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_tripurasundari;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_tripurasundari, '/assets/heritage/tripurasundari-baitadi.svg', 'PHOTOGRAPH', 'Hilltop sanctuary of Tripurasundari Bhagwati in Gothalapani, Baitadi', 'Ramesh Bhatta Photography', true);

  -- ==========================================================================
  -- SITE 7: SHAILYASHIKHAR MALIKARJUN DHAM (Darchula)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'shailyashikhar-malikarjun-darchula',
    'Shailyashikhar Malikarjun Dham',
    'शैल्यशिखर मालिकार्जुन धाम, दार्चुला',
    r_darchula, c_alpine, 29.7331, 80.4364, 2150,
    'Sacred Himalayan Shaiva-Shakta sanctuary in Darchula pairing the slate-and-timber Malikarjun Temple at Mad village with the high-altitude limestone cliff shrine of Shailyashikhar Peak.',
    'NATIONAL', 'APPROVED', false, true, u_ramesh, now() - interval '5 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_malikarjun;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_malikarjun,
    'Recognized as one of the twelve sacred Jyotirlinga-affiliated Himalayan seats in regional tradition, linking the lower Malikarjun shrine (1,950m) with the sacred rock cleft of Shailyashikhar (3,180m).',
    'Designated by the Government of Nepal among the nation''s premier cultural and spiritual destinations.',
    'Pilgrims observe strict ascetic vows before ascending the vertical limestone trail during Asar Shukla Chaturdashi and Kartik Shukla.',
    'Ancient Himalayan Shaiva Tradition',
    'Katyuri / Darchula Pal Rulers',
    'Shailyashikhar Puja (Asar Chaturdashi & Kartik Trayodashi), Gaura',
    'Malikarjun Rural Municipality Cultural Dossier.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_malikarjun,
    'Himalayan Slate-and-Timber Shrine & Sacred Cliff Sanctuary',
    'Dual-Altitude Sanctuary (Valley Temple + High-Mountain Rock Shrine)',
    'Coursed stone masonry with seismic timber tie-beams (Kath-Kuni / Kumaoni hill influence).',
    'Stepped stone terrace cut into mountain slope.',
    'Local limestone and quartzite blocks laced with Deodar timber runners.',
    'Steeply pitched gable-and-pagoda roof clad in heavy hand-split Himalayan slate to shed snow and monsoon rain.',
    'Natural slate flagstones.',
    'Carved Deodar wood portals and latticework screens.',
    'Harmonic integration of built stone-and-slate temple architecture with the raw geological monumentality of Shailyashikhar peak.',
    'Darchula-Byans highland stone and timber builders.',
    'Carved wooden bargeboards, stone Shiva Lingam sanctum, and ritual copper trident (Trishul) installations.',
    'Good — Trail and lower temple are well preserved.',
    'Eco-sensitive stone trail maintenance along the steep Shailyashikhar ascent.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_malikarjun;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_malikarjun, '/assets/heritage/malikarjun-darchula.svg', 'PHOTOGRAPH', 'Slate-roofed Malikarjun sanctuary beneath the limestone cliffs of Shailyashikhar, Darchula', 'Ramesh Bhatta / Darchula Archive', true);

  -- ==========================================================================
  -- SITE 8: BADIMALIKA & KHAPTAD SACRED ALPINE CORRIDOR (Bajura / Bajhang)
  -- ==========================================================================
  INSERT INTO public.heritage_locations (
    slug, name, nepali_name, region_id, category_id, latitude, longitude, elevation_m,
    short_description, historical_importance_tier, verification_status, is_featured, is_lesser_known, created_by, approved_at
  ) VALUES (
    'badimalika-khaptad-sacred-corridor',
    'Badimalika & Khaptad Sacred Alpine Corridor',
    'बडीमालिका तथा खप्तड सांस्कृतिक सम्पदा क्षेत्र',
    r_bajura, c_alpine, 29.3833, 81.5000, 4210,
    'High-altitude spiritual and vernacular heritage landscape spanning 3,000m to 4,210m across Bajura and Bajhang, uniting the open-air stone sanctum of Badimalika with Khaptad Baba''s timber-and-stone Ashram.',
    'NATIONAL', 'APPROVED', true, true, u_kabita, now() - interval '3 days'
  ) ON CONFLICT (slug) DO UPDATE SET updated_at = now() RETURNING id INTO h_badimalika;

  INSERT INTO public.heritage_history (
    heritage_id, historical_background, regional_significance, cultural_significance,
    estimated_era, ruling_dynasty, key_festivals, source_attributions
  ) VALUES (
    h_badimalika,
    'Revered in the Swasthani Brata Katha as the Shaktipeeth where Sati Devi''s left shoulder fell. Every Janai Purnima, official state ritual processions (Sarkari Doli) converge from both Bajura and Jumla/Kalikot.',
    'Spans the newly declared Badimalika-Ramaroshan and Khaptad conservation belt bridging four hill/mountain districts.',
    'Represents a living synthesis of high-Himalayan ecological stewardship and ancient trans-district pilgrimage.',
    'Ancient Puranic / 20th Century Ashram Architecture',
    'Bajura & Jumla Royal / Community Patronage',
    'Badimalika Mai Jatra (Janai Purnima), Ganga Dashahara (Khaptad)',
    'NTNC Conservation Reports; Bajura District Cultural Profile.'
  ) ON CONFLICT (heritage_id) DO NOTHING;

  INSERT INTO public.architectural_details (
    heritage_id, architectural_style, building_typology, structural_system, foundation_system,
    wall_construction, roof_construction, flooring_system, doors_and_windows,
    structural_spatial_characteristics, traditional_craftsmanship, ornamentation_detailing,
    conservation_condition, restoration_requirements
  ) VALUES (
    h_badimalika,
    'High-Alpine Dry-Stone Sanctum & Highland Timber Hermitage',
    '4,210m Open-Peak Stone Shrine, Pilgrim Pati Shelters & Alpine Ashram',
    'Low-profile wind-resistant dry-stone walls anchored to alpine ridge rock.',
    'Frost-resistant dry-stone rubble bed.',
    'Heavy dry-stacked alpine gneiss and slate blocks designed to survive sub-zero freeze-thaw cycles and 120 km/h ridge winds.',
    'Low-pitched slate and copper canopy over the main sanctum; steep snow-shedding timber roof at Khaptad Ashram.',
    'Alpine flagstone paving.',
    NULL,
    'Linear ridge-crest pilgrimage sequence passing through 22 lush alpine meadows (Patans) and stone-built resting shelters.',
    'Highland Bajura and Bajhang pastoral stone builders.',
    'Hundreds of votive bronze bells, iron tridents, and carved stone boundary markers.',
    'Vulnerable to extreme alpine frost heave and seasonal pilgrim pressure.',
    'Frost-resilient dry-stone shelter restoration along the Triveni-Badimalika ridge.'
  ) ON CONFLICT (heritage_id) DO NOTHING RETURNING id INTO a_badimalika;

  INSERT INTO public.heritage_images (heritage_id, image_url, image_type, caption, attribution, is_primary) VALUES
    (h_badimalika, '/assets/heritage/badimalika-bajura.svg', 'PHOTOGRAPH', 'High-altitude stone sanctum of Badimalika at 4,210m above the Triveni Patan meadows, Bajura', 'Itihas High-Altitude Survey', true);

  -- ==========================================================================
  -- SEED COMMUNITY CONTRIBUTIONS (2 PENDING VERIFICATION + 1 APPROVED)
  -- ==========================================================================
  INSERT INTO public.contributions (
    contributor_id, contributor_name, contributor_email, submission_type,
    place_name, province, district, municipality, latitude, longitude, category_slug,
    historical_description, cultural_importance, architectural_importance,
    construction_materials_techniques, image_urls, references_evidence, status
  ) VALUES (
    u_ramesh, 'Ramesh Bhatta', 'ramesh.bhatta@itihasuncovered.org.np', 'NEW_LOCATION',
    'Garbhakot Rana-Era Hill Durbar', 'Sudurpashchim Province', 'Kailali', 'Chure Rural Municipality',
    28.9850, 80.6550, 'vernacular-durbar',
    'Built in 1984 BS (1927 CE) by General Khadga Shamsher Rana as a strategic hill palace between the Terai plains and Doti hills.',
    'Historic administrative and trade transit center connecting Kailali with the Seti hills.',
    '52-windowed neo-classical and hill-vernacular hybrid palace utilizing baked Lakhori bricks, lime-surkhi mortar, and carved Sal wood verandahs.',
    'Lakhori brick masonry, Black Gram & Lime-Surkhi mortar (Bajra), and seasoned Sal timber colonnades.',
    '["/assets/heritage/garbhakot-durbar.svg"]'::jsonb,
    'Chure Rural Municipality Heritage Inventory 2081 BS; Local Elder Oral History.',
    'PENDING_VERIFICATION'
  ) RETURNING id INTO contrib_1;

  INSERT INTO public.contributions (
    contributor_id, contributor_name, contributor_email, submission_type,
    place_name, province, district, municipality, latitude, longitude, category_slug,
    historical_description, cultural_importance, architectural_importance,
    construction_materials_techniques, image_urls, references_evidence, status
  ) VALUES (
    u_sita, 'Sita Rawal', 'sita.rawal@itihasuncovered.org.np', 'NEW_LOCATION',
    'Uku Mahal & Katyuri Stone Inscription Ruins', 'Sudurpashchim Province', 'Darchula', 'Malikarjun Rural Municipality',
    29.6820, 80.3790, 'fortress-kot',
    'Medieval royal palace ruins of the Katyuri/Pal dynasty near the Mahakali river bank containing Sanskrit stone inscriptions of King Bharti Pal.',
    'Crucial epigraphic link documenting the genealogy of medieval Darchula and Askot rulers.',
    'Dry-stone palace foundation terraces, carved stone pillar bases, and inscribed steles.',
    'Dressed river-terrace sandstone, dry-stone coursed masonry, and carved epigraphic slabs.',
    '["/assets/heritage/uku-mahal.svg"]'::jsonb,
    'Department of Archaeology Epigraphy Bulletin; Darchula Field Survey.',
    'PENDING_VERIFICATION'
  ) RETURNING id INTO contrib_2;

  INSERT INTO public.contributions (
    contributor_id, contributor_name, contributor_email, target_heritage_id, submission_type,
    place_name, province, district, municipality, latitude, longitude, category_slug,
    historical_description, cultural_importance, architectural_importance,
    construction_materials_techniques, image_urls, references_evidence, status, admin_feedback
  ) VALUES (
    u_kabita, 'Er. Kabita Joshi', 'kabita.joshi@itihasuncovered.org.np', h_panchadewal, 'ARCHITECTURAL_ADDITION',
    'Panchadewal Stone Temple Ensemble', 'Sudurpashchim Province', 'Achham', 'Panchadewal Binayak Municipality',
    29.1167, 81.3833, 'stone-dewal',
    'Verified structural measurement of the five Khasa-Malla Shikhara towers and adjacent stone Naula water reservoir.',
    'Documents the intact Panchayatana layout.',
    'Measured corbelled vault geometry and Ratha wall offsets.',
    'Dry-stacked sandstone ashlar blocks.',
    '["/assets/heritage/panchadewal-achham.svg"]'::jsonb,
    'Field total-station survey notes, Achham 2082 BS.',
    'APPROVED',
    'Verified against DoA Western Nepal monument register and approved for public display.'
  );

  -- ==========================================================================
  -- SEED AUTHENTIC COMMUNITY REVIEWS & RATINGS
  -- ==========================================================================
  INSERT INTO public.reviews (heritage_id, user_id, reviewer_name, comment, visit_date) VALUES
    (h_ajaymerukot, u_kabita, 'Er. Kabita Joshi', 'The precision of the mortarless stone joints and the 275-step underground water tunnel to the Guad river are a masterclass in medieval Katyuri engineering.', '2026-10-14'),
    (h_amargadhi, u_ramesh, 'Ramesh Bhatta', 'Standing on the dressed granite bastions at 1,910m gives a complete strategic view of how Amar Singh Thapa defended the western frontier.', '2026-10-22'),
    (h_ugratara, u_sita, 'Sita Rawal', 'The carved Sal wood Tundals and triple copper roofs surrounded by tall Deodar trees make Ugratara one of the most serene sanctuaries in Nepal.', '2026-10-28'),
    (h_panchadewal, u_kabita, 'Er. Kabita Joshi', 'Five dry-stone Shikhara towers standing side by side for over 700 years without a drop of cement—essential visiting for every Nepali architect.', '2026-11-02');

  INSERT INTO public.ratings (heritage_id, user_id, score) VALUES
    (h_ajaymerukot, u_kabita, 5),
    (h_ajaymerukot, u_ramesh, 5),
    (h_amargadhi, u_ramesh, 5),
    (h_ugratara, u_sita, 5),
    (h_shaileshwari, u_kabita, 5),
    (h_panchadewal, u_sita, 5),
    (h_tripurasundari, u_ramesh, 4),
    (h_malikarjun, u_ramesh, 5),
    (h_badimalika, u_kabita, 5);

  INSERT INTO public.favorites (heritage_id, user_id) VALUES
    (h_ajaymerukot, u_kabita),
    (h_panchadewal, u_kabita),
    (h_ajaymerukot, u_sita),
    (h_ugratara, u_ramesh),
    (h_badimalika, u_sita)
  ON CONFLICT DO NOTHING;

END $$;
