// ============================================================================
// ITIHAS UNCOVERED – Automated Integration & Component Test Suite
// Run with: agy-node.cmd --experimental-strip-types --test tests/sprint1.test.ts
// ============================================================================

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import type http from 'node:http';
import { createItihasServer } from '../src/server/app.ts';

let server: http.Server;
let baseUrl = '';

describe('ITIHAS UNCOVERED – Sprint 0 & Sprint 1 Full-Stack Verification', () => {
  before(async () => {
    server = createItihasServer();
    await new Promise<void>((resolve) => {
      server.listen(0, '127.0.0.1', () => {
        const addr = server.address();
        if (addr && typeof addr === 'object') {
          baseUrl = `http://127.0.0.1:${addr.port}`;
        }
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise<void>((resolve) => {
      server.close(() => resolve());
    });
  });

  it('1. Health & Supabase Connection Metadata (/api/health)', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as {
      success: boolean;
      platform: string;
      supabase_project: string;
    };
    assert.equal(body.success, true);
    assert.equal(body.platform, 'ITIHAS UNCOVERED');
    assert.equal(body.supabase_project, 'ibetdqlxywaysddmqniq');
  });

  it('2. Homepage & Editorial Navigation Structure (GET /)', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('ITIHAS UNCOVERED'), 'Must contain brand logo ITIHAS UNCOVERED');
    assert.ok(
      html.includes('Discover the Heritage') && html.includes('Beyond the Known.'),
      'Must contain required hero heading'
    );
    assert.ok(html.includes('3D Exploration'), 'Must contain 3D Exploration nav link');
    assert.ok(html.includes('AI Heritage Guide'), 'Must contain AI Heritage Guide nav link');
    assert.ok(html.includes('Contribute'), 'Must contain Contribute nav link');
  });

  it('3. Live Platform Statistics Connected to Application Data (/api/stats)', async () => {
    const res = await fetch(`${baseUrl}/api/stats`);
    assert.equal(res.status, 200);
    const { data } = (await res.json()) as {
      data: {
        documented_locations: number;
        districts_covered: number;
        community_contributors: number;
        available_3d_models: number;
        pending_submissions: number;
      };
    };
    assert.ok(data.documented_locations >= 8, 'Should have at least 8 approved Sudurpashchim sites');
    assert.equal(data.districts_covered, 9, 'Should cover all 9 districts of Sudurpashchim Province');
    assert.ok(data.community_contributors >= 4, 'Should track real contributors');
    assert.equal(data.available_3d_models, 3, 'Should expose 3 binary GLB models');
    assert.ok(data.pending_submissions >= 2, 'Should track pending verification submissions');
  });

  it('4. Approved-Only Heritage Exploration & Multi-Facet Filtering (/api/heritage)', async () => {
    const allRes = await fetch(`${baseUrl}/api/heritage`);
    const allJson = (await allRes.json()) as {
      data: Array<{ slug: string; verification_status: string; district: string }>;
    };
    assert.ok(allJson.data.length >= 8);
    for (const loc of allJson.data) {
      assert.equal(
        loc.verification_status,
        'APPROVED',
        'Only APPROVED locations may appear on public exploration endpoints'
      );
    }

    // Filter by Dadeldhura District
    const dadelRes = await fetch(`${baseUrl}/api/heritage?district=Dadeldhura`);
    const dadelJson = (await dadelRes.json()) as { data: Array<{ district: string }> };
    assert.equal(dadelJson.data.length, 3);
    assert.ok(dadelJson.data.every((d) => d.district === 'Dadeldhura'));

    // Filter by Katyuri Stone Dewal Category
    const dewalRes = await fetch(`${baseUrl}/api/heritage?category=stone-dewal`);
    const dewalJson = (await dewalRes.json()) as { data: Array<{ category_slug: string }> };
    assert.ok(dewalJson.data.length >= 2);
    assert.ok(dewalJson.data.every((d) => d.category_slug === 'stone-dewal'));
  });

  it('5. Heritage Detail & Anti-Hallucination Undocumented Field Handling (/api/heritage/:slug)', async () => {
    // Ajaymerukot full architectural documentation
    const ajRes = await fetch(`${baseUrl}/api/heritage/ajaymerukot-palace-fort`);
    assert.equal(ajRes.status, 200);
    const ajBody = (await ajRes.json()) as {
      data: {
        name: string;
        architecture: {
          architectural_style: string;
          materials: Array<{ material_name: string }>;
          techniques: Array<{ technique_name: string }>;
        };
        models_3d: Array<{ model_url: string }>;
      };
    };
    assert.ok(ajBody.data.name.includes('Ajaymerukot'));
    assert.ok(ajBody.data.architecture.materials.length >= 3);
    assert.ok(ajBody.data.architecture.techniques.length >= 2);
    assert.equal(ajBody.data.models_3d[0].model_url, '/models/ajaymerukot-dewal.glb');

    // Shaileshwari intentionally undocumented foundation_system must be null (never fabricated)
    const shRes = await fetch(`${baseUrl}/api/heritage/shaileshwari-temple-doti`);
    assert.equal(shRes.status, 200);
    const shBody = (await shRes.json()) as {
      data: { architecture: { foundation_system: string | null } };
    };
    assert.equal(
      shBody.data.architecture.foundation_system,
      null,
      'Undocumented architectural field must remain null so UI shows "Information not yet documented"'
    );
  });

  it('6. Binary glTF 2.0 (.GLB) 3D Heritage Models Integrity (/models/*.glb)', async () => {
    const urls = [
      '/models/ajaymerukot-dewal.glb',
      '/models/ugratara-pagoda.glb',
      '/models/amargadhi-fort.glb'
    ];
    for (const u of urls) {
      const res = await fetch(`${baseUrl}${u}`);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('content-type'), 'model/gltf-binary');
      const buf = await res.arrayBuffer();
      const dv = new DataView(buf);
      assert.equal(dv.getUint32(0, true), 0x46546c67, `${u} must have valid 'glTF' magic header`);
      assert.equal(dv.getUint32(4, true), 2, `${u} must be glTF version 2`);
      assert.equal(dv.getUint32(8, true), buf.byteLength, `${u} byte length header must match file size`);
    }
  });

  it('7. Itihas AI Grounded Heritage Guide (/api/ai/chat)', async () => {
    const res = await fetch(`${baseUrl}/api/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: 'What traditional materials were used in Ajaymerukot?'
      })
    });
    assert.equal(res.status, 200);
    const body = (await res.json()) as {
      success: boolean;
      data: { answer: string; referenced_locations: Array<{ slug: string }> };
    };
    assert.equal(body.success, true);
    assert.ok(body.data.answer.includes('Quartzite'), 'AI answer must cite verified materials');
    assert.equal(body.data.referenced_locations[0].slug, 'ajaymerukot-palace-fort');
  });
});
