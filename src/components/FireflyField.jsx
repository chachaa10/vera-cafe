import { useEffect, useRef } from 'react';

function createField(THREE, host) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 6;
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const glow = document.createElement('canvas');
  glow.width = 64;
  glow.height = 64;
  const context = glow.getContext('2d');
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 240, 197, 0.75)');
  gradient.addColorStop(0.3, 'rgba(231, 201, 143, 0.35)');
  gradient.addColorStop(1, 'rgba(231, 201, 143, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(glow);
  const isSmallScreen = window.innerWidth < 700;
  const count = isSmallScreen ? 7 : 14;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    speeds[i] = 0.0007 + Math.random() * 0.0014;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    size: isSmallScreen ? 0.072 : 0.09,
    map: texture,
    color: 0xe8cf9c,
    transparent: true,
    opacity: isSmallScreen ? 0.42 : 0.54,
    depthWrite: false,
    sizeAttenuation: true,
  });

  scene.add(new THREE.Points(geometry, material));

  const resize = () => {
    const rect = host.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  let frame;
  let previous = performance.now();
  let elapsed = 0;

  const draw = (now) => {
    const delta = Math.min(32, now - previous);
    previous = now;

    if (!reduceMotion) {
      elapsed += delta / 1000;
      const attribute = geometry.attributes.position;
      const array = attribute.array;

      for (let i = 0; i < count; i += 1) {
        const x = i * 3;
        const y = x + 1;

        array[y] += speeds[i] * delta;
        if (array[y] > 2.5) array[y] = -2.5;

        array[x] += Math.sin(elapsed * 0.25 + phases[i]) * 0.00035 * delta;
        if (array[x] > 4.5) array[x] = -4.5;
        if (array[x] < -4.5) array[x] = 4.5;
      }

      attribute.needsUpdate = true;
    }

    renderer.render(scene, camera);
    if (!reduceMotion) frame = requestAnimationFrame(draw);
  };

  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    geometry.dispose();
    material.dispose();
    texture.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

export default function FireflyField() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let dispose = () => {};

    import('../lib/threeCore.js')
      .then((THREE) => {
        if (cancelled) return;
        dispose = createField(THREE, host);
      })
      .catch(() => {
        // The hero photo and copy remain fully usable if WebGL is unavailable.
      });

    return () => {
      cancelled = true;
      dispose();
    };
  }, []);

  return <div className="fireflies" ref={hostRef} aria-hidden="true" />;
}
