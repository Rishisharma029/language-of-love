import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { LANGUAGES, type LanguageEntry } from '../data/languages';
import { createLanguageTextAtlas } from '../graphics/textAtlas';
import {
  buildRoseGeometryBuffers,
  type PackedAttributeBuffers,
  type RoseInstanceMetadata,
} from '../graphics/roseGeometry';
import { createRoseMaterial } from '../graphics/roseShaders';
import {
  evaluateTimeline,
  sampleCameraCurve,
  TOTAL_DURATION,
  type TimelineSnapshot,
} from '../graphics/timeline';

export interface HoveredPhrase {
  language: LanguageEntry;
  x: number;
  y: number;
}

interface RoseCanvasProps {
  isPlaying: boolean;
  seekVersion: number;
  seekTimeRef: React.MutableRefObject<number | null>;
  onTimelineUpdate: (snapshot: TimelineSnapshot) => void;
  onHoverPhrase: (hovered: HoveredPhrase | null) => void;
  onReady: () => void;
}

export const RoseCanvas: React.FC<RoseCanvasProps> = ({
  isPlaying,
  seekVersion,
  seekTimeRef,
  onTimelineUpdate,
  onHoverPhrase,
  onReady,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const onTimelineUpdateRef = useRef(onTimelineUpdate);
  onTimelineUpdateRef.current = onTimelineUpdate;

  const onHoverPhraseRef = useRef(onHoverPhrase);
  onHoverPhraseRef.current = onHoverPhrase;

  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  const elapsedRef = useRef<number>(0);
  const snapNextFrameRef = useRef<boolean>(true);
  const controlsUnlockedRef = useRef<boolean>(false);

  // Handle seek commands from timeline bar / phase buttons / replay
  useEffect(() => {
    if (seekTimeRef.current !== null) {
      elapsedRef.current = seekTimeRef.current;
      seekTimeRef.current = null;
      snapNextFrameRef.current = true;
      controlsUnlockedRef.current = elapsedRef.current >= TOTAL_DURATION;
    }
  }, [seekVersion, seekTimeRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animFrameId = 0;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030305');

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 80);
    camera.position.set(0, 0.85, 8.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(new THREE.Color('#030305'), 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    container.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.24, // refined subtle halo so crimson/rose gradients stay rich
      0.45, // moderate aura radius
      0.62  // high threshold so readable macro text never blows out
    );
    composer.addPass(bloomPass);

    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.minDistance = 0.45;
    controls.maxDistance = 18.0;
    controls.enablePan = true;
    controls.enabled = false;

    const roseGroup = new THREE.Group();
    scene.add(roseGroup);

    let baseMesh: THREE.Mesh | null = null;
    let petalMesh: THREE.Mesh | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let baseGeom: THREE.InstancedBufferGeometry | null = null;
    let petalGeom: THREE.InstancedBufferGeometry | null = null;
    let disposeAtlas: (() => void) | null = null;
    let instanceMeta: RoseInstanceMetadata[] = [];

    const desiredPos = new THREE.Vector3();
    const desiredTarget = new THREE.Vector3();
    const currentLookAt = new THREE.Vector3(0, 0.72, 0);

    // Reusable objects for free-explore hover inspection
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const invRoseMatrix = new THREE.Matrix4();
    const localRay = new THREE.Ray();
    const closestPt = new THREE.Vector3();
    let lastHoverCheck = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!controlsUnlockedRef.current || instanceMeta.length === 0) {
        onHoverPhraseRef.current(null);
        return;
      }
      if (e.buttons !== 0) {
        onHoverPhraseRef.current(null);
        return;
      }

      const now = performance.now();
      if (now - lastHoverCheck < 45) return;
      lastHoverCheck = now;

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNdc, camera);
      invRoseMatrix.copy(roseGroup.matrixWorld).invert();
      localRay.copy(raycaster.ray).applyMatrix4(invRoseMatrix);

      let bestIdx = -1;
      let bestDistSq = 0.048 * 0.048; // tight hit threshold in world units
      let bestCamDist = Infinity;

      for (let i = 0; i < instanceMeta.length; i++) {
        const m = instanceMeta[i];
        const distSq = localRay.distanceSqToPoint(m.bloomPos);
        if (distSq < bestDistSq) {
          localRay.closestPointToPoint(m.bloomPos, closestPt);
          const camD = closestPt.distanceToSquared(localRay.origin);
          if (camD < bestCamDist) {
            bestCamDist = camD;
            bestDistSq = distSq;
            bestIdx = i;
          }
        }
      }

      if (bestIdx >= 0) {
        const lang = LANGUAGES[instanceMeta[bestIdx].languageIndex];
        if (lang) {
          onHoverPhraseRef.current({
            language: lang,
            x: e.clientX,
            y: e.clientY,
          });
          return;
        }
      }
      onHoverPhraseRef.current(null);
    };

    const handlePointerLeave = () => {
      onHoverPhraseRef.current(null);
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    const handleResize = () => {
      if (disposed || !container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Async setup: wait for fonts -> build multi-script 4096x4096 texture atlas -> build 22,186 instances
    (async () => {
      const atlas = await createLanguageTextAtlas(renderer);
      if (disposed) {
        atlas.dispose();
        return;
      }
      disposeAtlas = atlas.dispose;

      const data = buildRoseGeometryBuffers(atlas.entries);
      instanceMeta = data.metadata;

      const buildInstancedGeom = (
        plane: THREE.PlaneGeometry,
        buf: PackedAttributeBuffers
      ): THREE.InstancedBufferGeometry => {
        const g = new THREE.InstancedBufferGeometry();
        g.index = plane.index;
        g.setAttribute('position', plane.getAttribute('position'));
        g.setAttribute('uv', plane.getAttribute('uv'));
        g.instanceCount = buf.count;
        g.setAttribute('aUvRect', new THREE.InstancedBufferAttribute(buf.uvRect, 4));
        g.setAttribute('aScatterPosScale', new THREE.InstancedBufferAttribute(buf.scatterPosScale, 4));
        g.setAttribute('aBudPosAspect', new THREE.InstancedBufferAttribute(buf.budPosAspect, 4));
        g.setAttribute('aBudRot', new THREE.InstancedBufferAttribute(buf.budRot, 4));
        g.setAttribute('aBloomPosLayer', new THREE.InstancedBufferAttribute(buf.bloomPosLayer, 4));
        g.setAttribute('aBloomRot', new THREE.InstancedBufferAttribute(buf.bloomRot, 4));
        g.setAttribute('aColorPart', new THREE.InstancedBufferAttribute(buf.colorPart, 4));
        g.setAttribute('aBudColorSeed', new THREE.InstancedBufferAttribute(buf.budColorSeed, 4));
        g.setAttribute('aTiming', new THREE.InstancedBufferAttribute(buf.timing, 2));
        return g;
      };

      const plane = new THREE.PlaneGeometry(1, 1);
      baseGeom = buildInstancedGeom(plane, data.base);
      petalGeom = buildInstancedGeom(plane, data.petals);
      plane.dispose();

      material = createRoseMaterial(atlas.texture);

      baseMesh = new THREE.Mesh(baseGeom, material);
      baseMesh.frustumCulled = false;
      baseMesh.renderOrder = 0;

      petalMesh = new THREE.Mesh(petalGeom, material);
      petalMesh.frustumCulled = false;
      petalMesh.renderOrder = 1;

      roseGroup.add(baseMesh);
      roseGroup.add(petalMesh);
      onReadyRef.current();

      let lastTime = performance.now();
      let liveClock = 0;
      let lastHudEmit = 0;

      const animate = (now: number) => {
        if (disposed) return;
        animFrameId = requestAnimationFrame(animate);

        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        liveClock += dt;

        if (isPlayingRef.current && elapsedRef.current < TOTAL_DURATION) {
          elapsedRef.current = Math.min(TOTAL_DURATION, elapsedRef.current + dt);
        }

        const snapshot = evaluateTimeline(elapsedRef.current);

        // Update shader uniforms
        if (material) {
          material.uniforms.uTime.value = liveClock;
          material.uniforms.uGatherProgress.value = snapshot.gatherProgress;
          material.uniforms.uStemProgress.value = snapshot.stemProgress;
          material.uniforms.uBloomProgress.value = snapshot.bloomProgress;
          material.uniforms.uMacroDim.value = snapshot.macroDim;
        }

        // Gentle continuous rotation once bloomed / orbiting
        if (elapsedRef.current >= 16.5) {
          roseGroup.rotation.y += dt * 0.068;
        } else {
          roseGroup.rotation.y = Math.sin(liveClock * 0.25) * 0.03;
        }

        // Camera choreography vs free OrbitControls
        if (elapsedRef.current < TOTAL_DURATION) {
          if (controls.enabled) {
            controls.enabled = false;
            controlsUnlockedRef.current = false;
          }

          sampleCameraCurve(elapsedRef.current, desiredPos, desiredTarget);

          if (snapNextFrameRef.current) {
            camera.position.copy(desiredPos);
            currentLookAt.copy(desiredTarget);
            snapNextFrameRef.current = false;
          } else {
            const damp = 1.0 - Math.exp(-dt * 5.8);
            camera.position.lerp(desiredPos, damp);
            currentLookAt.lerp(desiredTarget, damp);
          }

          camera.lookAt(currentLookAt);
        } else {
          // Seamless handoff to damped OrbitControls when 25s timeline completes
          if (!controlsUnlockedRef.current) {
            sampleCameraCurve(TOTAL_DURATION, desiredPos, desiredTarget);
            if (snapNextFrameRef.current) {
              camera.position.copy(desiredPos);
              currentLookAt.copy(desiredTarget);
              snapNextFrameRef.current = false;
            }
            controls.target.copy(currentLookAt);
            controls.enabled = true;
            controls.update();
            controlsUnlockedRef.current = true;
          }
          controls.update();
        }

        // Throttle React HUD state updates cleanly (~30fps) while WebGL runs at 60fps
        if (now - lastHudEmit > 30 || snapshot.isComplete) {
          lastHudEmit = now;
          onTimelineUpdateRef.current(snapshot);
        }

        composer.render();
      };

      animFrameId = requestAnimationFrame(animate);
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);
      controls.dispose();
      if (baseMesh) roseGroup.remove(baseMesh);
      if (petalMesh) roseGroup.remove(petalMesh);
      baseGeom?.dispose();
      petalGeom?.dispose();
      material?.dispose();
      disposeAtlas?.();
      bloomPass.dispose();
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="rose-canvas-container" />;
};
