import type * as THREE from 'three';

/** Anything the Game can show: the Malaysia map, a state world, or the intro backdrop. */
export interface GameScene {
  readonly scene: THREE.Scene;
  readonly camera: THREE.Camera;
  update(dt: number, elapsed: number): void;
  resize(width: number, height: number): void;
  dispose(): void;
}
