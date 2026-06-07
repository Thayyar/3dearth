import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { CityData } from "../data/cities";
import { GestureState } from "../types";

interface ThreeGlobeProps {
  cities: CityData[];
  selectedCity: CityData | null;
  onCityHover: (city: CityData | null) => void;
  onCitySelect: (city: CityData | null) => void;
  gestureState: GestureState;
  hasWebcam: boolean;
  handX: number; // 0 to 1 scaling from tracker
  handY: number; // 0 to 1 scaling from tracker
  onRotateCoordsChange?: (lat: number, lng: number) => void;
  starredCities: string[];
}

export const ThreeGlobe: React.FC<ThreeGlobeProps> = ({
  cities,
  selectedCity,
  onCityHover,
  onCitySelect,
  gestureState,
  hasWebcam,
  handX,
  handY,
  onRotateCoordsChange,
  starredCities
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Three refs
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const earthRef = useRef<THREE.Group | null>(null);
  const cloudsRef = useRef<THREE.Mesh | null>(null);
  const markersRef = useRef<THREE.Group | null>(null);
  const starsRef = useRef<THREE.Points | null>(null);
  
  // Interaction states
  const isMouseDown = useRef(false);
  const prevMousePos = useRef({ x: 0, y: 0 });
  const lastActiveTime = useRef(Date.now());
  const prevHandPos = useRef({ x: 0.5, y: 0.5 });
  const mouse2D = useRef(new THREE.Vector2(-9999, -9999));
  const smoothHandX = useRef(0.5);
  const smoothHandY = useRef(0.5);
  const targetRotationX = useRef(0);
  const targetRotationY = useRef(0);

  // Refs for non-blocking dynamic states
  const gestureStateRef = useRef(gestureState);
  const hasWebcamRef = useRef(hasWebcam);
  const handXRef = useRef(handX);
  const handYRef = useRef(handY);
  const starredCitiesRef = useRef(starredCities);

  // Sync state values to refs on change
  useEffect(() => {
    gestureStateRef.current = gestureState;
  }, [gestureState]);

  useEffect(() => {
    hasWebcamRef.current = hasWebcam;
  }, [hasWebcam]);

  useEffect(() => {
    handXRef.current = handX;
    handYRef.current = handY;
  }, [handX, handY]);

  useEffect(() => {
    starredCitiesRef.current = starredCities;
    if (markersRef.current) {
      markersRef.current.children.forEach((markerGroup: any) => {
        const city = markerGroup.userData.city;
        if (city) {
          const isSelected = selectedCity && city.id === selectedCity.id;
          const isStarred = starredCities.includes(city.id);
          const innerMesh = markerGroup.children[0];
          if (innerMesh && innerMesh.material) {
            if (isSelected) {
              innerMesh.material.color.setHex(0x10b981); // Bright Emerald Green
              markerGroup.scale.set(1.8, 1.8, 1.8);
            } else if (isStarred) {
              innerMesh.material.color.setHex(0xfac815); // Golden Yellow
              markerGroup.scale.set(1.2, 1.2, 1.2);
            } else {
              innerMesh.material.color.setHex(0xffffff); // White
              markerGroup.scale.set(1.0, 1.0, 1.0);
            }
          }
        }
      });
    }
  }, [starredCities, selectedCity]);
  
  // Focus variables
  const [projectedLabel, setProjectedLabel] = useState<{
    x: number;
    y: number;
    city: CityData;
    visible: boolean;
  } | null>(null);

  // Constants
  const globeRadius = 4.2;

  // Conversion: lat/lng -> 3D position vector
  const getPositionFromLatLng = (lat: number, lng: number, radius: number) => {
    // Convert latitude and longitude to spherical coordinates matching Three.js standard SphereGeometry texture wrapping
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lng + 180) * (Math.PI / 180);

    const x = -radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.sin(theta);

    return new THREE.Vector3(x, y, z);
  };

  // Convert 3D position -> Lat/Lng (for dropped center coordinates)
  const getLatLngFromPosition = (vector: THREE.Vector3) => {
    const norm = vector.clone().normalize();
    const phi = Math.acos(norm.y);
    const lat = 90 - phi * (180 / Math.PI);
    
    // theta_raw is in range [-PI, PI]
    const theta_raw = Math.atan2(norm.z, -norm.x);
    let theta = theta_raw;
    if (theta < 0) {
      theta += 2 * Math.PI;
    }
    
    let lng = theta * (180 / Math.PI) - 180;
    while (lng > 180) lng -= 360;
    while (lng < -180) lng += 360;
    
    return { lat, lng };
  };

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    // SCENE
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // CAMERA
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 12.5;
    cameraRef.current = camera;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0x222222);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.8);
    sunLight.position.set(10, 5, 10);
    scene.add(sunLight);

    // Subtle blue fill light from the back side
    const fillLight = new THREE.DirectionalLight(0x0e5ed1, 0.8);
    fillLight.position.set(-10, -5, -10);
    scene.add(fillLight);

    // GLOBE GROUP (Contains Earth structures)
    const earthGroup = new THREE.Group();
    earthRef.current = earthGroup;
    scene.add(earthGroup);

    // 1. EARTH CORE SPHERE
    const textureLoader = new THREE.TextureLoader();
    
    // Load official NASA textures with dynamic fallbacks
    const earthTexture = textureLoader.load(
      "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg",
      undefined,
      undefined,
      () => {
        // Fallback procedural canvas texture if offline
        console.warn("Falling back to simulated Earth shading.");
      }
    );
    const normalMap = textureLoader.load("https://threejs.org/examples/textures/planets/earth_normal_2048.jpg");
    const specularMap = textureLoader.load("https://threejs.org/examples/textures/planets/earth_specular_2048.jpg");

    const earthGeo = new THREE.SphereGeometry(globeRadius, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      map: earthTexture,
      normalMap: normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      specularMap: specularMap,
      specular: new THREE.Color(0x333333),
      shininess: 12,
      transparent: true,
      opacity: 1.0 // Fully visible on startup
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthGroup.add(earthMesh);

    // 2. CLOUDS SPHERE
    const cloudTexture = textureLoader.load("https://threejs.org/examples/textures/planets/earth_clouds_2048.png");
    const cloudGeo = new THREE.SphereGeometry(globeRadius + 0.06, 64, 64);
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudTexture,
      transparent: true,
      opacity: 0.4, // Openly visible on startup
      blending: THREE.NormalBlending
    });
    const cloudsMesh = new THREE.Mesh(cloudGeo, cloudMat);
    cloudsRef.current = cloudsMesh;
    earthGroup.add(cloudsMesh);

    // 3. ATMOSPHERE HALO
    // Shader to create standard glowing halo effect
    const atmosphereGeo = new THREE.SphereGeometry(globeRadius * 1.15, 64, 64);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          // Creates a glowing rim at the exact edge boundary of the Earth body
          float intensity = pow(0.85 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.6);
          // Neon cyan-blue atmosphere color blend
          vec3 atmosColor = vec3(0.24, 0.58, 1.0);
          gl_FragColor = vec4(atmosColor, 1.0) * intensity * 0.95;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphereMesh);

    // 5. 900 SLOW-ROTATING BACKGROUND STARS
    const starsCount = 900;
    const starsGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starsCount * 3);
    const starColors = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const dist = 50 + Math.random() * 100;

      starPositions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = dist * Math.cos(phi);

      const val = 0.5 + Math.random() * 0.5;
      starColors[i * 3] = val;
      starColors[i * 3 + 1] = val;
      starColors[i * 3 + 2] = val + 0.1; // soft blue glow stars
    }
    starsGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starsGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starsMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    starsRef.current = stars;
    scene.add(stars);

    // 6. CITY MARKERS ON SURFACE
    const markersGroup = new THREE.Group();
    markersRef.current = markersGroup;
    earthGroup.add(markersGroup);

    cities.forEach((city) => {
      const pos = getPositionFromLatLng(city.lat, city.lng, globeRadius + 0.035);
      
      const markerGroup = new THREE.Group();
      markerGroup.position.copy(pos);
      markerGroup.userData = { city: city };

      // Inner glowing point
      const innerGeo = new THREE.SphereGeometry(0.062, 16, 16);
      const isSelected = selectedCity && city.id === selectedCity.id;
      const isStarred = starredCities.includes(city.id);
      
      let initialColor = 0xffffff;
      if (isSelected) {
        initialColor = 0x10b981;
        markerGroup.scale.set(1.8, 1.8, 1.8);
      } else if (isStarred) {
        initialColor = 0xfac815;
        markerGroup.scale.set(1.2, 1.2, 1.2);
      }
      
      const innerMat = new THREE.MeshBasicMaterial({
        color: initialColor,
        transparent: true,
        opacity: 0.95
      });
      const innerMesh = new THREE.Mesh(innerGeo, innerMat);
      markerGroup.add(innerMesh);

      // Deep dark surrounding outline for extreme legibility against landmass textures
      const outlineGeo = new THREE.RingGeometry(0.065, 0.09, 32);
      const outlineMat = new THREE.MeshBasicMaterial({
        color: 0x000000,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.8
      });
      const outlineMesh = new THREE.Mesh(outlineGeo, outlineMat);
      outlineMesh.lookAt(new THREE.Vector3(0, 0, 0)); // align face outward
      markerGroup.add(outlineMesh);

      markersGroup.add(markerGroup);
    });

    // HANDLE RESIZE WITH RESIZEOBSERVER AS PER SYSTEM GUIDELINES
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();

      rendererRef.current.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // RENDER LOOP
    let animationFrameId: number;
    
    const raycaster = new THREE.Raycaster();

    // Animation values
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      const delta = clock.getDelta();

      // 3. Slowly spin stars
      if (starsRef.current) {
        starsRef.current.rotation.y += 0.007 * delta;
        starsRef.current.rotation.x += 0.003 * delta;
      }

      // 4. Slow spin clouds relative to Earth
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += 0.038 * delta;
      }

      // 5. Automatic / Steering Earth rotations
      const idleTime = Date.now() - lastActiveTime.current;
      const manualStates = ["STEERING", "INSPECT"];
      const isManual = manualStates.includes(gestureStateRef.current) || isMouseDown.current;

      if (!isManual && idleTime > 3600) {
        // Auto-rotation resumption
        targetRotationY.current += 0.09 * delta;
      }

      // Smooth hand coordinate filtering to prevent jump/jitter
      smoothHandX.current += (handXRef.current - smoothHandX.current) * 0.12;
      smoothHandY.current += (handYRef.current - smoothHandY.current) * 0.12;

      // Apply dynamic webcam steering
      if (gestureStateRef.current === "STEERING" && hasWebcamRef.current) {
        // Compute delta based on smooth coords
        const dx = smoothHandX.current - prevHandPos.current.x;
        const dy = smoothHandY.current - prevHandPos.current.y;
        
        // Accumulate into target
        targetRotationY.current += dx * 3.8;
        targetRotationX.current += dy * 3.8;

        // Clamping vertical axis to avoid complete flipping
        targetRotationX.current = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, targetRotationX.current));
        
        prevHandPos.current = { x: smoothHandX.current, y: smoothHandY.current };
        lastActiveTime.current = Date.now();
      } else {
        // If not actively steering, smoothly align prevHandPos with current smooth handCoords
        // to avoid any sudden big jump when the user first registers their hand
        prevHandPos.current = { x: smoothHandX.current, y: smoothHandY.current };
      }

      // Smoothly catch up actual earthGroup rotation to targetRotation with damping
      if (earthRef.current) {
        earthRef.current.rotation.y += (targetRotationY.current - earthRef.current.rotation.y) * 0.12;
        earthRef.current.rotation.x += (targetRotationX.current - earthRef.current.rotation.x) * 0.12;
      }

      // Hide or show city markers on hand steering states
      if (markersRef.current) {
        // OPEN_PALM (manual steering): hide markers except selected/hovered to keep viewport clinical
        // ONE_FINGER (inspect mode), FIST, NO_HAND (idle): show markers clearly
        markersRef.current.visible = gestureStateRef.current !== "STEERING";
      }

      // 6. Track center focus city or mouse hover focus
      if (earthRef.current && cameraRef.current) {
        earthRef.current.updateMatrixWorld(true);

        let activeTargetCity: CityData | null = null;
        let maxZValue = -999;

        cities.forEach((city) => {
          const lPos = getPositionFromLatLng(city.lat, city.lng, globeRadius);
          const wPos = lPos.applyMatrix4(earthRef.current!.matrixWorld);

          // Standard camera sits at positive Z. Maximize front-center vector
          if (wPos.z > maxZValue) {
            maxZValue = wPos.z;
            
            // Angular deviation verification: must sit near the camera line of sight (X and Y near center)
            const deviationSq = wPos.x * wPos.x + wPos.y * wPos.y;
            // Radius is 4.2. Verify if it falls within focus viewport ring
            if (deviationSq < 1.9) {
              activeTargetCity = city;
            }
          }
        });

        // Trigger dynamic coordinate broadcast if requested
        if (onRotateCoordsChange) {
          const centerGeoVec = new THREE.Vector3(0, 0, globeRadius).applyMatrix4(
            new THREE.Matrix4().copy(earthRef.current!.matrixWorld).invert()
          );
          const currentGeo = getLatLngFromPosition(centerGeoVec);
          onRotateCoordsChange(currentGeo.lat, currentGeo.lng);
        }

        // Under hand gesture INSPECT mode, automatically select center focused city!
        if (gestureStateRef.current === "INSPECT") {
          if (activeTargetCity && activeTargetCity !== selectedCity) {
            onCitySelect(activeTargetCity);
          }
        }

        // 7. Render dynamic Focus Label projecting screen position
        const labelCity = selectedCity || activeTargetCity;
        if (labelCity && earthRef.current && containerRef.current) {
          const localPos = getPositionFromLatLng(labelCity.lat, labelCity.lng, globeRadius);
          const worldPos = localPos.clone().applyMatrix4(earthRef.current.matrixWorld);

          // Verify if city lies on the visible side facing the screen
          if (worldPos.z > 0.0) {
            const screenPos = worldPos.clone().project(cameraRef.current);
            const currentWidth = containerRef.current.clientWidth;
            const currentHeight = containerRef.current.clientHeight;
            const halfW = currentWidth / 2;
            const halfH = currentHeight / 2;

            const x = screenPos.x * halfW + halfW;
            const y = -screenPos.y * halfH + halfH;

            setProjectedLabel({
              x,
              y,
              city: labelCity,
              visible: true
            });
          } else {
            setProjectedLabel(prev => prev ? { ...prev, visible: false } : null);
          }
        } else {
          setProjectedLabel(null);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Mouse events inside canvas
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update 2D normalized mouse coordinate for raycasting
      mouse2D.current.x = (x / rect.width) * 2 - 1;
      mouse2D.current.y = -(y / rect.height) * 2 + 1;

      if (!isMouseDown.current) return;

      const deltaX = e.clientX - prevMousePos.current.x;
      const deltaY = e.clientY - prevMousePos.current.y;

      targetRotationY.current += deltaX * 0.006;
      targetRotationX.current += deltaY * 0.006;
      // Clamp vertical
      targetRotationX.current = Math.max(-Math.PI / 2.3, Math.min(Math.PI / 2.3, targetRotationX.current));

      prevMousePos.current = { x: e.clientX, y: e.clientY };
      lastActiveTime.current = Date.now();
    };

    const handleMouseDown = (e: MouseEvent) => {
      isMouseDown.current = true;
      prevMousePos.current = { x: e.clientX, y: e.clientY };
      lastActiveTime.current = Date.now();
    };

    const handleMouseUp = () => {
      isMouseDown.current = false;
    };

    const canvas = canvasRef.current;
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      resizeObserver.disconnect();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationFrameId);

      // WebGL disposal
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      cloudGeo.dispose();
      cloudMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
    };
  }, [cities, onRotateCoordsChange]);

  // Synchronize dynamic hover selection checks
  const handleStageMouseMove = (e: React.MouseEvent) => {
    if (!canvasRef.current || !sceneRef.current || !cameraRef.current || !earthRef.current) return;
    
    // Manual hovering identification
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(x, y), cameraRef.current);

    // Get list of active markers
    const markerMeshes: THREE.Object3D[] = [];
    markersRef.current?.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        markerMeshes.push(obj);
      }
    });

    const intersects = raycaster.intersectObjects(markerMeshes);
    if (intersects.length > 0) {
      let firstMarkerParent = intersects[0].object.parent;
      while (firstMarkerParent && !firstMarkerParent.userData.city) {
        firstMarkerParent = firstMarkerParent.parent;
      }
      if (firstMarkerParent?.userData?.city) {
        onCityHover(firstMarkerParent.userData.city as CityData);
        return;
      }
    }
    onCityHover(null);
  };

  const handleStageClick = () => {
    if (!canvasRef.current || !cameraRef.current || !markersRef.current) return;
    
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(mouse2D.current, cameraRef.current);

    const markerMeshes: THREE.Object3D[] = [];
    markersRef.current.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        markerMeshes.push(obj);
      }
    });

    const intersects = raycaster.intersectObjects(markerMeshes);
    if (intersects.length > 0) {
      let parent = intersects[0].object.parent;
      while (parent && !parent.userData.city) {
        parent = parent.parent;
      }
      if (parent?.userData?.city) {
        onCitySelect(parent.userData.city as CityData);
        lastActiveTime.current = Date.now();
      }
    }
  };

  return (
    <div 
      className="relative w-full h-[720px] md:h-[820px] bg-black overflow-hidden rounded-3xl border border-neutral-800"
      ref={containerRef}
      onMouseMove={handleStageMouseMove}
      onClick={handleStageClick}
    >
      <canvas id="globe-canvas" ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing block" />

      {/* Viewfinder Target Bracket Accents */}
      <div className="absolute top-6 left-6 w-8 h-8 border-t-2 border-l-2 border-neutral-700 pointer-events-none rounded-tl" />
      <div className="absolute top-6 right-6 w-8 h-8 border-t-2 border-r-2 border-neutral-700 pointer-events-none rounded-tr" />
      <div className="absolute bottom-6 left-6 w-8 h-8 border-b-2 border-l-2 border-neutral-700 pointer-events-none rounded-bl" />
      <div className="absolute bottom-6 right-6 w-8 h-8 border-b-2 border-r-2 border-neutral-700 pointer-events-none rounded-br" />

      {/* Floating Focus label projections */}
      {projectedLabel && projectedLabel.visible && (
        <div 
          className="absolute z-10 pointer-events-none select-none transition-all duration-75 flex flex-col items-center"
          style={{
            left: `${projectedLabel.x}px`,
            top: `${projectedLabel.y}px`,
            transform: "translate(-50%, -100%)"
          }}
        >
          {/* Floating glass sticker tag */}
          <div className="bg-neutral-900/90 backdrop-blur-md text-white border border-white/20 rounded-xl px-3 py-1.5 flex items-center gap-2 max-w-[200px] shadow-xl text-xs scale-95 origin-bottom animate-fade-in">
            <span className="text-sm shrink-0">{projectedLabel.city.flag}</span>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="font-sans font-medium truncate text-white">{projectedLabel.city.name}</div>
              <div className="font-mono text-[10px] text-neutral-400 truncate">
                {projectedLabel.city.lat.toFixed(2)}°, {projectedLabel.city.lng.toFixed(2)}°
              </div>
            </div>
          </div>

          {/* Connector line */}
          <div className="w-[1px] h-12 bg-white/70 mt-1" />
        </div>
      )}
    </div>
  );
};
