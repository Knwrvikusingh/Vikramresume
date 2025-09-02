// Three.js 3D Scene Setup
class ThreeScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.composer = null;
        this.particles = null;
        this.geometryParticles = null;
        this.materialParticles = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.windowHalfX = window.innerWidth / 2;
        this.windowHalfY = window.innerHeight / 2;
        
        // Advanced 3D elements
        this.holographicElements = [];
        this.geometricTunnel = null;
        this.dataVisualization = null;
        this.neuralNetwork = null;
        this.particleWaves = [];
        this.morphingShapes = [];
        this.lightBeams = [];
        this.hologramText = null;
        
        this.init();
        this.animate();
        this.setupEventListeners();
    }

    init() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0a0a, 1000, 3000);
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75, 
            window.innerWidth / window.innerHeight, 
            1, 
            5000
        );
        this.camera.position.z = 1000;

        // Create renderer with enhanced settings
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById('three-canvas'),
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;

        // Create advanced 3D elements
        this.createParticles();
        this.createFloatingShapes();
        this.createHolographicElements();
        this.createGeometricTunnel();
        this.createDataVisualization();
        this.createNeuralNetwork();
        this.createParticleWaves();
        this.createMorphingShapes();
        this.createLightBeams();
        this.createHologramText();
        this.addLighting();
    }

    createParticles() {
        const particleCount = 1000;
        this.geometryParticles = new THREE.BufferGeometry();
        
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        const color = new THREE.Color();
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            
            // Positions
            positions[i3] = (Math.random() - 0.5) * 2000;
            positions[i3 + 1] = (Math.random() - 0.5) * 2000;
            positions[i3 + 2] = (Math.random() - 0.5) * 2000;
            
            // Colors
            color.setHSL(0.7 + Math.random() * 0.2, 0.8, 0.5 + Math.random() * 0.5);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }
        
        this.geometryParticles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        this.geometryParticles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        this.materialParticles = new THREE.PointsMaterial({
            size: 3,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        this.particles = new THREE.Points(this.geometryParticles, this.materialParticles);
        this.scene.add(this.particles);
    }

    createFloatingShapes() {
        const shapes = [];
        
        // Create various geometric shapes
        const geometries = [
            new THREE.BoxGeometry(20, 20, 20),
            new THREE.SphereGeometry(15, 16, 16),
            new THREE.ConeGeometry(15, 30, 8),
            new THREE.OctahedronGeometry(15),
            new THREE.TetrahedronGeometry(20)
        ];
        
        const materials = [
            new THREE.MeshPhongMaterial({ 
                color: 0x6c5ce7, 
                transparent: true, 
                opacity: 0.3,
                wireframe: true 
            }),
            new THREE.MeshPhongMaterial({ 
                color: 0xa29bfe, 
                transparent: true, 
                opacity: 0.3,
                wireframe: true 
            }),
            new THREE.MeshPhongMaterial({ 
                color: 0xfd79a8, 
                transparent: true, 
                opacity: 0.3,
                wireframe: true 
            })
        ];
        
        for (let i = 0; i < 20; i++) {
            const geometry = geometries[Math.floor(Math.random() * geometries.length)];
            const material = materials[Math.floor(Math.random() * materials.length)];
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.x = (Math.random() - 0.5) * 2000;
            mesh.position.y = (Math.random() - 0.5) * 2000;
            mesh.position.z = (Math.random() - 0.5) * 1000;
            
            mesh.rotation.x = Math.random() * 2 * Math.PI;
            mesh.rotation.y = Math.random() * 2 * Math.PI;
            mesh.rotation.z = Math.random() * 2 * Math.PI;
            
            // Add custom properties for animation
            mesh.userData.rotationSpeed = {
                x: (Math.random() - 0.5) * 0.02,
                y: (Math.random() - 0.5) * 0.02,
                z: (Math.random() - 0.5) * 0.02
            };
            
            shapes.push(mesh);
            this.scene.add(mesh);
        }
        
        this.shapes = shapes;
    }

    addLighting() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Directional light
        const directionalLight = new THREE.DirectionalLight(0x6c5ce7, 1);
        directionalLight.position.set(1, 1, 1);
        this.scene.add(directionalLight);
        
        // Point lights
        const pointLight1 = new THREE.PointLight(0xa29bfe, 0.5, 1000);
        pointLight1.position.set(500, 500, 500);
        this.scene.add(pointLight1);
        
        const pointLight2 = new THREE.PointLight(0xfd79a8, 0.5, 1000);
        pointLight2.position.set(-500, -500, 500);
        this.scene.add(pointLight2);
    }

    setupEventListeners() {
        // Mouse movement
        document.addEventListener('mousemove', (event) => {
            this.mouseX = (event.clientX - this.windowHalfX) * 2;
            this.mouseY = (event.clientY - this.windowHalfY) * 2;
        });

        // Scroll effect
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            this.camera.position.y = scrollY * 0.3;
            this.camera.rotation.x = scrollY * 0.0002;
        });

        // Resize handler
        window.addEventListener('resize', () => {
            this.windowHalfX = window.innerWidth / 2;
            this.windowHalfY = window.innerHeight / 2;
            
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        
        const time = Date.now() * 0.001;
        
        // Animate particles
        if (this.particles) {
            this.particles.rotation.x += 0.0005;
            this.particles.rotation.y += 0.001;
        }
        
        // Animate floating shapes
        if (this.shapes) {
            this.shapes.forEach(shape => {
                shape.rotation.x += shape.userData.rotationSpeed.x;
                shape.rotation.y += shape.userData.rotationSpeed.y;
                shape.rotation.z += shape.userData.rotationSpeed.z;
                
                // Floating animation
                shape.position.y += Math.sin(Date.now() * 0.001 + shape.position.x * 0.01) * 0.1;
            });
        }
        
        // Animate holographic elements
        this.holographicElements.forEach(element => {
            element.rotation.y = time * 0.3;
            element.children.forEach((child, index) => {
                if (child.rotation) {
                    child.rotation.z = time * 0.5 + index * 0.3;
                }
            });
        });
        
        // Animate geometric tunnel
        if (this.geometricTunnel) {
            this.geometricTunnel.children.forEach((ring, index) => {
                ring.rotation.z += 0.005 * (index + 1);
                ring.position.z += 0.5;
                if (ring.position.z > 200) {
                    ring.position.z = -2000;
                }
            });
        }
        
        // Animate neural network
        if (this.neuralNetwork) {
            this.neuralNetwork.rotation.y = time * 0.1;
            this.neuralNetwork.children.forEach(node => {
                if (node.geometry && node.geometry.type === 'SphereGeometry') {
                    node.material.emissiveIntensity = 0.3 + Math.sin(time * 2 + node.position.x * 0.01) * 0.2;
                }
            });
        }
        
        // Animate morphing shapes
        this.morphingShapes.forEach(shape => {
            const originalScale = shape.userData.originalScale || 1;
            shape.scale.setScalar(originalScale + Math.sin(time * shape.userData.morphSpeed) * shape.userData.morphAmount);
            shape.rotation.x += shape.userData.morphSpeed;
            shape.rotation.y += shape.userData.morphSpeed * 0.7;
        });
        
        // Animate light beams
        this.lightBeams.forEach((beam, index) => {
            beam.rotation.x += 0.008;
            beam.rotation.z += 0.004;
            beam.material.opacity = 0.2 + Math.sin(time * 3 + index) * 0.1;
        });
        
        // Animate hologram text
        if (this.hologramText) {
            this.hologramText.rotation.y = time * 0.2;
            this.hologramText.children.forEach((letter, index) => {
                letter.position.y = Math.sin(time * 2 + index * 0.5) * 10;
                letter.rotation.z = Math.sin(time + index) * 0.1;
            });
        }
        
        // Camera mouse following
        this.camera.position.x += (this.mouseX * 0.05 - this.camera.position.x) * 0.02;
        this.camera.position.y += (-this.mouseY * 0.05 - this.camera.position.y) * 0.02;
        this.camera.lookAt(this.scene.position);
        
        this.renderer.render(this.scene, this.camera);
    }

    // Method to change scene based on section
    changeSceneForSection(sectionId) {
        const colorMaps = {
            'hero': { particles: 0x6c5ce7, shapes: 0xa29bfe },
            'about': { particles: 0xa29bfe, shapes: 0x6c5ce7 },
            'experience': { particles: 0xfd79a8, shapes: 0x6c5ce7 },
            'skills': { particles: 0x00cec9, shapes: 0xa29bfe },
            'projects': { particles: 0xe17055, shapes: 0xfd79a8 },
            'contact': { particles: 0x6c5ce7, shapes: 0xa29bfe }
        };

        const colors = colorMaps[sectionId] || colorMaps['hero'];
        
        // Animate particle colors and effects based on section
        this.updateEffectsForSection(sectionId);
    }

    // Advanced 3D Graphics Methods
    createHolographicElements() {
        const hologramGroup = new THREE.Group();
        
        // Create holographic rings
        for (let i = 0; i < 5; i++) {
            const ringGeometry = new THREE.RingGeometry(50 + i * 30, 60 + i * 30, 32);
            const ringMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ffff,
                transparent: true,
                opacity: 0.3 - i * 0.05,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);
            ring.rotation.x = Math.PI / 2;
            ring.position.x = -800;
            ring.position.y = 200;
            ring.position.z = -500;
            hologramGroup.add(ring);
        }
        
        // Create holographic spiral
        const spiralPoints = [];
        for (let i = 0; i < 200; i++) {
            const t = i / 200 * Math.PI * 8;
            const radius = 100 + Math.sin(t * 2) * 20;
            spiralPoints.push(new THREE.Vector3(
                Math.cos(t) * radius,
                i * 2 - 200,
                Math.sin(t) * radius
            ));
        }
        
        const spiralGeometry = new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(spiralPoints),
            100, 2, 8, false
        );
        const spiralMaterial = new THREE.MeshBasicMaterial({
            color: 0xff00ff,
            transparent: true,
            opacity: 0.6,
            emissive: 0xff00ff,
            emissiveIntensity: 0.2
        });
        const spiral = new THREE.Mesh(spiralGeometry, spiralMaterial);
        spiral.position.set(800, 0, -300);
        hologramGroup.add(spiral);
        
        this.holographicElements.push(hologramGroup);
        this.scene.add(hologramGroup);
    }

    createGeometricTunnel() {
        const tunnelGroup = new THREE.Group();
        
        // Create tunnel segments
        for (let i = 0; i < 20; i++) {
            const geometry = new THREE.RingGeometry(80, 120, 6);
            const material = new THREE.MeshBasicMaterial({
                color: new THREE.Color().setHSL(0.7, 1, 0.5),
                transparent: true,
                opacity: 0.4,
                wireframe: true
            });
            const ring = new THREE.Mesh(geometry, material);
            ring.position.z = -i * 100 - 1000;
            ring.rotation.z = i * 0.2;
            tunnelGroup.add(ring);
        }
        
        this.geometricTunnel = tunnelGroup;
        this.scene.add(tunnelGroup);
    }

    createDataVisualization() {
        const dataGroup = new THREE.Group();
        
        // Create 3D bar chart
        for (let i = 0; i < 10; i++) {
            for (let j = 0; j < 10; j++) {
                const height = Math.random() * 100 + 20;
                const geometry = new THREE.BoxGeometry(8, height, 8);
                const material = new THREE.MeshPhongMaterial({
                    color: new THREE.Color().setHSL(height / 120, 0.8, 0.6),
                    transparent: true,
                    opacity: 0.8
                });
                const bar = new THREE.Mesh(geometry, material);
                bar.position.set(
                    (i - 5) * 15 + 500,
                    height / 2 - 300,
                    (j - 5) * 15 - 800
                );
                dataGroup.add(bar);
            }
        }
        
        // Create connecting lines
        const lineGeometry = new THREE.BufferGeometry();
        const linePositions = [];
        for (let i = 0; i < 50; i++) {
            linePositions.push(
                Math.random() * 200 - 100 + 500,
                Math.random() * 200 - 400,
                Math.random() * 200 - 100 - 800
            );
        }
        lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x00ff88,
            transparent: true,
            opacity: 0.6
        });
        const lines = new THREE.Line(lineGeometry, lineMaterial);
        dataGroup.add(lines);
        
        this.dataVisualization = dataGroup;
        this.scene.add(dataGroup);
    }

    createNeuralNetwork() {
        const networkGroup = new THREE.Group();
        
        // Create nodes
        const nodes = [];
        for (let i = 0; i < 20; i++) {
            const nodeGeometry = new THREE.SphereGeometry(5, 16, 16);
            const nodeMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ffaa,
                transparent: true,
                opacity: 0.8,
                emissive: 0x00ffaa,
                emissiveIntensity: 0.3
            });
            const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
            node.position.set(
                (Math.random() - 0.5) * 300 - 600,
                (Math.random() - 0.5) * 300,
                (Math.random() - 0.5) * 300 - 600
            );
            nodes.push(node);
            networkGroup.add(node);
        }
        
        // Create connections
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                if (Math.random() < 0.3) {
                    const connectionGeometry = new THREE.BufferGeometry();
                    const positions = [
                        nodes[i].position.x, nodes[i].position.y, nodes[i].position.z,
                        nodes[j].position.x, nodes[j].position.y, nodes[j].position.z
                    ];
                    connectionGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
                    
                    const connectionMaterial = new THREE.LineBasicMaterial({
                        color: 0x0088ff,
                        transparent: true,
                        opacity: 0.4
                    });
                    const connection = new THREE.Line(connectionGeometry, connectionMaterial);
                    networkGroup.add(connection);
                }
            }
        }
        
        this.neuralNetwork = networkGroup;
        this.scene.add(networkGroup);
    }

    createParticleWaves() {
        for (let w = 0; w < 3; w++) {
            const waveGroup = new THREE.Group();
            const particleCount = 2000;
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            const colors = new Float32Array(particleCount * 3);
            
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                const x = (i % 100) * 10 - 500;
                const z = Math.floor(i / 100) * 10 - 100;
                const y = Math.sin(x * 0.01 + w) * 50 + Math.cos(z * 0.01 + w) * 30;
                
                positions[i3] = x;
                positions[i3 + 1] = y;
                positions[i3 + 2] = z - w * 200 - 1200;
                
                const color = new THREE.Color().setHSL(0.6 + w * 0.1, 0.8, 0.6);
                colors[i3] = color.r;
                colors[i3 + 1] = color.g;
                colors[i3 + 2] = color.b;
            }
            
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            
            const material = new THREE.PointsMaterial({
                size: 4,
                vertexColors: true,
                transparent: true,
                opacity: 0.7,
                blending: THREE.AdditiveBlending
            });
            
            const wave = new THREE.Points(geometry, material);
            waveGroup.add(wave);
            this.particleWaves.push(waveGroup);
            this.scene.add(waveGroup);
        }
    }

    createMorphingShapes() {
        for (let i = 0; i < 5; i++) {
            const geometry = new THREE.IcosahedronGeometry(30, 1);
            const material = new THREE.MeshPhongMaterial({
                color: new THREE.Color().setHSL(Math.random(), 0.8, 0.6),
                transparent: true,
                opacity: 0.6,
                wireframe: Math.random() > 0.5
            });
            const shape = new THREE.Mesh(geometry, material);
            shape.position.set(
                (Math.random() - 0.5) * 1500,
                (Math.random() - 0.5) * 800,
                (Math.random() - 0.5) * 1000 - 500
            );
            
            // Add morphing properties
            shape.userData.morphSpeed = Math.random() * 0.02 + 0.01;
            shape.userData.morphAmount = Math.random() * 0.5 + 0.2;
            
            this.morphingShapes.push(shape);
            this.scene.add(shape);
        }
    }

    createLightBeams() {
        for (let i = 0; i < 8; i++) {
            const beamGeometry = new THREE.CylinderGeometry(1, 5, 200, 8, 1, true);
            const beamMaterial = new THREE.MeshBasicMaterial({
                color: new THREE.Color().setHSL(Math.random(), 1, 0.5),
                transparent: true,
                opacity: 0.3,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending
            });
            const beam = new THREE.Mesh(beamGeometry, beamMaterial);
            beam.position.set(
                (Math.random() - 0.5) * 2000,
                (Math.random() - 0.5) * 1000,
                (Math.random() - 0.5) * 1500
            );
            beam.rotation.x = Math.random() * Math.PI;
            beam.rotation.z = Math.random() * Math.PI;
            
            this.lightBeams.push(beam);
            this.scene.add(beam);
        }
    }

    createHologramText() {
        // Create floating text effect using particles
        const textGroup = new THREE.Group();
        const letters = ['V', 'I', 'K', 'R', 'A', 'M'];
        
        letters.forEach((letter, index) => {
            const letterGroup = new THREE.Group();
            const particleCount = 100;
            const geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            const colors = new Float32Array(particleCount * 3);
            
            // Create letter shape with particles
            for (let i = 0; i < particleCount; i++) {
                const angle = (i / particleCount) * Math.PI * 2;
                const radius = 20 + Math.random() * 10;
                
                positions[i * 3] = Math.cos(angle) * radius + index * 60 - 150;
                positions[i * 3 + 1] = Math.sin(angle) * radius + Math.random() * 40 - 20;
                positions[i * 3 + 2] = Math.random() * 20 - 10;
                
                const color = new THREE.Color().setHSL(0.6 + index * 0.1, 0.8, 0.7);
                colors[i * 3] = color.r;
                colors[i * 3 + 1] = color.g;
                colors[i * 3 + 2] = color.b;
            }
            
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
            
            const material = new THREE.PointsMaterial({
                size: 3,
                vertexColors: true,
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending
            });
            
            const letterPoints = new THREE.Points(geometry, material);
            letterGroup.add(letterPoints);
            textGroup.add(letterGroup);
        });
        
        textGroup.position.set(0, 300, -800);
        this.hologramText = textGroup;
        this.scene.add(textGroup);
    }

    updateEffectsForSection(sectionId) {
        const time = Date.now() * 0.001;
        
        // Update holographic elements based on section
        if (this.holographicElements.length > 0) {
            this.holographicElements.forEach(element => {
                element.rotation.y = time * 0.5;
                element.children.forEach((child, index) => {
                    child.rotation.z = time + index * 0.2;
                });
            });
        }
        
        // Section-specific effects
        switch (sectionId) {
            case 'hero':
                this.activateHeroEffects();
                break;
            case 'about':
                this.activateAboutEffects();
                break;
            case 'experience':
                this.activateExperienceEffects();
                break;
            case 'skills':
                this.activateSkillsEffects();
                break;
            case 'projects':
                this.activateProjectsEffects();
                break;
            case 'contact':
                this.activateContactEffects();
                break;
        }
    }

    activateHeroEffects() {
        if (this.hologramText) {
            this.hologramText.visible = true;
            this.hologramText.rotation.y = Date.now() * 0.0005;
        }
    }

    activateAboutEffects() {
        if (this.neuralNetwork) {
            this.neuralNetwork.children.forEach(child => {
                if (child.geometry.type === 'SphereGeometry') {
                    child.material.emissiveIntensity = 0.5 + Math.sin(Date.now() * 0.003) * 0.3;
                }
            });
        }
    }

    activateExperienceEffects() {
        if (this.geometricTunnel) {
            this.geometricTunnel.children.forEach((ring, index) => {
                ring.rotation.z += 0.01 * (index + 1);
                ring.material.opacity = 0.3 + Math.sin(Date.now() * 0.002 + index) * 0.2;
            });
        }
    }

    activateSkillsEffects() {
        if (this.dataVisualization) {
            this.dataVisualization.children.forEach(child => {
                if (child.geometry.type === 'BoxGeometry') {
                    child.scale.y = 1 + Math.sin(Date.now() * 0.003 + child.position.x * 0.1) * 0.3;
                }
            });
        }
    }

    activateProjectsEffects() {
        this.particleWaves.forEach((wave, waveIndex) => {
            const positions = wave.children[0].geometry.attributes.position.array;
            for (let i = 0; i < positions.length; i += 3) {
                positions[i + 1] = Math.sin(positions[i] * 0.01 + Date.now() * 0.003 + waveIndex) * 50 + 
                                  Math.cos(positions[i + 2] * 0.01 + Date.now() * 0.003 + waveIndex) * 30;
            }
            wave.children[0].geometry.attributes.position.needsUpdate = true;
        });
    }

    activateContactEffects() {
        this.lightBeams.forEach((beam, index) => {
            beam.rotation.x += 0.01;
            beam.rotation.z += 0.005;
            beam.material.opacity = 0.2 + Math.sin(Date.now() * 0.002 + index) * 0.1;
        });
    }
}

// Initialize the 3D scene when the page loads
let threeScene;
document.addEventListener('DOMContentLoaded', () => {
    threeScene = new ThreeScene();
});
