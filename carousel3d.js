import * as THREE from 'https://esm.sh/three@0.170.0';
import { CSS3DRenderer, CSS3DObject } from 'https://esm.sh/three@0.170.0/examples/jsm/renderers/CSS3DRenderer.js';

const stage = document.querySelector('.curved-stage');
const slides = [...document.querySelectorAll('.work-slide')];
if (stage && slides.length) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera();
  const renderer = new CSS3DRenderer();
  const cameraDistance = 1400;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  renderer.domElement.className = 'work-three-renderer';
  renderer.domElement.style.position = 'absolute';
  renderer.domElement.style.inset = '0';
  renderer.domElement.style.zIndex = '1';
  const objects = slides.map((slide) => {
    slide.style.top = '0';
    slide.style.left = '0';
    slide.style.transition = 'opacity .35s ease';
    const object = new CSS3DObject(slide);
    scene.add(object);
    return { object, target: new THREE.Vector3(), rotation: 0, offset: 0 };
  });
  stage.appendChild(renderer.domElement);
  let selected = Math.max(0, Number.parseInt(document.querySelector('#work-count')?.textContent || '1', 10) - 1);
  let frame = 0;
  function signedOffset(index) {
    let offset = (index - selected + slides.length) % slides.length;
    if (offset > slides.length / 2) offset -= slides.length;
    return offset;
  }
  function layout() {
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    if (!width || !height) return;
    camera.fov = 2 * Math.atan(height / (2 * cameraDistance)) * 180 / Math.PI;
    camera.aspect = width / height;
    camera.position.set(0, 0, cameraDistance);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    const baseWidth = Math.min(width * (width < 700 ? .56 : .205), 490);
    const baseHeight = height * .96;
    const gap = Math.max(14, Math.min(30, width * .016));
    const widths = [0, 1, 2].map((distance) => {
      const depth = -200 + distance * 100;
      const scale = cameraDistance / (cameraDistance - depth);
      return baseWidth * scale * Math.cos(distance * .12);
    });
    const centres = [0, (widths[0] + widths[1]) / 2 + gap];
    centres[2] = centres[1] + (widths[1] + widths[2]) / 2 + gap;
    for (const [index, item] of objects.entries()) {
      const offset = signedOffset(index);
      const distance = Math.abs(offset);
      const depth = -200 + distance * 100;
      const scale = cameraDistance / (cameraDistance - depth);
      item.object.element.style.width = `${baseWidth}px`;
      item.object.element.style.height = `${baseHeight}px`;
      item.target.set((Math.sign(offset) * centres[distance]) / scale, 0, depth);
      item.rotation = -offset * .12;
      if (Math.abs(item.offset - offset) > 2) {
        item.object.element.style.opacity = '0';
        item.object.position.copy(item.target);
        item.object.rotation.y = item.rotation;
        requestAnimationFrame(() => { item.object.element.style.opacity = '1'; });
      }
      item.offset = offset;
      item.object.element.style.zIndex = String(10 - distance);
      item.object.element.tabIndex = distance === 0 ? 0 : -1;
    }
  }
  function animate() {
    for (const item of objects) {
      const factor = reduceMotion.matches ? 1 : .13;
      item.object.position.lerp(item.target, factor);
      item.object.rotation.y += (item.rotation - item.object.rotation.y) * factor;
    }
    renderer.render(scene, camera);
    frame = requestAnimationFrame(animate);
  }
  window.MOTR1Work3D = { paint(index) { selected = index; layout(); } };
  layout();
  animate();
  new ResizeObserver(layout).observe(stage);
  window.addEventListener('pagehide', () => cancelAnimationFrame(frame), { once: true });
}
