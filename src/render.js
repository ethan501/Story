import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';

// Colour grade applied after tone mapping: warm highlights, teal-ish shadows,
// a touch more saturation and a soft vignette. Gives the sun-baked look.
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    saturation: { value: 1.12 },
    warmth: { value: 0.06 },
    vignette: { value: 0.32 },
    night: { value: 0 },
  },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float saturation; uniform float warmth; uniform float vignette; uniform float night; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722));
      c.rgb = mix(vec3(l), c.rgb, saturation);
      // split-tone: warm highlights, cool shadows (cooler and bluer at night)
      vec3 hi = vec3(1.0 + warmth, 1.0 + warmth * 0.35, 1.0 - warmth * 0.6);
      vec3 lo = mix(vec3(0.97, 1.0, 1.03), vec3(0.92, 0.97, 1.08), night);
      c.rgb *= mix(lo, hi, smoothstep(0.15, 0.85, l));
      // gentle S-curve
      c.rgb = mix(c.rgb, c.rgb * c.rgb * (3.0 - 2.0 * c.rgb), 0.25);
      vec2 d = vUv - 0.5;
      c.rgb *= 1.0 - vignette * smoothstep(0.25, 0.85, dot(d, d) * 2.2);
      gl_FragColor = c;
    }`,
};

// Give a Sky instance a brightness/saturation control so ACES doesn't wash it to white.
function tameSky(sky, gain) {
  const m = sky.material;
  m.uniforms.skyGain = { value: gain };
  m.fragmentShader = 'uniform float skyGain;\n' + m.fragmentShader.replace(
    'gl_FragColor = vec4( retColor, 1.0 );',
    'float sl = dot(retColor, vec3(0.2126, 0.7152, 0.0722)); retColor = mix(vec3(sl), retColor, 1.35); gl_FragColor = vec4( max(retColor, 0.0) * skyGain, 1.0 );',
  );
  m.needsUpdate = true;
}

export class RenderPipeline {
  constructor(game) {
    this.game = game;
    const r = game.renderer;
    this.post = game.quality === 'high';
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.55;

    // Physically based sky (Rayleigh/Mie scattering)
    this.sky = new Sky();
    this.sky.scale.setScalar(3000);
    this.sky.material.depthWrite = false;
    const u = this.sky.material.uniforms;
    u.turbidity.value = 2.6;
    u.rayleigh.value = 2.0;
    u.mieCoefficient.value = 0.004;
    u.mieDirectionalG.value = 0.82;
    tameSky(this.sky, 0.55);
    game.scene.add(this.sky);

    // A second sky in its own scene, used to bake the environment map (reflections + ambient light)
    this.envScene = new THREE.Scene();
    this.envSky = new Sky();
    this.envSky.scale.setScalar(100);
    this.envSky.material.uniforms.turbidity.value = 2.6;
    this.envSky.material.uniforms.rayleigh.value = 2.0;
    this.envSky.material.uniforms.mieCoefficient.value = 0.004;
    this.envSky.material.uniforms.mieDirectionalG.value = 0.82;
    tameSky(this.envSky, 0.7);
    this.envScene.add(this.envSky);
    // dark "ground" half so reflections show a horizon
    const ground = new THREE.Mesh(new THREE.SphereGeometry(90, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#3a3f44', side: THREE.BackSide }));
    this.envGround = ground;
    this.envScene.add(ground);
    this.pmrem = new THREE.PMREMGenerator(r);
    this.envRT = null;
    this.envT = 0;
    this.lastSun = new THREE.Vector3(9, 9, 9);

    if (this.post) {
      const size = r.getDrawingBufferSize(new THREE.Vector2());
      const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
      this.composer = new EffectComposer(r, rt);
      this.composer.addPass(new RenderPass(game.scene, game.camera));
      this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.32, 0.55, 0.92);
      this.composer.addPass(this.bloom);
      this.composer.addPass(new OutputPass());
      this.grade = new ShaderPass(GradeShader);
      this.composer.addPass(this.grade);
    }
  }

  setSun(dir, night, rain) {
    const u = this.sky.material.uniforms;
    u.sunPosition.value.copy(dir);
    u.turbidity.value = 2.6 + rain * 14;
    u.rayleigh.value = 2.0 + rain * 1.5;
    this.envSky.material.uniforms.sunPosition.value.copy(dir);
    this.envSky.material.uniforms.turbidity.value = u.turbidity.value;
    this.envSky.material.uniforms.rayleigh.value = u.rayleigh.value;
    // the Preetham sky goes pitch black at night; lift it a little with the moonlit ground colour
    this.envGround.material.color.setRGB(0.22 - night * 0.18, 0.24 - night * 0.19, 0.27 - night * 0.18);
    this.night = night;
    if (this.grade) {
      this.grade.uniforms.night.value = night;
      this.grade.uniforms.warmth.value = 0.07 * (1 - night) - rain * 0.04;
      this.grade.uniforms.saturation.value = 1.12 - rain * 0.2;
    }
    if (this.bloom) {
      this.bloom.strength = 0.28 + night * 0.35;
      this.bloom.threshold = 0.9 - night * 0.15;
    }
    // exposure: brighter at night so the city stays readable
    this.game.renderer.toneMappingExposure = 0.6 + night * 0.25;
  }

  updateEnv(dt) {
    this.envT -= dt;
    const sun = this.envSky.material.uniforms.sunPosition.value;
    if (this.envT > 0 && sun.distanceTo(this.lastSun) < 0.03) return;
    this.envT = 3;
    this.lastSun.copy(sun);
    const old = this.envRT;
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 200);
    this.game.scene.environment = this.envRT.texture;
    if (old) old.dispose();
  }

  follow(cam) { this.sky.position.copy(cam.position); }

  resize(w, h) {
    if (!this.composer) return;
    const pr = this.game.renderer.getPixelRatio();
    this.composer.setSize(w, h);
    this.bloom.resolution.set((w * pr) / 2, (h * pr) / 2);
  }

  render() {
    if (this.composer) this.composer.render();
    else this.game.renderer.render(this.game.scene, this.game.camera);
  }
}
