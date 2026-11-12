// ============================================================================
// ITIHAS UNCOVERED – Standards-Compliant Binary glTF 2.0 (.GLB) Model Generator
// Generates real binary .glb 3D heritage models for Three.js / GLTFLoader
// ============================================================================

import fs from 'node:fs';
import path from 'node:path';

interface BoxPart {
  center: [number, number, number];
  size: [number, number, number];
  color: [number, number, number]; // RGB 0..1
  topScale?: number; // Tapering for Shikhara / Pitched Pagoda roofs
}

function buildGlbFromParts(name: string, parts: BoxPart[]): Buffer {
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  let vertexOffset = 0;

  for (const part of parts) {
    const [cx, cy, cz] = part.center;
    const [sx, sy, sz] = part.size;
    const [r, g, b] = part.color;
    const taper = part.topScale ?? 1.0;

    const hx = sx / 2;
    const hy = sy / 2;
    const hz = sz / 2;
    const thx = hx * taper;
    const thz = hz * taper;

    // 8 corners of tapered box
    const v = [
      [cx - hx, cy - hy, cz + hz], // 0: bottom-front-left
      [cx + hx, cy - hy, cz + hz], // 1: bottom-front-right
      [cx + thx, cy + hy, cz + thz], // 2: top-front-right
      [cx - thx, cy + hy, cz + thz], // 3: top-front-left
      [cx - hx, cy - hy, cz - hz], // 4: bottom-back-left
      [cx + hx, cy - hy, cz - hz], // 5: bottom-back-right
      [cx + thx, cy + hy, cz - thz], // 6: top-back-right
      [cx - thx, cy + hy, cz - thz] // 7: top-back-left
    ];

    const faces: Array<{ verts: [number, number, number, number]; normal: [number, number, number] }> = [
      { verts: [0, 1, 2, 3], normal: [0, 0.2, 0.98] }, // Front
      { verts: [5, 4, 7, 6], normal: [0, 0.2, -0.98] }, // Back
      { verts: [4, 0, 3, 7], normal: [-0.98, 0.2, 0] }, // Left
      { verts: [1, 5, 6, 2], normal: [0.98, 0.2, 0] }, // Right
      { verts: [3, 2, 6, 7], normal: [0, 1, 0] }, // Top
      { verts: [4, 5, 1, 0], normal: [0, -1, 0] } // Bottom
    ];

    for (const f of faces) {
      for (const vi of f.verts) {
        positions.push(v[vi][0], v[vi][1], v[vi][2]);
        normals.push(f.normal[0], f.normal[1], f.normal[2]);
        colors.push(r, g, b);
      }
      indices.push(
        vertexOffset + 0,
        vertexOffset + 1,
        vertexOffset + 2,
        vertexOffset + 0,
        vertexOffset + 2,
        vertexOffset + 3
      );
      vertexOffset += 4;
    }
  }

  // Compute min/max for POSITION accessor
  const minPos = [Infinity, Infinity, Infinity];
  const maxPos = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < positions.length; i += 3) {
    for (let axis = 0; axis < 3; axis++) {
      const val = positions[i + axis];
      if (val < minPos[axis]) minPos[axis] = val;
      if (val > maxPos[axis]) maxPos[axis] = val;
    }
  }

  const posArray = new Float32Array(positions);
  const normArray = new Float32Array(normals);
  const colArray = new Float32Array(colors);
  const idxArray = new Uint16Array(indices);

  const posBuf = Buffer.from(posArray.buffer);
  const normBuf = Buffer.from(normArray.buffer);
  const colBuf = Buffer.from(colArray.buffer);
  let idxBuf = Buffer.from(idxArray.buffer);
  if (idxBuf.length % 4 !== 0) {
    idxBuf = Buffer.concat([idxBuf, Buffer.alloc(4 - (idxBuf.length % 4), 0)]);
  }

  const binChunkData = Buffer.concat([posBuf, normBuf, colBuf, idxBuf]);

  const gltfJson = {
    asset: {
      version: '2.0',
      generator: 'ITIHAS UNCOVERED Architectural GLB Compiler'
    },
    scene: 0,
    scenes: [{ name, nodes: [0] }],
    nodes: [{ name, mesh: 0 }],
    materials: [
      {
        name: `${name}_Material`,
        pbrMetallicRoughness: {
          baseColorFactor: [1, 1, 1, 1],
          metallicFactor: 0.15,
          roughnessFactor: 0.75
        },
        doubleSided: true
      }
    ],
    meshes: [
      {
        name: `${name}_Mesh`,
        primitives: [
          {
            attributes: {
              POSITION: 0,
              NORMAL: 1,
              COLOR_0: 2
            },
            indices: 3,
            material: 0,
            mode: 4
          }
        ]
      }
    ],
    buffers: [{ byteLength: binChunkData.length }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: posBuf.length, target: 34962 },
      { buffer: 0, byteOffset: posBuf.length, byteLength: normBuf.length, target: 34962 },
      { buffer: 0, byteOffset: posBuf.length + normBuf.length, byteLength: colBuf.length, target: 34962 },
      {
        buffer: 0,
        byteOffset: posBuf.length + normBuf.length + colBuf.length,
        byteLength: idxArray.byteLength,
        target: 34963
      }
    ],
    accessors: [
      {
        bufferView: 0,
        byteOffset: 0,
        componentType: 5126,
        count: positions.length / 3,
        type: 'VEC3',
        min: minPos,
        max: maxPos
      },
      {
        bufferView: 1,
        byteOffset: 0,
        componentType: 5126,
        count: normals.length / 3,
        type: 'VEC3'
      },
      {
        bufferView: 2,
        byteOffset: 0,
        componentType: 5126,
        count: colors.length / 3,
        type: 'VEC3'
      },
      {
        bufferView: 3,
        byteOffset: 0,
        componentType: 5123,
        count: indices.length,
        type: 'SCALAR'
      }
    ]
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltfJson), 'utf8');
  if (jsonBuf.length % 4 !== 0) {
    const pad = 4 - (jsonBuf.length % 4);
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(pad, 0x20)]); // pad with ASCII space
  }

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binChunkData.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // 'glTF' magic
  header.writeUInt32LE(2, 4); // version 2
  header.writeUInt32LE(totalLength, 8);

  const jsonChunkHeader = Buffer.alloc(8);
  jsonChunkHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonChunkHeader.writeUInt32LE(0x4e4f534a, 4); // 'JSON'

  const binChunkHeader = Buffer.alloc(8);
  binChunkHeader.writeUInt32LE(binChunkData.length, 0);
  binChunkHeader.writeUInt32LE(0x004e4942, 4); // 'BIN\0'

  return Buffer.concat([header, jsonChunkHeader, jsonBuf, binChunkHeader, binChunkData]);
}

const MODELS_DIR = path.resolve(process.cwd(), 'public', 'models');
if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

// 1. Ajaymerukot Katyuri Stone Dewal
const ajaymerukotParts: BoxPart[] = [
  // Stepped Jagati Plinth
  { center: [0, 0.15, 0], size: [3.6, 0.3, 3.6], color: [0.68, 0.58, 0.46], topScale: 0.96 },
  { center: [0, 0.45, 0], size: [3.0, 0.3, 3.0], color: [0.73, 0.63, 0.50], topScale: 0.95 },
  // Garbhagriha Sanctum Cube + Ratha Projections
  { center: [0, 1.25, 0], size: [2.2, 1.3, 2.2], color: [0.78, 0.64, 0.48], topScale: 0.96 },
  { center: [0, 1.25, 0], size: [2.45, 1.25, 1.2], color: [0.74, 0.58, 0.42], topScale: 0.96 },
  { center: [0, 1.25, 0], size: [1.2, 1.25, 2.45], color: [0.74, 0.58, 0.42], topScale: 0.96 },
  // Entrance Mandapa Porch
  { center: [0, 1.0, 1.45], size: [1.1, 0.9, 0.7], color: [0.55, 0.42, 0.30], topScale: 0.9 },
  // 5-Tiered Curvilinear Nagara Shikhara
  { center: [0, 2.15, 0], size: [2.0, 0.55, 2.0], color: [0.78, 0.48, 0.32], topScale: 0.85 },
  { center: [0, 2.68, 0], size: [1.7, 0.52, 1.7], color: [0.75, 0.45, 0.30], topScale: 0.82 },
  { center: [0, 3.18, 0], size: [1.4, 0.48, 1.4], color: [0.78, 0.48, 0.32], topScale: 0.78 },
  { center: [0, 3.62, 0], size: [1.1, 0.42, 1.1], color: [0.74, 0.44, 0.28], topScale: 0.72 },
  { center: [0, 3.98, 0], size: [0.8, 0.32, 0.8], color: [0.70, 0.42, 0.26], topScale: 0.65 },
  // Amalaka Fluted Crown & Kalasha Finial
  { center: [0, 4.25, 0], size: [0.95, 0.22, 0.95], color: [0.85, 0.72, 0.45], topScale: 0.88 },
  { center: [0, 4.55, 0], size: [0.28, 0.42, 0.28], color: [0.88, 0.68, 0.22], topScale: 0.25 }
];

// 2. Ugratara Bhagwati 3-Tiered Hill Pagoda
const ugrataraParts: BoxPart[] = [
  // Raised Sandstone Plinth
  { center: [0, 0.2, 0], size: [4.0, 0.4, 4.0], color: [0.72, 0.65, 0.55], topScale: 0.96 },
  { center: [0, 0.55, 0], size: [3.3, 0.3, 3.3], color: [0.78, 0.71, 0.62], topScale: 0.96 },
  // Ground Sanctum & Timber Colonnade
  { center: [0, 1.3, 0], size: [2.4, 1.2, 2.4], color: [0.68, 0.32, 0.22], topScale: 1.0 },
  // Tier 1 Pitched Copper Roof
  { center: [0, 2.1, 0], size: [3.5, 0.55, 3.5], color: [0.76, 0.46, 0.26], topScale: 0.62 },
  // Tier 2 Core & Roof
  { center: [0, 2.65, 0], size: [1.8, 0.65, 1.8], color: [0.62, 0.28, 0.18], topScale: 1.0 },
  { center: [0, 3.2, 0], size: [2.7, 0.5, 2.7], color: [0.78, 0.48, 0.28], topScale: 0.58 },
  // Tier 3 Core & Roof
  { center: [0, 3.68, 0], size: [1.2, 0.5, 1.2], color: [0.62, 0.28, 0.18], topScale: 1.0 },
  { center: [0, 4.15, 0], size: [1.9, 0.48, 1.9], color: [0.82, 0.52, 0.30], topScale: 0.45 },
  // Golden Gajur Pinnacle
  { center: [0, 4.65, 0], size: [0.35, 0.6, 0.35], color: [0.92, 0.75, 0.22], topScale: 0.15 }
];

// 3. Amargadhi Fort (Killa)
const amargadhiParts: BoxPart[] = [
  // Ridge Bedrock Base
  { center: [0, 0.2, 0], size: [5.0, 0.4, 5.0], color: [0.42, 0.45, 0.40], topScale: 0.94 },
  // Battered Stone Perimeter Walls
  { center: [0, 0.9, 2.0], size: [4.0, 1.0, 0.45], color: [0.52, 0.54, 0.56], topScale: 0.85 },
  { center: [0, 0.9, -2.0], size: [4.0, 1.0, 0.45], color: [0.52, 0.54, 0.56], topScale: 0.85 },
  { center: [-2.0, 0.9, 0], size: [0.45, 1.0, 4.0], color: [0.52, 0.54, 0.56], topScale: 0.85 },
  { center: [2.0, 0.9, 0], size: [0.45, 1.0, 4.0], color: [0.52, 0.54, 0.56], topScale: 0.85 },
  // 4 Corner Watch Bastions
  { center: [2.0, 1.1, 2.0], size: [0.95, 1.4, 0.95], color: [0.46, 0.48, 0.50], topScale: 0.82 },
  { center: [-2.0, 1.1, 2.0], size: [0.95, 1.4, 0.95], color: [0.46, 0.48, 0.50], topScale: 0.82 },
  { center: [2.0, 1.1, -2.0], size: [0.95, 1.4, 0.95], color: [0.46, 0.48, 0.50], topScale: 0.82 },
  { center: [-2.0, 1.1, -2.0], size: [0.95, 1.4, 0.95], color: [0.46, 0.48, 0.50], topScale: 0.82 },
  // Central Command Keep & Ugrabhairav Shrine
  { center: [0, 1.2, 0], size: [1.8, 1.6, 1.8], color: [0.58, 0.55, 0.50], topScale: 0.95 },
  { center: [0, 2.25, 0], size: [2.2, 0.55, 2.2], color: [0.32, 0.36, 0.40], topScale: 0.5 }
];

const files = [
  { filename: 'ajaymerukot-dewal.glb', name: 'Ajaymerukot_Stone_Dewal', parts: ajaymerukotParts },
  { filename: 'ugratara-pagoda.glb', name: 'Ugratara_Hill_Pagoda', parts: ugrataraParts },
  { filename: 'amargadhi-fort.glb', name: 'Amargadhi_Fort_Killa', parts: amargadhiParts }
];

for (const item of files) {
  const glbBuffer = buildGlbFromParts(item.name, item.parts);
  const outPath = path.join(MODELS_DIR, item.filename);
  fs.writeFileSync(outPath, glbBuffer);
  console.log(`Generated binary GLB: ${outPath} (${glbBuffer.length} bytes)`);
}
