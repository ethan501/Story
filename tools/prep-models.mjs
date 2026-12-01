// Prepares downloaded CC0 models for the game (run: node tools/prep-models.mjs <out-dir> <in.glb>...).
// Characters: all parts are merged into ONE skinned primitive; each material's colour is baked into
// COLOR_0 and its index into a custom _MATID attribute so the game can recolour skin/clothes per person.
// Props (guns): merged into one primitive with baked colours. Everything is then simplified + compressed.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { joinPrimitives, prune, dedup, weld, simplify, reorder, quantize, meshopt as meshoptFn } from '@gltf-transform/functions';
import { MeshoptSimplifier, MeshoptEncoder } from 'meshoptimizer';
import path from 'node:path';

const [outDir, ...inputs] = process.argv.slice(2);
await MeshoptSimplifier.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });

for (const file of inputs) {
  const doc = await io.read(file);
  const root = doc.getRoot();
  const mats = root.listMaterials();
  const matNames = mats.map((m) => m.getName());
  const prims = [];
  for (const mesh of root.listMeshes()) for (const p of mesh.listPrimitives()) prims.push(p);
  for (const p of prims) {
    const mi = mats.indexOf(p.getMaterial());
    const c = p.getMaterial() ? p.getMaterial().getBaseColorFactor() : [1, 1, 1, 1];
    const n = p.getAttribute('POSITION').getCount();
    const col = new Float32Array(n * 3), id = new Float32Array(n);
    for (let i = 0; i < n; i++) { col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2]; id[i] = mi; }
    p.setAttribute('COLOR_0', doc.createAccessor().setType('VEC3').setArray(col).setBuffer(root.listBuffers()[0]));
    p.setAttribute('_MATID', doc.createAccessor().setType('SCALAR').setArray(id).setBuffer(root.listBuffers()[0]));
    p.setAttribute('TEXCOORD_0', null);
  }
  // one material for everything
  const mat = doc.createMaterial('VertexColor').setBaseColorFactor([1, 1, 1, 1]).setRoughnessFactor(0.75).setMetallicFactor(0);
  for (const p of prims) p.setMaterial(mat);
  const joined = joinPrimitives(prims);
  // keep the first mesh node, put the joined primitive on it, drop the others
  const meshes = root.listMeshes();
  const keep = meshes[0];
  for (const p of keep.listPrimitives()) keep.removePrimitive(p);
  keep.addPrimitive(joined);
  for (const node of root.listNodes()) if (node.getMesh() && node.getMesh() !== keep) node.setMesh(null);
  root.getDefaultScene()?.setExtras({ materials: matNames });
  await doc.transform(prune(), dedup(), weld(), simplify({ simplifier: MeshoptSimplifier, ratio: file.includes('modular_') ? 0.45 : 0.8, error: 0.002 }), reorder({ encoder: MeshoptEncoder }), quantize(), meshoptFn({ encoder: MeshoptEncoder, level: 'medium' }));
  const out = path.join(outDir, path.basename(path.dirname(file)).replace('modular_', '').replace('_pack', '') + '_' + path.basename(file));
  await io.write(out, doc);
  console.log(out, (await import('node:fs')).statSync(out).size, 'bytes, materials:', matNames.join(','));
}
