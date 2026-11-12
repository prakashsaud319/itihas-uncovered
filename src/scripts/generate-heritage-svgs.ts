// ============================================================================
// ITIHAS UNCOVERED – Editorial Architectural SVG Artwork & Blueprint Generator
// Creates rich, high-contrast architectural plates for Sudurpashchim heritage
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'assets', 'heritage');
if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

interface PlateSpec {
  filename: string;
  title: string;
  nepali: string;
  district: string;
  elevation: string;
  coords: string;
  era: string;
  styleTag: string;
  skyTop: string;
  skyBottom: string;
  accent: string;
  silhouetteType: 'dewal' | 'pagoda' | 'fort' | 'panchadewal' | 'alpine' | 'blueprint';
}

const plates: PlateSpec[] = [
  {
    filename: 'ajaymerukot-dewal.svg',
    title: 'AJAYMERUKOT STONE DEWAL',
    nepali: 'अजयमेरुकोट दरबार तथा देवल',
    district: 'DADELDHURA',
    elevation: '1,540m ASL',
    coords: '29.3350° N, 80.4950° E',
    era: '13th Century CE · Katyuri Dynasty',
    styleTag: 'DRY-STONE NAGARA SHIKHARA',
    skyTop: '#1D1916',
    skyBottom: '#4A2C1D',
    accent: '#C85A32',
    silhouetteType: 'dewal'
  },
  {
    filename: 'ajaymerukot-plan.svg',
    title: 'GARBHAGRIHA MEASURED SECTION & PLAN',
    nepali: 'अजयमेरुकोट देवल नापनक्सा',
    district: 'DADELDHURA',
    elevation: 'SCALE 1:50',
    coords: 'CORBELLED STONE VAULT',
    era: 'Architectural Documentation Plate 01',
    styleTag: 'ASHLAR DRY MASONRY',
    skyTop: '#17232B',
    skyBottom: '#1F323E',
    accent: '#D4A359',
    silhouetteType: 'blueprint'
  },
  {
    filename: 'amargadhi-fort.svg',
    title: 'AMARGADHI FORT (KILLA)',
    nepali: 'अमरगढी किल्ला, डडेल्धुरा',
    district: 'DADELDHURA',
    elevation: '1,910m ASL',
    coords: '29.3019° N, 80.5886° E',
    era: '1790 CE (1847 BS) · Badakaji Amar Singh Thapa',
    styleTag: 'GORKHALI HILL FORTIFICATION',
    skyTop: '#1B2228',
    skyBottom: '#394652',
    accent: '#B68B40',
    silhouetteType: 'fort'
  },
  {
    filename: 'ugratara-pagoda.svg',
    title: 'UGRATARA BHAGWATI TEMPLE',
    nepali: 'उग्रतारा भगवती मन्दिर',
    district: 'DADELDHURA',
    elevation: '1,820m ASL',
    coords: '29.3342° N, 80.5694° E',
    era: 'Sacred Shakta Sanctuary · Amargadhi',
    styleTag: 'THREE-TIERED HILL PAGODA',
    skyTop: '#182620',
    skyBottom: '#354F42',
    accent: '#D49B38',
    silhouetteType: 'pagoda'
  },
  {
    filename: 'shaileshwari-doti.svg',
    title: 'SHAILESHWARI TEMPLE COMPLEX',
    nepali: 'शैलेश्वरी मन्दिर परिसर, डोटी',
    district: 'DOTI (SILGADHI)',
    elevation: '1,360m ASL',
    coords: '29.2636° N, 80.9858° E',
    era: 'Skanda Purana (Manas Khanda) Sanctuary',
    styleTag: 'TWIN-TIERED PAGODA & COURTYARD',
    skyTop: '#241917',
    skyBottom: '#573326',
    accent: '#E09F3E',
    silhouetteType: 'pagoda'
  },
  {
    filename: 'panchadewal-achham.svg',
    title: 'PANCHADEWAL TEMPLE ENSEMBLE',
    nepali: 'पञ्चदेवल स्मारक समूह, अछाम',
    district: 'ACHHAM (BINAYAK)',
    elevation: '1,480m ASL',
    coords: '29.1167° N, 81.3833° E',
    era: 'Late 13th Century CE · Khasa-Malla Empire',
    styleTag: 'FIVE DRY-STONE SHIKHARA TOWERS',
    skyTop: '#211A16',
    skyBottom: '#5B3924',
    accent: '#C85A32',
    silhouetteType: 'panchadewal'
  },
  {
    filename: 'tripurasundari-baitadi.svg',
    title: 'TRIPURASUNDARI BHAGWATI',
    nepali: 'त्रिपुरासुन्दरी (रणसैनी) मन्दिर, बैतडी',
    district: 'BAITADI',
    elevation: '1,610m ASL',
    coords: '29.5558° N, 80.4150° E',
    era: '16th–18th Century CE · Mahakali Corridor',
    styleTag: 'CARVED SAL & COPPER PAGODA',
    skyTop: '#231B18',
    skyBottom: '#4E3429',
    accent: '#D49B38',
    silhouetteType: 'pagoda'
  },
  {
    filename: 'malikarjun-darchula.svg',
    title: 'SHAILYASHIKHAR MALIKARJUN DHAM',
    nepali: 'शैल्यशिखर मालिकार्जुन धाम, दार्चुला',
    district: 'DARCHULA',
    elevation: '2,150m – 3,180m ASL',
    coords: '29.7331° N, 80.4364° E',
    era: 'Ancient Himalayan Shaiva-Shakta Seat',
    styleTag: 'SLATE & DEODAR CLIFF SANCTUARY',
    skyTop: '#142029',
    skyBottom: '#2B4859',
    accent: '#52B788',
    silhouetteType: 'alpine'
  },
  {
    filename: 'badimalika-bajura.svg',
    title: 'BADIMALIKA & KHAPTAD CORRIDOR',
    nepali: 'बडीमालिका तथा खप्तड सम्पदा क्षेत्र',
    district: 'BAJURA & BAJHANG',
    elevation: '4,210m ASL',
    coords: '29.3833° N, 81.5000° E',
    era: 'Sacred Alpine Pilgrimage Landscape',
    styleTag: 'HIGH-ALTITUDE STONE SANCTUM',
    skyTop: '#121E24',
    skyBottom: '#28464B',
    accent: '#E09F3E',
    silhouetteType: 'alpine'
  },
  {
    filename: 'garbhakot-durbar.svg',
    title: 'GARBHAKOT HILL DURBAR',
    nepali: 'गर्भाकोट ऐतिहासिक दरबार, कैलाली',
    district: 'KAILALI (CHURE)',
    elevation: '1,390m ASL',
    coords: '28.9850° N, 80.6550° E',
    era: '1927 CE (1984 BS) · Chure Foothills',
    styleTag: 'LAKHORI BRICK & SAL VERANDAH PALACE',
    skyTop: '#241B16',
    skyBottom: '#4F382A',
    accent: '#C85A32',
    silhouetteType: 'fort'
  }
];

function renderCenterArtwork(type: PlateSpec['silhouetteType'], accent: string): string {
  if (type === 'dewal') {
    return `
      <!-- Stepped Jagati Plinth -->
      <rect x="240" y="370" width="320" height="22" fill="#9E8366" stroke="#F4EFE6" stroke-width="1"/>
      <rect x="275" y="348" width="250" height="22" fill="#B39574" stroke="#F4EFE6" stroke-width="1"/>
      <!-- Garbhagriha Cube -->
      <rect x="315" y="255" width="170" height="93" fill="#C6A480" stroke="#F4EFE6" stroke-width="1.2"/>
      <rect x="335" y="255" width="130" height="93" fill="#B8936D" stroke="#F4EFE6" stroke-width="1"/>
      <!-- Carved Sanctum Portal -->
      <rect x="372" y="285" width="56" height="63" fill="#2A1E17" stroke="${accent}" stroke-width="2"/>
      <circle cx="400" cy="272" r="9" fill="none" stroke="${accent}" stroke-width="1.5"/>
      <!-- Curvilinear Nagara Shikhara -->
      <polygon points="320,255 480,255 462,215 338,215" fill="#C87A52" stroke="#F4EFE6" stroke-width="1"/>
      <polygon points="338,215 462,215 446,178 354,178" fill="#BD6D46" stroke="#F4EFE6" stroke-width="1"/>
      <polygon points="354,178 446,178 432,144 368,144" fill="#C87A52" stroke="#F4EFE6" stroke-width="1"/>
      <polygon points="368,144 432,144 420,116 380,116" fill="#B0603B" stroke="#F4EFE6" stroke-width="1"/>
      <!-- Amalaka Disc & Kalasha Finial -->
      <ellipse cx="400" cy="106" rx="28" ry="9" fill="#D4A359" stroke="#F4EFE6" stroke-width="1.2"/>
      <polygon points="400,72 390,97 410,97" fill="#E6B85C" stroke="#F4EFE6" stroke-width="1"/>
    `;
  }
  if (type === 'panchadewal') {
    const offsets = [-160, -80, 0, 80, 160];
    const scales = [0.72, 0.85, 1.0, 0.85, 0.72];
    return `
      <rect x="150" y="365" width="500" height="26" fill="#9E8366" stroke="#F4EFE6" stroke-width="1.2"/>
      ${offsets
        .map((dx, i) => {
          const s = scales[i];
          const cx = 400 + dx;
          const w = 66 * s;
          const h = 155 * s;
          const base = 365;
          return `
            <rect x="${cx - w / 2}" y="${base - h * 0.45}" width="${w}" height="${h * 0.45}" fill="#C49A72" stroke="#F4EFE6" stroke-width="1"/>
            <polygon points="${cx - w / 2},${base - h * 0.45} ${cx + w / 2},${base - h * 0.45} ${cx + w * 0.24},${base - h} ${cx - w * 0.24},${base - h}" fill="#C86D44" stroke="#F4EFE6" stroke-width="1"/>
            <ellipse cx="${cx}" cy="${base - h - 6}" rx="${16 * s}" ry="${5 * s}" fill="#D4A359"/>
            <polygon points="${cx},${base - h - 22 * s} ${cx - 6 * s},${base - h - 8} ${cx + 6 * s},${base - h - 8}" fill="#E6B85C"/>
          `;
        })
        .join('')}
    `;
  }
  if (type === 'pagoda') {
    return `
      <!-- Stone Plinth -->
      <rect x="230" y="368" width="340" height="24" fill="#8C7A6B" stroke="#F4EFE6" stroke-width="1"/>
      <!-- Ground Sanctum & Colonnade -->
      <rect x="285" y="290" width="230" height="78" fill="#8D3B28" stroke="#F4EFE6" stroke-width="1.2"/>
      <rect x="372" y="312" width="56" height="56" fill="#231612" stroke="${accent}" stroke-width="1.8"/>
      <!-- Tier 1 Roof -->
      <polygon points="215,292 585,292 520,248 280,248" fill="#C86D3B" stroke="#F4EFE6" stroke-width="1.2"/>
      <!-- Tier 2 Core & Roof -->
      <rect x="315" y="212" width="170" height="36" fill="#7A3120" stroke="#F4EFE6" stroke-width="1"/>
      <polygon points="255,214 545,214 490,174 310,174" fill="#D47A42" stroke="#F4EFE6" stroke-width="1.2"/>
      <!-- Tier 3 Core & Roof -->
      <rect x="348" y="144" width="104" height="30" fill="#7A3120" stroke="#F4EFE6" stroke-width="1"/>
      <polygon points="300,146 500,146 445,108 355,108" fill="#DF884E" stroke="#F4EFE6" stroke-width="1.2"/>
      <!-- Golden Gajur -->
      <polygon points="400,66 388,108 412,108" fill="#F0C254" stroke="#F4EFE6" stroke-width="1.2"/>
    `;
  }
  if (type === 'fort') {
    return `
      <!-- Ridge Contour -->
      <polygon points="120,395 210,335 590,335 680,395" fill="#464E54" stroke="#F4EFE6" stroke-width="1"/>
      <!-- Battered Stone Ramparts -->
      <polygon points="205,335 225,245 575,245 595,335" fill="#6D767D" stroke="#F4EFE6" stroke-width="1.4"/>
      <!-- Left & Right Bastions -->
      <polygon points="185,335 200,220 265,220 275,335" fill="#59626A" stroke="#F4EFE6" stroke-width="1.4"/>
      <polygon points="525,335 535,220 600,220 615,335" fill="#59626A" stroke="#F4EFE6" stroke-width="1.4"/>
      <!-- Central Command Pavilion -->
      <rect x="330" y="185" width="140" height="60" fill="#7F6A58" stroke="#F4EFE6" stroke-width="1.2"/>
      <polygon points="305,185 495,185 455,148 345,148" fill="#3B454E" stroke="${accent}" stroke-width="1.5"/>
      <!-- Fortified Gateway -->
      <path d="M 374 335 L 374 282 A 26 26 0 0 1 426 282 L 426 335 Z" fill="#1F2428" stroke="${accent}" stroke-width="2"/>
    `;
  }
  if (type === 'blueprint') {
    return `
      <g stroke="#8ECAE6" stroke-width="1" fill="none" opacity="0.85">
        <rect x="190" y="95" width="420" height="285" stroke-dasharray="4 4"/>
        <!-- Section Left -->
        <rect x="225" y="250" width="140" height="105" stroke="#F4EFE6" stroke-width="1.8"/>
        <polygon points="225,250 365,250 330,130 260,130" stroke="${accent}" stroke-width="1.8"/>
        <line x1="240" y1="225" x2="350" y2="225"/>
        <line x1="250" y1="195" x2="340" y2="195"/>
        <line x1="260" y1="165" x2="330" y2="165"/>
        <!-- Plan Right -->
        <rect x="435" y="185" width="135" height="135" stroke="#F4EFE6" stroke-width="1.8"/>
        <rect x="462" y="212" width="81" height="81" stroke="${accent}" stroke-width="1.8"/>
        <line x1="415" y1="252" x2="590" y2="252" stroke-dasharray="3 3"/>
        <line x1="502" y1="165" x2="502" y2="340" stroke-dasharray="3 3"/>
      </g>
    `;
  }
  // Alpine sanctuary
  return `
    <polygon points="90,390 250,155 390,390" fill="#2A424E" stroke="#F4EFE6" stroke-width="1"/>
    <polygon points="340,390 515,120 695,390" fill="#32505E" stroke="#F4EFE6" stroke-width="1"/>
    <polygon points="465,196 515,120 565,196 535,178 515,198 492,176" fill="#F4EFE6" opacity="0.85"/>
    <!-- Slate-Roofed Alpine Shrine -->
    <rect x="330" y="300" width="140" height="72" fill="#8C7B6B" stroke="#F4EFE6" stroke-width="1.2"/>
    <polygon points="300,302 500,302 400,235" fill="#435761" stroke="${accent}" stroke-width="1.8"/>
    <line x1="400" y1="195" x2="400" y2="235" stroke="#E09F3E" stroke-width="2.5"/>
  `;
}

for (const p of plates) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${p.skyTop}"/>
      <stop offset="100%" stop-color="${p.skyBottom}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FAF7F2" stroke-width="0.4" opacity="0.12"/>
    </pattern>
  </defs>
  <rect width="800" height="500" fill="url(#sky)"/>
  <rect width="800" height="500" fill="url(#grid)"/>
  <!-- Architectural Frame -->
  <rect x="24" y="24" width="752" height="452" fill="none" stroke="#FAF7F2" stroke-width="1" opacity="0.35"/>
  <rect x="32" y="32" width="736" height="436" fill="none" stroke="${p.accent}" stroke-width="0.8" opacity="0.5"/>
  <!-- Mountain Backdrop -->
  <path d="M 32 395 L 160 280 L 290 345 L 440 245 L 610 330 L 768 265 L 768 395 Z" fill="#141210" opacity="0.45"/>
  <!-- Top Metadata Header -->
  <text x="52" y="64" fill="${p.accent}" font-family="monospace" font-size="12" font-weight="bold" letter-spacing="2">ITIHAS ARCHITECTURAL ARCHIVE · ${p.district}</text>
  <text x="748" y="64" text-anchor="end" fill="#FAF7F2" font-family="monospace" font-size="11" opacity="0.8">${p.coords} · ${p.elevation}</text>
  <!-- Center Monument Illustration -->
  ${renderCenterArtwork(p.silhouetteType, p.accent)}
  <!-- Ground Line -->
  <line x1="80" y1="392" x2="720" y2="392" stroke="#FAF7F2" stroke-width="1.5" opacity="0.6"/>
  <!-- Bottom Caption Block -->
  <rect x="32" y="395" width="736" height="73" fill="#141210" opacity="0.82"/>
  <text x="52" y="424" fill="#FAF7F2" font-family="Georgia, serif" font-size="20" font-weight="bold" letter-spacing="1">${p.title}</text>
  <text x="52" y="448" fill="#D6CFC2" font-family="sans-serif" font-size="13">${p.nepali} — ${p.era}</text>
  <rect x="545" y="414" width="200" height="28" rx="4" fill="${p.accent}" opacity="0.22" stroke="${p.accent}" stroke-width="1"/>
  <text x="645" y="432" text-anchor="middle" fill="#FAF7F2" font-family="monospace" font-size="10" font-weight="bold" letter-spacing="1">${p.styleTag}</text>
</svg>`;

  fs.writeFileSync(path.join(OUT_DIR, p.filename), svg, 'utf8');
}
console.log(`Generated ${plates.length} architectural SVG plates in ${OUT_DIR}`);
