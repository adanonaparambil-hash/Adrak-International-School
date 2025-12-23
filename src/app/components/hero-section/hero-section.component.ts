import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss']
})
export class HeroSectionComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('threeCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private renderer!: THREE.WebGLRenderer;
  private globe!: THREE.Mesh;
  private books: THREE.Mesh[] = [];
  private students: THREE.Group[] = [];
  private animationId!: number;
  private mouse = new THREE.Vector2();
  private mouseTarget = new THREE.Vector2();
  private particles: THREE.Points[] = [];
  private scrollY = 0;

  ngOnInit() {
    this.initThreeJS();
    this.createGlobe();
    this.createFloatingBooks();
    this.createStudentFigures();
    this.createParticles();
    this.setupLighting();
    this.animate();
    this.setupMouseInteraction();
    this.setupScrollAnimations();
  }

  ngAfterViewInit() {
    this.initAdvancedAnimations();
  }

  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }

  private initAdvancedAnimations() {
    // 1. Hero 3D Transformation on Scroll
    ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        this.scrollY = progress;
        
        // Scale down and fade the 3D scene
        if (this.globe) {
          this.globe.scale.setScalar(1 - progress * 0.3);
          this.globe.rotation.y += progress * 0.02;
        }
        
        // Move books away
        this.books.forEach((book, index) => {
          book.position.z = (index % 2 === 0 ? -1 : 1) * progress * 5;
        });
      }
    });

    //2. Parallax Depth Effect
    // DISABLED: This was causing hero content to overlap with the header
    /*
    gsap.to('.hero-left', {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
    */

    gsap.to('.hero-right', {
      yPercent: -30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    // 3. Advanced Text Animations with Stagger
    const tl = gsap.timeline();
    
    tl.from('.hero-badge', { 
      duration: 1.2, 
      scale: 0, 
      rotation: 360, 
      ease: 'elastic.out(1, 0.5)',
      delay: 0.3 
    })
    .from('.hero-title .word', { 
      duration: 1.5, 
      y: 100, 
      opacity: 0, 
      rotationX: 90,
      transformOrigin: 'bottom center',
      ease: 'power3.out',
      stagger: 0.2 
    }, '-=0.8')
    .from('.hero-subtitle', { 
      duration: 1.2, 
      y: 50, 
      opacity: 0, 
      ease: 'power3.out' 
    }, '-=1')
    .from('.hero-stats .stat-item', { 
      duration: 1, 
      scale: 0, 
      opacity: 0, 
      rotation: 180,
      ease: 'back.out(1.7)',
      stagger: 0.15 
    }, '-=0.8')
    .from('.hero-cta .btn', { 
      duration: 1, 
      y: 30, 
      opacity: 0, 
      scale: 0.8,
      ease: 'elastic.out(1, 0.5)',
      stagger: 0.2 
    }, '-=0.6');

    // 4. 3D Card Tilt Effects
    this.setup3DCardTilts();

    // 5. Floating Animations
    gsap.to('.floating-student', {
      y: -20,
      duration: 3,
      ease: 'power2.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.5
    });

    // 6. Statistics Counter Animation
    this.animateCounters();

    // 7. Scroll-triggered Icon Morphing
    this.setupIconMorphing();
  }

  private setup3DCardTilts() {
    const cards = document.querySelectorAll('.floating-student, .achievement-badges .badge-item');
    
    cards.forEach(card => {
      const element = card as HTMLElement;
      
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / centerY * -10;
        const rotateY = (x - centerX) / centerX * 10;
        
        gsap.to(element, {
          duration: 0.3,
          rotationX: rotateX,
          rotationY: rotateY,
          transformPerspective: 1000,
          ease: 'power2.out'
        });
      });
      
      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          duration: 0.5,
          rotationX: 0,
          rotationY: 0,
          ease: 'power2.out'
        });
      });
    });
  }

  private animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
      const target = parseInt(counter.textContent?.replace('+', '') || '0');
      const obj = { value: 0 };
      
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 80%',
        onEnter: () => {
          gsap.to(obj, {
            duration: 2,
            value: target,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = Math.round(obj.value) + (target > 50 ? '+' : '');
            }
          });
        }
      });
    });
  }

  private setupIconMorphing() {
    const icons = document.querySelectorAll('.hero-decorations .decoration-item');
    
    icons.forEach((icon, index) => {
      ScrollTrigger.create({
        trigger: icon,
        start: 'top 90%',
        end: 'bottom 10%',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const element = icon as HTMLElement;
          
          gsap.set(element, {
            scale: 1 + progress * 0.5,
            rotation: progress * 360,
            z: progress * 50
          });
        }
      });
    });
  }

  private setupScrollAnimations() {
    // Scroll-controlled camera movement
    ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        
        if (this.camera) {
          this.camera.position.z = 8 + progress * 5;
          this.camera.position.y = progress * 3;
        }
      }
    });

    // Light and shadow shift
    ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top center',
      end: 'bottom center',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Update lighting based on scroll
        if (this.scene) {
          const lights = this.scene.children.filter(child => child instanceof THREE.Light);
          lights.forEach((light, index) => {
            if (light instanceof THREE.PointLight) {
              light.intensity = 0.5 + Math.sin(progress * Math.PI + index) * 0.3;
            }
          });
        }
      }
    });
  }

  private initThreeJS() {
    const canvas = this.canvasRef.nativeElement;
    
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x667eea, 10, 50);
    
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.set(0, 0, 8);
    
    this.renderer = new THREE.WebGLRenderer({ 
      canvas: canvas,
      alpha: true,
      antialias: true 
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  private createGlobe() {
    const geometry = new THREE.SphereGeometry(1.5, 64, 64);
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        mouseX: { value: 0 },
        mouseY: { value: 0 },
        color1: { value: new THREE.Color(0x2d7a2d) },
        color2: { value: new THREE.Color(0x4caf50) },
        color3: { value: new THREE.Color(0xdaa520) }
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;
        uniform float time;
        uniform float mouseX;
        uniform float mouseY;
        
        void main() {
          vUv = uv;
          vPosition = position;
          vNormal = normal;
          
          vec3 pos = position;
          float wave = sin(pos.x * 3.0 + time + mouseX * 2.0) * cos(pos.y * 3.0 + time + mouseY * 2.0) * 0.05;
          pos += normal * wave;
          
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform float mouseX;
        uniform float mouseY;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 color3;
        varying vec2 vUv;
        varying vec3 vPosition;
        varying vec3 vNormal;
        
        void main() {
          float noise1 = sin(vPosition.x * 4.0 + time + mouseX) * 0.5 + 0.5;
          float noise2 = cos(vPosition.y * 4.0 + time + mouseY) * 0.5 + 0.5;
          
          vec3 color = mix(color1, color2, vUv.y + noise1 * 0.3);
          color = mix(color, color3, noise2 * 0.2);
          
          float fresnel = pow(1.0 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 1.5);
          color += fresnel * 0.4;
          
          gl_FragColor = vec4(color, 0.9);
        }
      `,
      transparent: true
    });
    
    this.globe = new THREE.Mesh(geometry, material);
    this.globe.position.set(0, 0, 0);
    this.globe.castShadow = true;
    this.scene.add(this.globe);
  }

  private createFloatingBooks() {
    const bookGeometry = new THREE.BoxGeometry(0.3, 0.4, 0.05);
    const colors = [0x667eea, 0x764ba2, 0x48c6ef, 0x6f86d6, 0xff6b6b, 0x4ecdc4];
    
    for (let i = 0; i < 12; i++) {
      const material = new THREE.MeshLambertMaterial({ 
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0.8
      });
      
      const book = new THREE.Mesh(bookGeometry, material);
      
      const angle = (i / 12) * Math.PI * 2;
      const radius = 4 + Math.random() * 2;
      book.position.x = Math.cos(angle) * radius;
      book.position.y = Math.sin(angle) * radius + (Math.random() - 0.5) * 3;
      book.position.z = (Math.random() - 0.5) * 4;
      
      book.rotation.x = Math.random() * Math.PI;
      book.rotation.y = Math.random() * Math.PI;
      book.rotation.z = Math.random() * Math.PI;
      
      book.castShadow = true;
      this.books.push(book);
      this.scene.add(book);
    }
  }

  private createStudentFigures() {
    for (let i = 0; i < 6; i++) {
      const group = new THREE.Group();
      
      // Head
      const headGeometry = new THREE.SphereGeometry(0.15, 16, 16);
      const headMaterial = new THREE.MeshLambertMaterial({ color: 0xffdbac });
      const head = new THREE.Mesh(headGeometry, headMaterial);
      head.position.y = 0.4;
      group.add(head);
      
      // Body
      const bodyGeometry = new THREE.CylinderGeometry(0.1, 0.15, 0.4, 8);
      const bodyColors = [0x667eea, 0x764ba2, 0x48c6ef, 0xff6b6b, 0x4ecdc4, 0xfeca57];
      const bodyMaterial = new THREE.MeshLambertMaterial({ color: bodyColors[i] });
      const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
      group.add(body);
      
      // Position around the scene
      const angle = (i / 6) * Math.PI * 2;
      const radius = 6;
      group.position.x = Math.cos(angle) * radius;
      group.position.y = -2 + Math.random() * 2;
      group.position.z = Math.sin(angle) * radius;
      
      group.scale.set(0.8, 0.8, 0.8);
      group.castShadow = true;
      
      this.students.push(group);
      this.scene.add(group);
    }
  }

  private createParticles() {
    for (let i = 0; i < 3; i++) {
      const particleCount = 100;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      
      for (let j = 0; j < particleCount * 3; j += 3) {
        positions[j] = (Math.random() - 0.5) * 20;
        positions[j + 1] = (Math.random() - 0.5) * 20;
        positions[j + 2] = (Math.random() - 0.5) * 20;
      }
      
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      
      const material = new THREE.PointsMaterial({
        color: [0x667eea, 0x764ba2, 0x48c6ef][i],
        size: 0.05,
        transparent: true,
        opacity: 0.6
      });
      
      const particles = new THREE.Points(geometry, material);
      this.particles.push(particles);
      this.scene.add(particles);
    }
  }

  private setupLighting() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    this.scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);
    
    const pointLight1 = new THREE.PointLight(0x667eea, 0.5, 10);
    pointLight1.position.set(-5, 5, 5);
    this.scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x764ba2, 0.5, 10);
    pointLight2.position.set(5, -5, 5);
    this.scene.add(pointLight2);
  }

  private setupMouseInteraction() {
    window.addEventListener('mousemove', (event) => {
      this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
      this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener('resize', () => this.onWindowResize());
  }

  private animate() {
    this.animationId = requestAnimationFrame(() => this.animate());
    
    const time = Date.now() * 0.001;
    
    this.mouseTarget.lerp(this.mouse, 0.05);
    
    // Animate globe with enhanced mouse interaction
    if (this.globe) {
      // Make globe follow mouse across the entire screen
      this.globe.position.x = this.mouseTarget.x * 3;
      this.globe.position.y = this.mouseTarget.y * 2;
      
      this.globe.rotation.y += 0.005 + Math.abs(this.mouseTarget.x) * 0.01;
      this.globe.rotation.x = this.mouseTarget.y * 0.3;
      
      // Update shader uniforms with mouse position
      const material = this.globe.material as THREE.ShaderMaterial;
      material.uniforms['time'].value = time;
      material.uniforms['mouseX'].value = this.mouseTarget.x;
      material.uniforms['mouseY'].value = this.mouseTarget.y;
    }
    
    // Animate books with school-related shapes
    this.books.forEach((book, index) => {
      const angle = (index / this.books.length) * Math.PI * 2 + time * 0.2;
      const radius = 3 + Math.sin(time + index) * 0.5;
      
      book.position.x = Math.cos(angle) * radius + this.mouseTarget.x * 1.5;
      book.position.y = Math.sin(angle) * radius + Math.sin(time * 1.5 + index) * 0.3;
      book.position.z = Math.sin(angle * 1.5 + time) * 1.5 - this.scrollY * 2;
      
      book.rotation.x += 0.008 + this.scrollY * 0.015;
      book.rotation.y += 0.012 + this.scrollY * 0.02;
      book.rotation.z += 0.003;
    });
    
    // Animate student figures
    this.students.forEach((student, index) => {
      student.rotation.y += 0.003;
      student.position.y = -1.5 + Math.sin(time * 1.5 + index) * 0.2;
      
      // Slight mouse interaction
      student.position.x += this.mouseTarget.x * 0.5;
    });
    
    // Animate particles with mouse influence
    this.particles.forEach((particle, index) => {
      particle.rotation.y += 0.0008 * (index + 1) + this.scrollY * 0.003;
      particle.rotation.x += 0.0004 * (index + 1);
      
      // Mouse influence on particles
      particle.position.x += this.mouseTarget.x * 0.2;
      particle.position.y += this.mouseTarget.y * 0.2;
    });
    
    // Enhanced camera movement - more responsive to mouse
    this.camera.position.x += (this.mouseTarget.x * 1.5 - this.camera.position.x) * 0.05;
    this.camera.position.y += (this.mouseTarget.y * 1.5 - this.camera.position.y) * 0.05;
    this.camera.lookAt(this.scene.position);
    
    this.renderer.render(this.scene, this.camera);
  }

  onExploreClick() {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onApplyClick() {
    const admissionsSection = document.getElementById('admissions');
    if (admissionsSection) {
      admissionsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  private onWindowResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}