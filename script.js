/* =============================================
   FillPro Systems — script.js
   Interacciones: Navbar, Scroll Reveal, Menú
   Responsive, Partículas, Efectos de tarjetas,
   Visor 3D interactivo con Three.js
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ========================================
  // 1. Inicializar íconos Lucide
  // ========================================
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ========================================
  // 2. Navbar: cambio de estilo al hacer scroll
  // ========================================
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Ejecutar al cargar

  // ========================================
  // 3. Menú hamburguesa (responsive)
  // ========================================
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Cerrar menú al hacer clic fuera
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  // ========================================
  // 4. Scroll suave para enlaces internos
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = navbar.offsetHeight;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

      window.scrollTo({
        top: targetPos,
        behavior: 'smooth'
      });
    });
  });

  // ========================================
  // 5. Scroll Reveal — aparición de secciones
  // ========================================
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // Agregar retrasos escalonados a grupos de tarjetas
  const cardGroups = [
    '.about-grid .about-card',
    '.sector-cards .sector-card',
    '.problem-grid .problem-card',
    '.components-grid .component-card',
    '.team-grid .team-card',
    '.timeline .timeline-item',
    '.just-item'
  ];

  cardGroups.forEach(selector => {
    const cards = document.querySelectorAll(selector);
    cards.forEach((card, i) => {
      card.classList.add('reveal');
      card.dataset.delay = i * 80;
      revealObserver.observe(card);
    });
  });

  // ========================================
  // 6. Partículas en el Hero
  // ========================================
  const particlesContainer = document.getElementById('hero-particles');

  if (particlesContainer) {
    const PARTICLE_COUNT = 30;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');

      const xPos     = Math.random() * 100;
      const duration = 5 + Math.random() * 8;
      const delay    = Math.random() * 8;
      const size     = 2 + Math.random() * 3;
      const opacity  = 0.3 + Math.random() * 0.5;

      particle.style.cssText = `
        left: ${xPos}%;
        --dur: ${duration}s;
        --delay: ${delay}s;
        width: ${size}px;
        height: ${size}px;
        opacity: ${opacity};
      `;

      particlesContainer.appendChild(particle);
    }
  }

  // ========================================
  // 7. Animación activa del flow diagram
  // ========================================
  const flowNodes = document.querySelectorAll('.flow-node');

  if (flowNodes.length > 0) {
    let currentActive = 0;

    const animateFlow = () => {
      flowNodes.forEach(n => n.classList.remove('active'));
      flowNodes[currentActive].classList.add('active');
      currentActive = (currentActive + 1) % flowNodes.length;
    };

    setInterval(animateFlow, 1200);
  }

  // ========================================
  // 8. Efecto tilt suave en tarjetas
  // ========================================
  const tiltCards = document.querySelectorAll('.component-card, .team-card, .sector-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect    = card.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;
      card.style.transform = `translateY(-6px) perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ========================================
  // 9. Contador animado en el Hero stats
  // ========================================
  const statNumbers = document.querySelectorAll('.stat-number');

  const animateCounter = (el, target, suffix = '') => {
    let current = 0;
    const step  = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + suffix;
      if (current >= target) {
        el.textContent = target + suffix;
        clearInterval(interval);
      }
    }, 35);
  };

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const targets  = [5, 6, 100];
        const suffixes = ['', '', '%'];
        statNumbers.forEach((el, i) => {
          animateCounter(el, targets[i], suffixes[i]);
        });
        statObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) statObserver.observe(heroStats);

  // ========================================
  // 10. Indicador de progreso de scroll
  // ========================================
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 3px;
    background: linear-gradient(90deg, #00c2e0, #00ddf7);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s ease;
    box-shadow: 0 0 10px rgba(0,194,224,0.5);
  `;
  document.body.prepend(progressBar);

  window.addEventListener('scroll', () => {
    const scrollTop     = window.scrollY;
    const docHeight     = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = scrollPercent + '%';
  }, { passive: true });

  // ========================================
  // 11. Resaltar link activo en navbar
  // ========================================
  const sections     = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksList.forEach(link => {
          link.style.color = '';
          link.style.background = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--cyan-400)';
          }
        });
      }
    });
  }, {
    threshold: 0.4,
    rootMargin: '-80px 0px -40% 0px'
  });

  sections.forEach(section => sectionObserver.observe(section));


  // ========================================
  // 12. VISOR 3D INTERACTIVO — Three.js
  //     Se inicia cuando la sección entra
  //     en el viewport (lazy init).
  // ========================================

  /**
   * initViewer3D()
   * Configura la escena Three.js, carga el OBJ
   * con su MTL (texturas), centra y escala el
   * modelo, activa OrbitControls y los botones
   * de interfaz.
   *
   * Ruta esperada del modelo:
   *   models/modelo-fillpro.obj
   *   models/modelo-fillpro.mtl
   *   models/conveyorbelt3dmodel_basecolor.JPEG
   */
  function initViewer3D() {
    const container = document.getElementById('viewer3d-container');
    const loadingEl = document.getElementById('viewer3d-loading');
    const errorEl   = document.getElementById('viewer3d-error');

    if (!container || typeof THREE === 'undefined') {
      console.warn('Visor 3D: Three.js no disponible o contenedor no encontrado.');
      return;
    }

    // --- Escena ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060f1e);

    // Niebla suave para profundidad
    scene.fog = new THREE.FogExp2(0x060f1e, 0.04);

    // --- Cámara ---
    const W = container.clientWidth;
    const H = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.01, 500);
    camera.position.set(3, 2, 5);

    // --- Renderer ---
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false
    });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // --- Iluminación ---
    // Luz ambiental base (suave)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    // Luz direccional principal (tono cian suave)
    const dirLight1 = new THREE.DirectionalLight(0x9ee8ff, 1.4);
    dirLight1.position.set(5, 8, 6);
    dirLight1.castShadow = true;
    dirLight1.shadow.mapSize.width  = 2048;
    dirLight1.shadow.mapSize.height = 2048;
    dirLight1.shadow.camera.near = 0.1;
    dirLight1.shadow.camera.far  = 50;
    dirLight1.shadow.bias = -0.001;
    scene.add(dirLight1);

    // Luz de relleno trasera (blanca suave)
    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight2.position.set(-4, -2, -4);
    scene.add(dirLight2);

    // Luz de acento cian desde abajo-frente
    const pointLight = new THREE.PointLight(0x00ddf7, 0.8, 20);
    pointLight.position.set(0, -2, 4);
    scene.add(pointLight);

    // Luz hemisférica cielo/suelo
    const hemiLight = new THREE.HemisphereLight(0x0d2240, 0x050e1f, 0.4);
    scene.add(hemiLight);

    // --- Plano de suelo (grilla técnica) ---
    const gridHelper = new THREE.GridHelper(10, 20, 0x00c2e0, 0x0d2240);
    gridHelper.position.y = -1.5;
    gridHelper.material.opacity = 0.25;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // --- OrbitControls ---
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping    = true;
    controls.dampingFactor    = 0.06;
    controls.autoRotate       = true;
    controls.autoRotateSpeed  = 1.2;
    controls.minDistance      = 0.5;
    controls.maxDistance      = 30;
    controls.maxPolarAngle    = Math.PI / 1.5;
    controls.target.set(0, 0, 0);
    controls.update();

    // Guardar estado inicial de cámara (se sobreescribirá tras cargar el modelo)
    let savedCamPos    = camera.position.clone();
    let savedTarget    = controls.target.clone();
    let modelLoaded    = false;

    // --- Carga del modelo OBJ + MTL ---
    const MODEL_PATH   = 'models/';
    const OBJ_FILE     = 'modelo-fillpro.obj';
    const MTL_FILE     = 'modelo-fillpro.mtl';

    /**
     * Centra y escala el objeto para que quede
     * dentro de un cubo de ~3 unidades.
     * Devuelve el factor de escala usado.
     */
    function centerAndScale(object) {
      const box    = new THREE.Box3().setFromObject(object);
      const center = box.getCenter(new THREE.Vector3());
      const size   = box.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale  = 3 / maxDim;

      // Centrar el objeto en su origen
      object.position.x -= center.x;
      object.position.y -= center.y;
      object.position.z -= center.z;
      object.scale.setScalar(scale);

      return scale;
    }

    /**
     * Se llama cuando el modelo termina de cargar.
     * Añade el objeto, posiciona la cámara y
     * oculta el overlay de carga.
     */
    function onModelReady(object) {
      // Permitir sombras en los meshes
      object.traverse(child => {
        if (child.isMesh) {
          child.castShadow    = true;
          child.receiveShadow = true;
        }
      });

      const scaleFactor = centerAndScale(object);

      // Bajar ligeramente para que se vea sobre la grilla
      object.position.y += 0;

      scene.add(object);
      modelLoaded = true;

      // Posicionar cámara acorde al tamaño del modelo
      const dist = 3 * 1.8;
      camera.position.set(dist * 0.6, dist * 0.35, dist);
      controls.target.set(0, 0, 0);
      controls.update();

      // Guardar para el botón "Reiniciar"
      savedCamPos = camera.position.clone();
      savedTarget = controls.target.clone();

      // Ocultar overlay de carga
      loadingEl.style.display = 'none';
    }

    // --- Intento 1: cargar MTL + OBJ ---
    const mtlLoader = new THREE.MTLLoader();
    mtlLoader.setPath(MODEL_PATH);

    mtlLoader.load(
      MTL_FILE,
      (materials) => {
        // MTL cargado — configurar y cargar OBJ con materiales
        materials.preload();

        const objLoader = new THREE.OBJLoader();
        objLoader.setMaterials(materials);
        objLoader.setPath(MODEL_PATH);

        objLoader.load(
          OBJ_FILE,
          (object) => {
            onModelReady(object);
          },
          undefined,
          (err) => {
            console.warn('OBJ load failed after MTL:', err);
            showError();
          }
        );
      },
      undefined,
      () => {
        // MTL falló → intentar cargar solo el OBJ con material por defecto
        console.info('MTL no encontrado. Cargando OBJ sin materiales.');
        loadOBJFallback();
      }
    );

    /**
     * Carga el OBJ sin MTL y aplica un material
     * estilizado coherente con la paleta del sitio.
     */
    function loadOBJFallback() {
      const objLoader = new THREE.OBJLoader();
      objLoader.setPath(MODEL_PATH);

      objLoader.load(
        OBJ_FILE,
        (object) => {
          // Material metálico con tonos cian/azul
          const defaultMat = new THREE.MeshPhongMaterial({
            color:     0x2a6080,
            specular:  0x00ddf7,
            shininess: 90,
            flatShading: false
          });

          object.traverse(child => {
            if (child.isMesh) {
              child.material = defaultMat;
            }
          });

          onModelReady(object);
        },
        undefined,
        (err) => {
          console.error('OBJ load failed:', err);
          showError();
        }
      );
    }

    /** Muestra el overlay de error elegante */
    function showError() {
      loadingEl.style.display  = 'none';
      errorEl.style.display    = 'flex';
      // Reinicializar iconos por si el error-icon no se renderizó
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    // --- Botón: Reiniciar cámara ---
    const btnReset = document.getElementById('btn-reset-cam');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        camera.position.copy(savedCamPos);
        controls.target.copy(savedTarget);
        controls.update();
      });
    }

    // --- Botón: Auto-rotación ON/OFF ---
    const btnAutorotate = document.getElementById('btn-autorotate');
    if (btnAutorotate) {
      btnAutorotate.addEventListener('click', () => {
        controls.autoRotate = !controls.autoRotate;
        btnAutorotate.classList.toggle('viewer3d-btn--active', controls.autoRotate);
      });
    }

    // --- Botón: Pantalla completa ---
    const btnFullscreen = document.getElementById('btn-fullscreen');
    if (btnFullscreen) {
      btnFullscreen.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          container.requestFullscreen && container.requestFullscreen();
        } else {
          document.exitFullscreen && document.exitFullscreen();
        }
      });

      // Actualizar icono en fullscreen
      document.addEventListener('fullscreenchange', () => {
        const iconEl = btnFullscreen.querySelector('i');
        if (!iconEl) return;
        if (document.fullscreenElement) {
          iconEl.setAttribute('data-lucide', 'minimize-2');
        } else {
          iconEl.setAttribute('data-lucide', 'maximize-2');
        }
        if (typeof lucide !== 'undefined') lucide.createIcons();
      });
    }

    // --- Responsive: ajustar canvas al redimensionar ---
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // --- Loop de renderizado ---
    let animFrameId;
    const animate = () => {
      animFrameId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Pausar render cuando la sección no sea visible
    const visibilityObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (!animFrameId) animate();
        } else {
          cancelAnimationFrame(animFrameId);
          animFrameId = null;
        }
      });
    }, { threshold: 0.01 });

    const viewerSection = document.getElementById('modelo-3d');
    if (viewerSection) visibilityObs.observe(viewerSection);
  }


  // ---- Iniciar el visor 3D sólo cuando la
  //      sección entra en pantalla (lazy load)
  const viewer3dSection = document.getElementById('modelo-3d');
  let viewer3dInited    = false;

  if (viewer3dSection) {
    const lazyViewerObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !viewer3dInited) {
          viewer3dInited = true;
          lazyViewerObserver.disconnect();
          // Pequeño delay para que la sección revele primero
          setTimeout(initViewer3D, 300);
        }
      });
    }, { threshold: 0.05 });

    lazyViewerObserver.observe(viewer3dSection);
  }

}); // fin DOMContentLoaded
