import * as THREE from 'three';
import { N, roadCoord, roadW, CURB, terrainH } from './world.js';

const CYCLE = 18;
const COL = { green: new THREE.Color('#2dff6a'), yellow: new THREE.Color('#ffc21a'), red: new THREE.Color('#ff2a2a') };

// Traffic signals at every intersection. AI traffic obeys them; the player can run them.
export class TrafficLights {
  constructor(game) {
    this.game = game;
    const n = (N + 1) * (N + 1);
    const poleGeo = new THREE.CylinderGeometry(0.1, 0.12, 5, 6).translate(0, 2.5 + CURB, 0);
    const boxGeo = new THREE.BoxGeometry(0.55, 0.9, 0.55).translate(0, 5.2 + CURB, 0);
    const lampGeo = new THREE.BoxGeometry(0.62, 0.28, 0.62);
    this.poles = new THREE.InstancedMesh(poleGeo, new THREE.MeshLambertMaterial({ color: '#2b2f33' }), n);
    this.boxes = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial({ color: '#1b1d20' }), n);
    const lampMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    this.lampX = new THREE.InstancedMesh(lampGeo, lampMat, n); // faces traffic moving along X
    this.lampZ = new THREE.InstancedMesh(lampGeo, lampMat, n);
    this.nodes = [];
    const m = new THREE.Matrix4();
    let k = 0;
    for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
      const x = roadCoord(i) + roadW(i) / 2 + 0.7, z = roadCoord(j) + roadW(j) / 2 + 0.7;
      const ty = terrainH(x, z);
      m.makeTranslation(x, ty, z);
      this.poles.setMatrixAt(k, m); this.boxes.setMatrixAt(k, m);
      m.makeTranslation(x, 5.45 + CURB + ty, z); this.lampX.setMatrixAt(k, m);
      m.makeTranslation(x, 4.95 + CURB + ty, z); this.lampZ.setMatrixAt(k, m);
      this.lampX.setColorAt(k, COL.red); this.lampZ.setColorAt(k, COL.red);
      game.world.addCollider({ minX: x - 0.15, maxX: x + 0.15, minZ: z - 0.15, maxZ: z + 0.15, maxY: 5.5 + ty, type: 'pole' });
      this.nodes.push({ i, j, k });
      k++;
    }
    this.poles.castShadow = true;
    game.scene.add(this.poles, this.boxes, this.lampX, this.lampZ);
    this.t = 0;
  }
  phase(i, j) {
    const off = (i * 7 + j * 13) % CYCLE;
    return (this.game.time + off) % CYCLE;
  }
  // 'green' | 'yellow' | 'red' for traffic travelling along axis ('x' or 'z') into node (i,j)
  state(i, j, axis) {
    const p = this.phase(i, j);
    if (axis === 'x') return p < 7.5 ? 'green' : p < 9 ? 'yellow' : 'red';
    return p < 9 ? 'red' : p < 16.5 ? 'green' : 'yellow';
  }
  update(dt) {
    this.t -= dt;
    if (this.t > 0) return;
    this.t = 0.25;
    for (const nd of this.nodes) {
      this.lampX.setColorAt(nd.k, COL[this.state(nd.i, nd.j, 'x')]);
      this.lampZ.setColorAt(nd.k, COL[this.state(nd.i, nd.j, 'z')]);
    }
    this.lampX.instanceColor.needsUpdate = true;
    this.lampZ.instanceColor.needsUpdate = true;
  }
}
