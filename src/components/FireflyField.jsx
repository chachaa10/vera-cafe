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

  const leafCount = isSmallScreen ? 3 : 7;
  const leafGeometry = new THREE.BufferGeometry();
  leafGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        0, 0, 0,
        0, 0.26, 0,
        0.09, 0.16, 0,
        0.13, 0, 0,
        0.09, -0.16, 0,
        0, -0.26, 0,
        -0.09, -0.16, 0,
        -0.13, 0, 0,
        -0.09, 0.16, 0,
      ]),
      3,
    ),
  );
  leafGeometry.setIndex([
    0, 1, 2,
    0, 2, 3,
    0, 3, 4,
    0, 4, 5,
    0, 5, 6,
    0, 6, 7,
    0, 7, 8,
    0, 8, 1,
  ]);

  const leafMaterials = [
    new THREE.MeshBasicMaterial({
      color: 0xd8b87e,
      transparent: true,
      opacity: isSmallScreen ? 0.14 : 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
    new THREE.MeshBasicMaterial({
      color: 0xefe0bd,
      transparent: true,
      opacity: isSmallScreen ? 0.1 : 0.13,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  ];

  const leaves = Array.from({ length: leafCount }, (_, i) => {
    const mesh = new THREE.Mesh(leafGeometry, leafMaterials[i % leafMaterials.length]);
    mesh.position.set(
      (Math.random() - 0.5) * 8,
      (Math.random() - 0.5) * 5,
      -0.4 + Math.random() * 1.2,
    );
    mesh.scale.setScalar(0.7 + Math.random() * 0.5);
    mesh.rotation.z = Math.random() * Math.PI * 2;
    scene.add(mesh);
    return {
      mesh,
      fall: 0.00012 + Math.random() * 0.00016,
      sway: 0.00016 + Math.random() * 0.00012,
      phase: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.00028,
    };
  });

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

      for (const leaf of leaves) {
        leaf.mesh.position.y -= leaf.fall * delta;
        if (leaf.mesh.position.y < -2.7) {
          leaf.mesh.position.y = 2.7;
          leaf.mesh.position.x = (Math.random() - 0.5) * 8;
        }

        leaf.mesh.position.x += Math.sin(elapsed * 0.35 + leaf.phase) * leaf.sway * delta;
        if (leaf.mesh.position.x > 4.5) leaf.mesh.position.x = -4.5;
        if (leaf.mesh.position.x < -4.5) leaf.mesh.position.x = 4.5;

        leaf.mesh.rotation.z += leaf.spin * delta;
        leaf.mesh.rotation.y = Math.sin(elapsed * 0.5 + leaf.phase) * 0.65;
      }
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
    leafGeometry.dispose();
    leafMaterials.forEach((leafMaterial) => leafMaterial.dispose());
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
