import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { HorizontalTiltShiftShader } from 'three/addons/shaders/HorizontalTiltShiftShader.js';
import { VerticalTiltShiftShader } from 'three/addons/shaders/VerticalTiltShiftShader.js';

/** Final look in display space: warm grade, gentle contrast, saturation and a vignette. */
const GradeShader = {
  uniforms: { tDiffuse: { value: null }, uVignette: { value: 0.42 }, uWarm: { value: 0.06 }, uSat: { value: 1.12 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uVignette; uniform float uWarm; uniform float uSat; varying vec2 vUv;
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(vec3(l), c.rgb, uSat);
      c.rgb = (c.rgb - 0.5) * 1.06 + 0.5;
      c.rgb += vec3(uWarm, uWarm * 0.45, -uWarm * 0.6) * (1.0 - l);
      vec2 d = vUv - 0.5; d.x *= 1.25;
      c.rgb *= 1.0 - uVignette * smoothstep(0.25, 0.85, length(d));
      gl_FragColor = c;
    }`,
};

export interface LookSettings { tilt: number; focus: number; bloom: number; threshold: number; vignette: number }

/** HD-2D style post stack: bloom → tilt-shift (miniature blur at top/bottom) → tone map → grade. */
export class Post {
  readonly composer: EffectComposer;
  private render: RenderPass;
  private bloom: UnrealBloomPass;
  private tiltH: ShaderPass;
  private tiltV: ShaderPass;
  private grade: ShaderPass;
  private look: LookSettings = { tilt: 2.4, focus: 0.5, bloom: 0.4, threshold: 0.82, vignette: 0.42 };
  private size = new THREE.Vector2(1, 1);

  constructor(renderer: THREE.WebGLRenderer) {
    this.composer = new EffectComposer(renderer);
    this.render = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera());
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.55, 0.82);
    this.tiltH = new ShaderPass(HorizontalTiltShiftShader);
    this.tiltV = new ShaderPass(VerticalTiltShiftShader);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.render);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.tiltH);
    this.composer.addPass(this.tiltV);
    this.composer.addPass(new OutputPass());
    this.composer.addPass(this.grade);
  }

  setScene(scene: THREE.Scene, camera: THREE.Camera, look: Partial<LookSettings>): void {
    this.render.scene = scene;
    this.render.camera = camera;
    this.look = { ...this.look, ...look };
    this.apply();
  }

  setSize(w: number, h: number, dpr: number): void {
    this.size.set(w, h);
    this.composer.setPixelRatio(dpr);
    this.composer.setSize(w, h);
    this.apply();
  }

  private apply(): void {
    const L = this.look;
    this.bloom.strength = L.bloom;
    this.bloom.threshold = L.threshold;
    this.tiltH.uniforms.h.value = L.tilt / this.size.x;
    this.tiltH.uniforms.r.value = L.focus;
    this.tiltV.uniforms.v.value = L.tilt / this.size.y;
    this.tiltV.uniforms.r.value = L.focus;
    this.tiltH.enabled = this.tiltV.enabled = L.tilt > 0;
    this.grade.uniforms.uVignette.value = L.vignette;
  }

  draw(): void { this.composer.render(); }
}
