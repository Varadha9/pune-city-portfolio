import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function HeroCanvas({ isTurbo = false }) {
  const mountRef = useRef(null);
  const isTurboRef = useRef(isTurbo);

  useEffect(() => {
    isTurboRef.current = isTurbo;
  }, [isTurbo]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // ── SCENE ──────────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06040a, 0.014);
    scene.background = new THREE.Color(0x06040a);

    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 600);
    camera.position.set(0, 3.8, 11);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // ── LIGHTING ───────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x1a0a2e, 2.0));

    const sunLight = new THREE.DirectionalLight(0xff6600, 2.2);
    sunLight.position.set(-20, 12, -30);
    sunLight.castShadow = true;
    scene.add(sunLight);

    const pinkRim = new THREE.DirectionalLight(0xff137d, 3.0);
    pinkRim.position.set(10, 5, 8);
    scene.add(pinkRim);

    const cyanFill = new THREE.PointLight(0x00e5ff, 2.5, 30);
    cyanFill.position.set(-6, 3, 4);
    scene.add(cyanFill);

    const groundBounce = new THREE.PointLight(0xff137d, 1.5, 12);
    groundBounce.position.set(0, 0.3, 0);
    scene.add(groundBounce);

    // ── RETRO HORIZON SUN ──────────────────────────────────────────────────
    const sunGeo = new THREE.CircleGeometry(18, 64);
    const sunMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv;
        void main(){
          float d=length(vUv-0.5)*2.0;
          vec3 top=vec3(1.0,0.24,0.49);
          vec3 bot=vec3(1.0,0.48,0.0);
          vec3 col=mix(top,bot,vUv.y);
          // horizontal scanlines on sun
          float lines=step(0.5,fract(vUv.y*18.0));
          col*=mix(1.0,0.0,lines*0.45);
          float alpha=1.0-smoothstep(0.85,1.0,d);
          gl_FragColor=vec4(col,alpha*0.9);
        }
      `,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const sun = new THREE.Mesh(sunGeo, sunMat);
    sun.position.set(0, 10, -80);
    scene.add(sun);

    // ── PUNE CITY SKYLINE ──────────────────────────────────────────────────
    const buildingMat = new THREE.MeshStandardMaterial({ color: 0x0a0614, roughness: 0.9, metalness: 0.1 });
    const windowMatPink = new THREE.MeshBasicMaterial({ color: 0xff137d });
    const windowMatCyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const windowMatOrange = new THREE.MeshBasicMaterial({ color: 0xff7a00 });
    const windowMats = [windowMatPink, windowMatCyan, windowMatOrange];

    function makeBuilding(x, z, w, h, d) {
      const g = new THREE.BoxGeometry(w, h, d);
      const m = new THREE.Mesh(g, buildingMat);
      m.position.set(x, h / 2, z);
      m.castShadow = true;
      scene.add(m);

      // Neon window grid
      const cols = Math.floor(w / 1.2);
      const rows = Math.floor(h / 1.8);
      const wMat = windowMats[Math.floor(Math.random() * windowMats.length)];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.35) {
            const wg = new THREE.PlaneGeometry(0.4, 0.6);
            const wm = new THREE.Mesh(wg, wMat);
            wm.position.set(
              x - w / 2 + 0.8 + c * 1.2,
              1.2 + r * 1.8,
              z - d / 2 - 0.01
            );
            scene.add(wm);
          }
        }
      }
    }

    // Left skyline
    makeBuilding(-22, -55, 6, 28, 5);
    makeBuilding(-30, -60, 4, 18, 4);
    makeBuilding(-16, -50, 5, 22, 4);
    makeBuilding(-38, -65, 7, 35, 6);
    makeBuilding(-26, -70, 5, 14, 4);
    // Right skyline
    makeBuilding(22, -55, 6, 30, 5);
    makeBuilding(30, -60, 4, 20, 4);
    makeBuilding(16, -50, 5, 24, 4);
    makeBuilding(38, -65, 7, 38, 6);
    makeBuilding(28, -70, 5, 16, 4);

    // ── RETROWAVE NEON GRID ROAD ───────────────────────────────────────────
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x050310, roughness: 0.3, metalness: 0.7 });
    const road = new THREE.Mesh(new THREE.PlaneGeometry(14, 300), roadMat);
    road.rotation.x = -Math.PI / 2;
    road.receiveShadow = true;
    scene.add(road);

    // Neon grid lines (horizontal + vertical)
    const gridLineMat = new THREE.LineBasicMaterial({ color: 0xff137d, transparent: true, opacity: 0.35 });
    const gridGroup = new THREE.Group();

    // Vertical lines (lane markers)
    for (let x = -6; x <= 6; x += 2) {
      const pts = [new THREE.Vector3(x, 0.02, -150), new THREE.Vector3(x, 0.02, 50)];
      gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridLineMat));
    }
    // Horizontal lines (perspective grid)
    for (let z = -150; z <= 50; z += 6) {
      const pts = [new THREE.Vector3(-7, 0.02, z), new THREE.Vector3(7, 0.02, z)];
      gridGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridLineMat));
    }
    scene.add(gridGroup);

    // Moving lane dividers (yellow dashes)
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xffbe3b });
    const dashes = [];
    for (let i = -60; i < 60; i += 8) {
      const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 3.5), dashMat);
      dash.rotation.x = -Math.PI / 2;
      dash.position.set(0, 0.03, i);
      scene.add(dash);
      dashes.push(dash);
    }

    // Road edge neon strips
    const edgeMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    [-6.8, 6.8].forEach((ex) => {
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 300), edgeMat);
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(ex, 0.03, -75);
      scene.add(edge);
    });

    // ── SUPERCAR (Proper Shape) ────────────────────────────────────────────
    const carGroup = new THREE.Group();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a0a28,
      metalness: 0.95,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
    });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xff137d, metalness: 0.8, roughness: 0.2 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x050210,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.6,
      transparent: true,
      opacity: 0.88,
    });

    // Main chassis — tapered shape using scaled boxes
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.5, 4.6), bodyMat);
    chassis.position.y = 0.55;
    chassis.castShadow = true;
    carGroup.add(chassis);

    // Front hood (lower, tapered)
    const hood = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 1.6), bodyMat);
    hood.position.set(0, 0.88, -1.5);
    hood.rotation.x = 0.12;
    carGroup.add(hood);

    // Rear deck
    const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.18, 1.0), bodyMat);
    rearDeck.position.set(0, 0.88, 1.6);
    carGroup.add(rearDeck);

    // Cabin / greenhouse
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.52, 2.0), glassMat);
    cabin.position.set(0, 1.18, -0.1);
    cabin.rotation.x = -0.04;
    carGroup.add(cabin);

    // A-pillars
    [-0.82, 0.82].forEach((px) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.55, 0.12), bodyMat);
      pillar.position.set(px, 1.18, -1.05);
      pillar.rotation.z = px > 0 ? -0.18 : 0.18;
      carGroup.add(pillar);
    });

    // Rear spoiler
    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.07, 0.45), accentMat);
    spoilerWing.position.set(0, 1.28, 2.1);
    carGroup.add(spoilerWing);
    [-0.75, 0.75].forEach((px) => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.38, 0.12), accentMat);
      strut.position.set(px, 1.05, 2.1);
      carGroup.add(strut);
    });

    // Side skirts
    [-1.1, 1.1].forEach((px) => {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 3.8), accentMat);
      skirt.position.set(px, 0.35, 0);
      carGroup.add(skirt);
    });

    // Front splitter
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.06, 0.35), accentMat);
    splitter.position.set(0, 0.28, -2.35);
    carGroup.add(splitter);

    // Headlights (cyan LED strips)
    const hlMat = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    [-0.72, 0.72].forEach((px) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.1, 0.12), hlMat);
      hl.position.set(px, 0.72, -2.3);
      carGroup.add(hl);

      const spot = new THREE.SpotLight(0x00ffff, 5, 30, Math.PI / 8, 0.25, 1.2);
      spot.position.set(px, 0.72, -2.3);
      spot.target.position.set(px * 0.8, 0, -20);
      scene.add(spot.target);
      carGroup.add(spot);
    });

    // Taillights
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xff0044 });
    const taillight = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.09, 0.1), tlMat);
    taillight.position.set(0, 0.72, 2.32);
    carGroup.add(taillight);

    // Neon underglow
    const underglow = new THREE.PointLight(0xff137d, 6, 7);
    underglow.position.set(0, 0.12, 0);
    carGroup.add(underglow);

    // Wheels
    const wheels = [];
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0d0d10, roughness: 0.9 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.95, roughness: 0.15 });
    const brakeMat = new THREE.MeshStandardMaterial({ color: 0xff2200, metalness: 0.6, roughness: 0.4 });

    [[-1.12, 0.4, -1.4], [1.12, 0.4, -1.4], [-1.12, 0.4, 1.4], [1.12, 0.4, 1.4]].forEach(([x, y, z]) => {
      const wg = new THREE.Group();
      wg.position.set(x, y, z);

      const tire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.4, 0.3, 28).rotateZ(Math.PI / 2),
        tireMat
      );
      tire.castShadow = true;

      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.26, 0.32, 10).rotateZ(Math.PI / 2),
        rimMat
      );

      // Brake caliper
      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 0.22), brakeMat);
      caliper.position.set(0, 0.18, 0);

      wg.add(tire, rim, caliper);
      carGroup.add(wg);
      wheels.push(wg);
    });

    scene.add(carGroup);

    // ── FLOATING 3D "VI" ───────────────────────────────────────────────────
    const viMat = new THREE.MeshStandardMaterial({
      color: 0xff137d,
      emissive: 0x550020,
      metalness: 0.9,
      roughness: 0.1,
    });
    const viGroup = new THREE.Group();
    const beam = new THREE.BoxGeometry(0.22, 1.5, 0.22);

    const vL = new THREE.Mesh(beam, viMat); vL.position.set(-0.72, 0, 0); vL.rotation.z = -0.28;
    const vR = new THREE.Mesh(beam, viMat); vR.position.set(-0.32, 0, 0); vR.rotation.z = 0.28;
    const iB = new THREE.Mesh(beam, viMat); iB.position.set(0.48, 0, 0);
    viGroup.add(vL, vR, iB);
    viGroup.position.set(3.0, 2.6, -1.8);
    scene.add(viGroup);

    // ── PALM TREES ─────────────────────────────────────────────────────────
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x3d2010, roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x1a7a3a, roughness: 0.8, side: THREE.DoubleSide });
    const palmTrees = [];

    function makePalm(x, z) {
      const pg = new THREE.Group();
      pg.position.set(x, 0, z);

      const curve = new THREE.CubicBezierCurve3(
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 2.5, 0),
        new THREE.Vector3(x > 0 ? -0.5 : 0.5, 4.5, 0),
        new THREE.Vector3(x > 0 ? -1.0 : 1.0, 6.2, 0)
      );
      const trunk = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.2, 8, false), trunkMat);
      trunk.castShadow = true;
      pg.add(trunk);

      const crown = new THREE.Group();
      crown.position.set(x > 0 ? -1.0 : 1.0, 6.2, 0);
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.65, 3.0, 5).rotateX(Math.PI / 2.4), leafMat);
        leaf.rotation.y = angle;
        crown.add(leaf);
      }
      pg.add(crown);
      scene.add(pg);
      palmTrees.push({ group: pg, crown, baseX: x });
    }

    for (let z = -50; z < 50; z += 15) {
      makePalm(-8.5, z);
      makePalm(8.5, z + 7.5);
    }

    // ── FLOATING NEON PARTICLES ────────────────────────────────────────────
    const particleCount = 180;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const particleColors = [
      [1, 0.075, 0.49],   // pink
      [0, 0.898, 1],      // cyan
      [1, 0.478, 0],      // orange
    ];

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 28;
      pPositions[i * 3 + 1] = Math.random() * 14 + 0.5;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
      const c = particleColors[Math.floor(Math.random() * 3)];
      pColors[i * 3] = c[0]; pColors[i * 3 + 1] = c[1]; pColors[i * 3 + 2] = c[2];
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    const pMat = new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, opacity: 0.75 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ── MOUSE PARALLAX ─────────────────────────────────────────────────────
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      const r = container.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouseY = -(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // ── ANIMATION LOOP ─────────────────────────────────────────────────────
    const clock = new THREE.Clock();
    let animId;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const time = clock.getElapsedTime();
      const speed = isTurboRef.current ? 30 : 15;

      // Move dashes
      dashes.forEach((d) => {
        d.position.z += speed * delta;
        if (d.position.z > 30) d.position.z -= 90;
      });

      // Move grid
      gridGroup.position.z += speed * delta;
      if (gridGroup.position.z > 6) gridGroup.position.z -= 6;

      // Move palms
      palmTrees.forEach((p) => {
        p.group.position.z += speed * delta;
        if (p.group.position.z > 35) p.group.position.z -= 100;
        p.crown.rotation.z = Math.sin(time * 1.8 + p.baseX) * 0.09;
      });

      // Spin wheels
      wheels.forEach((w) => {
        w.children[0].rotation.x += speed * delta * 1.6;
        w.children[1].rotation.x += speed * delta * 1.6;
      });

      // Car suspension bounce
      carGroup.position.y = Math.sin(time * 5.5) * 0.022;
      carGroup.rotation.z = Math.sin(time * 2.8) * 0.008;

      // VI logo float
      viGroup.rotation.y = Math.sin(time * 1.1) * 0.4;
      viGroup.position.y = 2.6 + Math.sin(time * 2.2) * 0.18;

      // Particles drift upward
      const pos = pGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += 0.008;
        if (pos[i * 3 + 1] > 15) pos[i * 3 + 1] = 0.5;
      }
      pGeo.attributes.position.needsUpdate = true;

      // Camera parallax
      camera.position.x += (mouseX * 2.8 - camera.position.x) * 0.04;
      camera.position.y += (3.8 + mouseY * 1.2 - camera.position.y) * 0.04;
      camera.lookAt(0, 1.2, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[88vh] md:h-[94vh] overflow-hidden bg-[#06040a]">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Atmospheric overlays */}
      <div className="absolute inset-0 pointer-events-none scanlines opacity-35" />
      <div className="absolute inset-0 pointer-events-none vignette" />
      <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#06040a] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#06040a] via-[#06040a]/70 to-transparent pointer-events-none" />

      {/* Engine status badge */}
      <div className="absolute bottom-6 left-6 pointer-events-none">
        <div className="px-3 py-1.5 rounded-sm bg-black/70 border border-white/10 backdrop-blur-md flex items-center space-x-2 text-xs font-mono text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-gta-green animate-ping" />
          <span>REALTIME WEBGL ENGINE</span>
          <span className="text-zinc-600">|</span>
          <span className="text-gta-pink font-bold">VICE HIGHWAY 60 FPS</span>
        </div>
      </div>
    </div>
  );
}
