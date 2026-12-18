import * as THREE from 'three';

/** WASD/arrows + on-screen stick (shown on touch devices). */
export class InputController {
  private readonly keys = new Set<string>();
  private readonly stickVec = new THREE.Vector2();
  private pointerId: number | null = null;
  private cx = 0; private cy = 0; private radius = 1;

  private onKeyDown = (e: KeyboardEvent) => { this.keys.add(e.code); };
  private onKeyUp = (e: KeyboardEvent) => { this.keys.delete(e.code); };
  private onBlur = () => { this.keys.clear(); };

  private onStickDown = (e: PointerEvent) => {
    e.preventDefault();
    const r = this.stick.getBoundingClientRect();
    this.pointerId = e.pointerId;
    this.cx = r.left + r.width / 2; this.cy = r.top + r.height / 2; this.radius = r.width * 0.42;
    try { this.stick.setPointerCapture(e.pointerId); } catch { /* synthetic */ }
    this.move(e.clientX, e.clientY);
  };
  private onStickMove = (e: PointerEvent) => { if (e.pointerId === this.pointerId) { e.preventDefault(); this.move(e.clientX, e.clientY); } };
  private onStickUp = (e: PointerEvent) => {
    if (e.pointerId !== this.pointerId) return;
    this.pointerId = null;
    this.stickVec.set(0, 0);
    this.knob.style.transform = 'translate(-50%,-50%)';
  };

  constructor(private stick: HTMLElement, private knob: HTMLElement) {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    stick.addEventListener('pointerdown', this.onStickDown);
    stick.addEventListener('pointermove', this.onStickMove);
    stick.addEventListener('pointerup', this.onStickUp);
    stick.addEventListener('pointercancel', this.onStickUp);
  }

  private move(x: number, y: number): void {
    this.stickVec.set((x - this.cx) / this.radius, (y - this.cy) / this.radius);
    if (this.stickVec.lengthSq() > 1) this.stickVec.normalize();
    this.knob.style.transform = `translate(calc(-50% + ${this.stickVec.x * 38}px), calc(-50% + ${this.stickVec.y * 38}px))`;
  }

  /** x = right, y = down the screen (towards the camera). */
  read(target: THREE.Vector2): THREE.Vector2 {
    target.set(0, 0);
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) target.x -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) target.x += 1;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) target.y -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) target.y += 1;
    target.add(this.stickVec);
    if (target.lengthSq() > 1) target.normalize();
    return target;
  }

  clear(): void { this.keys.clear(); }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    this.stick.removeEventListener('pointerdown', this.onStickDown);
    this.stick.removeEventListener('pointermove', this.onStickMove);
    this.stick.removeEventListener('pointerup', this.onStickUp);
    this.stick.removeEventListener('pointercancel', this.onStickUp);
  }
}
