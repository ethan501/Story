import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

// CC0 characters by Quaternius (Ultimate Modular Men / Women packs) and guns from his Survival pack,
// pre-processed by tools/prep-models.mjs. Everything degrades gracefully to procedural models
// if loading fails.
export const CHAR_FILES = {
  m_casual: 'men_Casual', m_casual2: 'men_Casual2', m_suit: 'men_Suit', m_swat: 'men_Swat', m_punk: 'men_Punk',
  m_beach: 'men_Beach', m_worker: 'men_Worker', f_casual: 'women_Casual', f_formal: 'women_Formal',
  f_punk: 'women_Punk', f_suit: 'women_Suit', f_adventurer: 'women_Adventurer',
};
const GUN_FILES = { pistol: 'survival_Pistol_1', shotgun: 'survival_Shotgun_1', revolver: 'survival_Revolver_1' };

export const Models = { ready: false, chars: {}, guns: {}, failed: false };

export async function loadModels(base = 'models/', onProgress = () => {}) {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const jobs = [
    ...Object.entries(CHAR_FILES).map(([k, f]) => ['char', k, f]),
    ...Object.entries(GUN_FILES).map(([k, f]) => ['gun', k, f]),
  ];
  let done = 0;
  await Promise.all(jobs.map(async ([type, key, file]) => {
    try {
      // a single-file build can carry the models inline as base64
      const inline = typeof window !== 'undefined' && window.SOLANO_MODEL_DATA && window.SOLANO_MODEL_DATA[file];
      const gltf = inline
        ? await loader.parseAsync(Uint8Array.from(atob(inline), (c) => c.charCodeAt(0)).buffer, '')
        : await loader.loadAsync(base + file + '.glb');
      if (type === 'char') Models.chars[key] = prepareCharacter(gltf);
      else Models.guns[key] = prepareGun(gltf.scene);
    } catch (e) {
      console.warn('model failed', file, e);
    }
    onProgress(++done / jobs.length);
  }));
  Models.ready = Object.keys(Models.chars).length >= 4;
  Models.failed = !Models.ready;
  return Models.ready;
}

const charMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.02 });

function prepareCharacter(gltf) {
  const scene = gltf.scene;
  scene.updateMatrixWorld(true);
  let mesh = null;
  scene.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  const names = (gltf.scene.userData && gltf.scene.userData.materials) || (gltf.parser.json.scenes[0].extras || {}).materials || [];
  mesh.material = charMat;
  mesh.castShadow = true;
  // skinned bounds don't follow the pose: use the rest-pose sphere, enlarged to cover any pose
  mesh.computeBoundingSphere();
  mesh.boundingSphere.radius *= 1.7;
  // normalise height to ~1.8m and put the feet at y = 0
  const box = new THREE.Box3().setFromObject(scene);
  const h = box.max.y - box.min.y;
  const s = 1.78 / h;
  scene.scale.multiplyScalar(s);
  scene.position.y -= box.min.y * s;
  scene.updateMatrixWorld(true);
  return { scene, names };
}

// Turn a gun so its barrel points along +z with the grip at the origin (longest axis = barrel).
function prepareGun(scene) {
  scene.traverse((o) => { if (o.isMesh) { o.material = charMat; o.castShadow = true; } });
  const box = new THREE.Box3().setFromObject(scene);
  const size = box.getSize(new THREE.Vector3());
  const holder = new THREE.Group();
  holder.add(scene);
  if (size.x >= size.y && size.x >= size.z) scene.rotation.y = -Math.PI / 2;
  else if (size.y >= size.x && size.y >= size.z) scene.rotation.x = Math.PI / 2;
  holder.updateMatrixWorld(true);
  const b2 = new THREE.Box3().setFromObject(holder);
  const L = b2.max.z - b2.min.z;
  holder.scale.setScalar(1);
  const target = 0.32; // pistol-sized; callers scale per weapon
  const k = target / L;
  scene.scale.multiplyScalar(k);
  holder.updateMatrixWorld(true);
  const b3 = new THREE.Box3().setFromObject(holder);
  scene.position.set(-(b3.min.x + b3.max.x) / 2, -(b3.min.y + b3.max.y) / 2, -b3.min.z * 0.85);
  return holder;
}

// --------------------------------------------------------------------------------------------------
// Recolouring: every vertex carries the index of its original material (_matid).
const SKIN_RE = /skin/i, HAIR_RE = /hair|eyebrow|moustache|beard/i, EYE_RE = /^eye$/i;
export function makeCharacter(key, opts = {}) {
  const tpl = Models.chars[key];
  const root = SkeletonUtils.clone(tpl.scene);
  let mesh = null;
  root.traverse((o) => { if (o.isSkinnedMesh) mesh = o; });
  // per-person colours
  const base = mesh.geometry;
  const geo = new THREE.BufferGeometry();
  for (const [n, a] of Object.entries(base.attributes)) geo.setAttribute(n, a);
  geo.setIndex(base.index);
  geo.boundingSphere = base.boundingSphere; geo.boundingBox = base.boundingBox;
  const src = base.attributes.color, ids = base.attributes._matid;
  const col = new Float32Array(src.count * 3);
  const recolor = {};
  tpl.names.forEach((name, i) => {
    let c = null;
    if (SKIN_RE.test(name) && opts.skin) c = opts.skin;
    else if (HAIR_RE.test(name) && opts.hair && !/eyebrow/i.test(name)) c = opts.hair;
    else if (opts.clothes && opts.clothes[name]) c = opts.clothes[name];
    else if (opts.tint && !SKIN_RE.test(name) && !HAIR_RE.test(name) && !EYE_RE.test(name) && opts.tint[i % opts.tint.length]) c = opts.tint[i % opts.tint.length];
    if (c) recolor[i] = new THREE.Color(c);
  });
  for (let v = 0; v < src.count; v++) {
    const id = ids ? Math.round(ids.getX(v)) : -1;
    const rc = recolor[id];
    if (rc) { col[v * 3] = rc.r; col[v * 3 + 1] = rc.g; col[v * 3 + 2] = rc.b; }
    else { col[v * 3] = src.getX(v); col[v * 3 + 1] = src.getY(v); col[v * 3 + 2] = src.getZ(v); }
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  mesh.geometry = geo;
  return { root, mesh, names: tpl.names };
}

// --------------------------------------------------------------------------------------------------
// Rig adapter: rotate bones about character-space axes so the same joint angles drive any skeleton.
const AX = new THREE.Vector3(1, 0, 0), AY = new THREE.Vector3(0, 1, 0), AZ = new THREE.Vector3(0, 0, 1);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3();
export class Rig {
  constructor(root) {
    this.root = root;
    root.updateMatrixWorld(true);
    const rootInv = new THREE.Quaternion();
    root.getWorldQuaternion(rootInv).invert();
    this.b = {};
    // GLTFLoader strips '.' from node names (UpperArm.L -> UpperArmL): index by the bare name
    const bare = (n) => n.replace(/[^A-Za-z0-9]/g, '');
    root.traverse((o) => { if (o.isBone) this.b[bare(o.name)] = o; });
    for (const k of Object.keys(this.b)) this.b[k.replace(/(L|R)$/, '.$1')] ??= this.b[k];
    this.j = {};
    const want = ['Hips', 'Abdomen', 'Chest', 'Neck', 'Head', 'UpperArm.L', 'UpperArm.R', 'LowerArm.L', 'LowerArm.R', 'UpperLeg.L', 'UpperLeg.R', 'LowerLeg.L', 'LowerLeg.R', 'Hand.R', 'Hand.L'];
    for (const n of want) {
      const bone = this.b[n];
      if (!bone) continue;
      const wq = bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(rootInv); // rest orientation in character space
      const inv = wq.clone().invert();
      this.j[n] = { bone, rest: bone.quaternion.clone(), inv, ax: {} };
    }
    // how far (and which way) the arms must drop from the T-pose to hang at the sides
    for (const side of ['L', 'R']) {
      const ua = this.b['UpperArm.' + side], la = this.b['LowerArm.' + side];
      if (!ua || !la) continue;
      const p0 = ua.getWorldPosition(new THREE.Vector3()), p1 = la.getWorldPosition(new THREE.Vector3());
      root.worldToLocal(p0); root.worldToLocal(p1);
      const dir = p1.sub(p0).normalize();
      // angle needed (about +z) to bring dir to straight down
      const ang = Math.atan2(dir.x, -dir.y);
      this['drop' + side] = -ang;
    }
    this.preL = new THREE.Quaternion().setFromAxisAngle(AZ, -(this.dropL || 0));
    this.preR = new THREE.Quaternion().setFromAxisAngle(AZ, -(this.dropR || 0));
    // curl the fingers into a loose grip (static, rest-pose frame: fingers along ±x, palm down)
    for (const [name, bone] of Object.entries(this.b)) {
      const mm = /^(Index|Middle|Ring|Pinky|Thumb)(\d)\.(L|R)$/.exec(name);
      if (!mm) continue;
      const wq = bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(rootInv);
      const thumb = mm[1] === 'Thumb';
      const ang = (thumb ? -0.45 : mm[2] === '2' ? 0.9 : 1.1) * (mm[3] === 'L' ? -1 : 1);
      const ax = (thumb ? AY.clone().multiplyScalar(mm[3] === 'L' ? -1 : 1) : AZ.clone()).applyQuaternion(wq.clone().invert());
      bone.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(ax.normalize(), ang));
    }
    // where a weapon must sit in the right hand so it points straight ahead in the aim pose
    const hand = this.b['Hand.R'];
    if (hand) {
      const W = hand.getWorldQuaternion(new THREE.Quaternion()).premultiply(rootInv);
      const aim = new THREE.Quaternion().setFromAxisAngle(AX, -Math.PI / 2)
        .multiply(new THREE.Quaternion().setFromAxisAngle(AZ, this.dropR || 0)).multiply(W);
      const sc = hand.getWorldScale(new THREE.Vector3()).x / root.getWorldScale(new THREE.Vector3()).x;
      this.gunQ = aim.clone().invert();
      this.gunScale = 1 / sc;
      this.gunPos = new THREE.Vector3(0, -0.035, 0.075).applyQuaternion(this.gunQ).multiplyScalar(1 / sc);
      this.hand = hand;
    }
  }
  // attach an object (barrel along +z) to the right hand
  holdInHand(obj) {
    if (!this.hand) return false;
    obj.quaternion.copy(this.gunQ);
    obj.position.copy(this.gunPos);
    obj.scale.multiplyScalar(this.gunScale);
    this.hand.add(obj);
    return true;
  }
  // local axis (in the bone's rest frame) for a character-space axis, optionally pre-rotated
  axis(j, a, pre) {
    _v.copy(a);
    if (pre) _v.applyQuaternion(pre);
    return _v.applyQuaternion(j.inv).normalize();
  }
  // set a bone to rest * rotations (character-space axes, applied right-to-left: last listed first)
  set(name, rots) {
    const j = this.j[name];
    if (!j) return;
    _q.copy(j.rest);
    for (const [a, ang, pre] of rots) {
      if (!ang) continue;
      _q2.setFromAxisAngle(this.axis(j, a, pre), ang);
      _q.multiply(_q2);
    }
    j.bone.quaternion.copy(_q);
  }
  apply(p) {
    const dL = this.dropL || 0, dR = this.dropR || 0;
    const preL = this.preL, preR = this.preR;
    // legs (hinges about the side axis)
    this.set('UpperLeg.L', [[AX, p.legL]]);
    this.set('UpperLeg.R', [[AX, p.legR]]);
    this.set('LowerLeg.L', [[AX, p.kneeL]]);
    this.set('LowerLeg.R', [[AX, p.kneeR]]);
    // arms: drop from T-pose, then swing / raise / turn in
    this.set('UpperArm.L', [[AY, p.armLy || 0], [AX, p.armL], [AZ, dL + (p.armLz || 0)]]);
    this.set('UpperArm.R', [[AY, p.armRy || 0], [AX, p.armR], [AZ, dR + (p.armRz || 0)]]);
    // elbow hinge is the side axis *after* the drop
    this.set('LowerArm.L', [[AX, p.elbowL, preL]]);
    this.set('LowerArm.R', [[AX, p.elbowR, preR]]);
    this.set('Chest', [[AY, p.twist || 0]]);
    this.set('Head', [[AX, p.head || 0]]);
  }
}

export { SkeletonUtils };
