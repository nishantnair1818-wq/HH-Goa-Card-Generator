/* ==========================================================================
   HH GOA 2026 - DYNAMIC HALFTONE DITHER SHADER & 2-FORMAT ENGINE
   ========================================================================== */

(function () {
  'use strict';

  // --- STATE ---
  const state = {
    currentPage: 1,
    isPreloading: true,
    format: 'pfp', // Default: Format A (PFP Frame/Overlay)
    photoImg: null,
    panX: 0,
    panY: 0,
    zoom: 1.0,
    filter: 'none',
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    userName: 'Satoshi Nakamoto',
    role: 'FULLSTACK DEVELOPER',
    builderTitle: 'ARAMBOL ARCHITECT',
    stackLocation: 'ANJUNA BEACH • NEXT.JS • TYPESCRIPT • TAILWIND',
    perks: ['🌴 HIGH-SPEED FIBER', '☕ 24/7 CAFFEINE', '🌊 OCEAN BREEZE', '⚡ RED BULL & BITES'],
    theme: 'classic',
    builderId: generateRandomId(),
    soundMuted: false,
  };

  // --- ASSETS ---
  const bgImg = new Image();
  bgImg.src = 'assets/badge_bg.png';

  const stampImg = new Image();
  stampImg.src = 'assets/logo_stamp.png';

  const sampleImg = new Image();
  sampleImg.src = 'assets/sample_avatar.png';

  // --- TITLE DICTIONARY ---
  const titlesList = [
    'CYBER ALCHEMIST',
    'TERMINAL WIZARD',
    'RUST WARLORD',
    'SOLANA MYSTIC',
    'FULLSTACK TITAN',
    'AI ARCHITECT',
    'PROTOCOL NATIVE',
    'GOA MATRIX BUILDER',
    'SYNTAX SHAMAN',
    'ZERO KNOWLEDGE KNIGHT',
    'BYTE PIRATE',
    'CHAIN BREAKER',
    'SYSTEMS OPERATOR'
  ];

  // --- WEB AUDIO SYNTHESIZER ---
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playClickSound() {
    if (state.soundMuted) return;
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.05);
  }

  function playSweepSound() {
    if (state.soundMuted) return;
    initAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.15);

    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.15);
  }

  function playFanfareSound() {
    if (state.soundMuted) return;
    initAudio();
    if (!audioCtx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const startTime = audioCtx.currentTime + idx * 0.08;

      gain.gain.setValueAtTime(0.2, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startTime);
      osc.stop(startTime + 0.3);
    });
  }

  // --- DYNAMIC HALFTONE DITHER SHADER CANVAS ENGINE ---
  const halftoneCanvas = document.getElementById('halftoneCanvas');
  const hCtx = halftoneCanvas ? halftoneCanvas.getContext('2d') : null;
  let animationTime = 0;

  function initHalftoneShader() {
    if (!halftoneCanvas || !hCtx) return;

    function resize() {
      halftoneCanvas.width = window.innerWidth;
      halftoneCanvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Tropical shimmer sparkle particles for splash intro
    const particles = [];
    for (let i = 0; i < 85; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        baseX: Math.random() * window.innerWidth,
        size: Math.random() * 4 + 1.5,
        speedY: Math.random() * 1.8 + 0.6,
        swaySpeed: Math.random() * 0.03 + 0.01,
        swayAmp: Math.random() * 25 + 10,
        color: ['#FEE101', '#FFF8EB', '#39FF14', '#FF007A', '#FF9900'][Math.floor(Math.random() * 5)],
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.05 + 0.02
      });
    }

    function renderHalftone() {
      if (!state.isPreloading) {
        return; // Stop rendering when splash screen hides
      }

      animationTime += 0.015;
      const w = halftoneCanvas.width;
      const h = halftoneCanvas.height;
      const centerX = w / 2;
      const centerY = h / 2;

      hCtx.clearRect(0, 0, w, h);

      // ABSTRACT GOA SUNNY BEACH & VILLA BACKDROP (Reference Image Inspired)
      // 1. Warm Sunset/Sunlight Glow
      const sunGrad = hCtx.createRadialGradient(centerX, h * 0.42, 10, centerX, h * 0.42, Math.min(w, h) * 0.55);
      sunGrad.addColorStop(0, 'rgba(254, 225, 1, 0.55)'); // Goa Yellow Glow
      sunGrad.addColorStop(0.4, 'rgba(255, 120, 0, 0.25)'); // Warm Sunset Orange
      sunGrad.addColorStop(1, 'rgba(2, 104, 52, 0)');
      hCtx.fillStyle = sunGrad;
      hCtx.beginPath();
      hCtx.arc(centerX, h * 0.42, Math.min(w, h) * 0.55, 0, Math.PI * 2);
      hCtx.fill();

      // 2. Abstract Ocean Wave & Cream Sand Curves at Bottom
      hCtx.save();
      const waveY1 = h * 0.76 + Math.sin(animationTime) * 8;
      const waveY2 = h * 0.82 + Math.cos(animationTime * 0.8) * 10;

      // Cream Beach Sand Shoreline
      hCtx.fillStyle = 'rgba(255, 248, 235, 0.18)';
      hCtx.beginPath();
      hCtx.moveTo(0, waveY2);
      hCtx.bezierCurveTo(w * 0.35, waveY2 - 25, w * 0.65, waveY2 + 25, w, waveY2);
      hCtx.lineTo(w, h);
      hCtx.lineTo(0, h);
      hCtx.closePath();
      hCtx.fill();

      // Ocean Wave Lines
      hCtx.strokeStyle = 'rgba(254, 225, 1, 0.35)';
      hCtx.lineWidth = 3.5;
      hCtx.beginPath();
      hCtx.moveTo(0, waveY1);
      hCtx.bezierCurveTo(w * 0.3, waveY1 - 22, w * 0.7, waveY1 + 22, w, waveY1);
      hCtx.stroke();

      hCtx.strokeStyle = 'rgba(255, 0, 122, 0.25)';
      hCtx.lineWidth = 2.5;
      hCtx.beginPath();
      hCtx.moveTo(0, waveY1 + 35);
      hCtx.bezierCurveTo(w * 0.4, waveY1 + 15, w * 0.8, waveY1 + 45, w, waveY1 + 30);
      hCtx.stroke();
      hCtx.restore();

      // 3. Tropical Palm Frond Silhouettes Framing Left & Right Edges (Matching Reference Photo)
      drawPalmMotif(hCtx, 90, h * 0.28, 1.4, false);
      drawPalmMotif(hCtx, 160, h * 0.55, 1.1, false);
      drawPalmMotif(hCtx, w - 90, h * 0.28, 1.4, true);
      drawPalmMotif(hCtx, w - 160, h * 0.55, 1.1, true);

      // 1. ROTATING SUNBURST LIGHT RAYS (Emanating from Sunset Horizon)
      hCtx.save();
      hCtx.translate(centerX, h * 0.42);
      const rayCount = 14;
      const rayAngle = (Math.PI * 2) / rayCount;
      const rayRotation = animationTime * 0.15;

      for (let i = 0; i < rayCount; i++) {
        const angle = i * rayAngle + rayRotation;
        hCtx.fillStyle = i % 2 === 0 ? 'rgba(254, 225, 1, 0.14)' : 'rgba(255, 140, 0, 0.08)';
        hCtx.beginPath();
        hCtx.moveTo(0, 0);
        hCtx.arc(0, 0, Math.max(w, h) * 0.9, angle - rayAngle * 0.22, angle + rayAngle * 0.22);
        hCtx.closePath();
        hCtx.fill();
      }
      hCtx.restore();

      // 2. EXPANDING OCEAN & SUN CONCENTRIC PULSE RINGS
      for (let r = 1; r <= 4; r++) {
        const ringRadius = (r * 110 + (animationTime * 45) % 110);
        hCtx.strokeStyle = r % 2 === 0 ? 'rgba(57, 255, 20, 0.22)' : 'rgba(254, 225, 1, 0.25)';
        hCtx.lineWidth = 2.2;
        hCtx.beginPath();
        hCtx.arc(centerX, h * 0.42, ringRadius, 0, Math.PI * 2);
        hCtx.stroke();
      }

      // 3. RISING TROPICAL SHIMMER & LIGHT SPARKLES (Rising from Beach toward Sky)
      particles.forEach((p) => {
        p.y -= p.speedY;
        p.x = p.baseX + Math.sin(animationTime * p.swaySpeed * 60) * p.swayAmp;
        p.alpha = 0.3 + Math.abs(Math.sin(animationTime * p.twinkleSpeed * 60)) * 0.6;

        // Reset to bottom when rising past top screen
        if (p.y < -10) {
          p.y = h + 10;
          p.baseX = Math.random() * w;
        }

        hCtx.fillStyle = p.color;
        hCtx.globalAlpha = p.alpha;
        hCtx.beginPath();
        hCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        hCtx.fill();
      });

      hCtx.globalAlpha = 1;
      requestAnimationFrame(renderHalftone);
    }

    renderHalftone();
  }

  // --- DOM ELEMENTS ---
  const page1 = document.getElementById('page1');
  const page2 = document.getElementById('page2');
  const page3 = document.getElementById('page3');

  const formCanvas = document.getElementById('formRenderCanvas');
  const showcaseCanvas = document.getElementById('showcaseCanvas');
  const canvas3dWrapper = document.getElementById('canvas3dWrapper');

  const fileInput = document.getElementById('fileInput');
  const dropzone = document.getElementById('dropzone');
  const sampleAvatarBtn = document.getElementById('sampleAvatarBtn');
  const zoomSlider = document.getElementById('zoomSlider');
  const zoomVal = document.getElementById('zoomVal');
  const filterSelect = document.getElementById('filterSelect');
  const resetTransformBtn = document.getElementById('resetTransformBtn');
  const userNameInput = document.getElementById('userNameInput');
  const roleSelect = document.getElementById('roleSelect');
  const titleInput = document.getElementById('titleInput');
  const locationInput = document.getElementById('locationInput');
  const rerollTitleBtn = document.getElementById('rerollTitleBtn');
  const themeSelect = document.getElementById('themeSelect');
  const formatBFields = document.getElementById('formatBFields');
  const formatTabs = document.getElementById('formatTabs');

  const logoHomeBtn = document.getElementById('logoHomeBtn');
  const headerBuildBtn = document.getElementById('headerBuildBtn');
  const startBuilderBtn = document.getElementById('startBuilderBtn');
  const generateCardBtn = document.getElementById('generateCardBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const shareBtn = document.getElementById('shareBtn');
  const backToEditBtn = document.getElementById('backToEditBtn');

  const shareModal = document.getElementById('shareModal');
  const closeShareBtn = document.getElementById('closeShareBtn');
  const copyAndOpenTweetBtn = document.getElementById('copyAndOpenTweetBtn');
  const checkHypeBtn = document.getElementById('checkHypeBtn');
  const hypeModal = document.getElementById('hypeModal');
  const closeHypeBtn = document.getElementById('closeHypeBtn');
  const soundToggleBtn = document.getElementById('soundToggleBtn');
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');

  // --- INITIALIZATION ---
  function init() {
    runPreloader();
    initHalftoneShader();

    sampleImg.onload = () => {
      if (!state.photoImg) {
        state.photoImg = sampleImg;
        renderAllCanvases();
      }
    };
    if (sampleImg.complete) {
      state.photoImg = sampleImg;
    }

    bgImg.onload = () => renderAllCanvases();
    stampImg.onload = () => renderAllCanvases();

    setupEventListeners();
    setup3DTilt();
    renderAllCanvases();
  }

  // --- SPA PAGE ROUTER ---
  function goToPage(pageNum) {
    state.currentPage = pageNum;
    page1.classList.remove('active');
    page2.classList.remove('active');
    page3.classList.remove('active');

    if (pageNum === 1) {
      page1.classList.add('active');
    } else if (pageNum === 2) {
      page2.classList.add('active');
      renderAllCanvases();
    } else if (pageNum === 3) {
      page3.classList.add('active');
      renderAllCanvases();
      playFanfareSound();
      launchConfetti();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // --- PRELOADER ---
  function runPreloader() {
    let progress = 0;
    // Slow down to ~3.5 seconds
    const interval = setInterval(() => {
      progress += Math.random() * 3 + 1.5;
      if (progress > 100) progress = 100;
      preloaderBar.style.width = progress + '%';

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('hidden');
          // Wait for CSS fade out transition (0.6s) before fully stopping shader
          setTimeout(() => {
            state.isPreloading = false;
          }, 600);
        }, 400);
      }
    }, 100);
  }

  function generateRandomId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `HHG26-${Math.floor(1000 + Math.random() * 9000)}-${code}`;
  }

  function setup3DTilt() {
    if (!canvas3dWrapper) return;

    canvas3dWrapper.addEventListener('mousemove', (e) => {
      const rect = canvas3dWrapper.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      canvas3dWrapper.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    canvas3dWrapper.addEventListener('mouseleave', () => {
      canvas3dWrapper.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  }

  // --- EVENT LISTENERS ---
  function setupEventListeners() {
    logoHomeBtn.addEventListener('click', (e) => {
      e.preventDefault();
      playClickSound();
      goToPage(1);
    });

    if (headerBuildBtn) {
      headerBuildBtn.addEventListener('click', () => {
        playClickSound();
        goToPage(2);
      });
    }

    startBuilderBtn.addEventListener('click', () => {
      playClickSound();
      goToPage(2);
    });

    generateCardBtn.addEventListener('click', () => {
      playClickSound();
      goToPage(3);
    });

    backToEditBtn.addEventListener('click', () => {
      playClickSound();
      goToPage(2);
    });

    soundToggleBtn.addEventListener('click', () => {
      state.soundMuted = !state.soundMuted;
      soundToggleBtn.textContent = state.soundMuted ? '🔇' : '🔊';
      playClickSound();
    });

    const hypeVideo = document.getElementById('hypeVideo');

    checkHypeBtn.addEventListener('click', () => {
      playClickSound();
      hypeModal.classList.add('active');
      if (hypeVideo) {
        hypeVideo.currentTime = 0;
        hypeVideo.play().catch(() => {});
      }
    });

    closeHypeBtn.addEventListener('click', () => {
      playClickSound();
      hypeModal.classList.remove('active');
      if (hypeVideo) {
        hypeVideo.pause();
      }
    });

    // Strictly 2 Format Switcher (Format A & Format B)
    formatTabs.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        playClickSound();
        formatTabs.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.format = btn.dataset.format;

        formatBFields.style.display = state.format === 'builder' ? 'flex' : 'none';

        state.panX = 0;
        state.panY = 0;
        state.zoom = 1.0;
        zoomSlider.value = 1.0;
        zoomVal.textContent = '1.0x';
        renderAllCanvases();
      });
    });

    // Dropzone
    dropzone.addEventListener('click', () => {
      playClickSound();
      fileInput.click();
    });
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--color-pink)';
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = 'var(--color-green)';
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--color-green)';
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFileSelect(e.target.files[0]);
      }
    });

    sampleAvatarBtn.addEventListener('click', () => {
      playClickSound();
      state.photoImg = sampleImg;
      state.panX = 0;
      state.panY = 0;
      state.zoom = 1.0;
      zoomSlider.value = 1.0;
      zoomVal.textContent = '1.0x';
      renderAllCanvases();
    });

    zoomSlider.addEventListener('input', (e) => {
      state.zoom = parseFloat(e.target.value);
      zoomVal.textContent = state.zoom.toFixed(1) + 'x';
      renderAllCanvases();
    });

    filterSelect.addEventListener('change', (e) => {
      playClickSound();
      state.filter = e.target.value;
      renderAllCanvases();
    });

    resetTransformBtn.addEventListener('click', () => {
      playClickSound();
      state.panX = 0;
      state.panY = 0;
      state.zoom = 1.0;
      zoomSlider.value = 1.0;
      zoomVal.textContent = '1.0x';
      renderAllCanvases();
    });

    userNameInput.addEventListener('input', (e) => {
      state.userName = e.target.value || 'Satoshi Nakamoto';
      renderAllCanvases();
    });

    roleSelect.addEventListener('change', (e) => {
      playClickSound();
      state.role = e.target.value;
      renderAllCanvases();
    });

    titleInput.addEventListener('input', (e) => {
      state.builderTitle = e.target.value.toUpperCase();
      renderAllCanvases();
    });

    if (locationInput) {
      locationInput.addEventListener('input', (e) => {
        state.stackLocation = e.target.value.toUpperCase();
        renderAllCanvases();
      });
    }

    rerollTitleBtn.addEventListener('click', () => {
      playSweepSound();
      const randomTitle = titlesList[Math.floor(Math.random() * titlesList.length)];
      state.builderTitle = randomTitle;
      titleInput.value = randomTitle;
      renderAllCanvases();
    });

    themeSelect.addEventListener('change', (e) => {
      playClickSound();
      state.theme = e.target.value;
      renderAllCanvases();
    });

    document.querySelectorAll('.perk-checkbox-label input').forEach((chk) => {
      chk.addEventListener('change', () => {
        playClickSound();
        state.perks = Array.from(document.querySelectorAll('.perk-checkbox-label input:checked')).map(
          (c) => c.value
        );
        renderAllCanvases();
      });
    });

    // Drag photo
    [formCanvas, showcaseCanvas].forEach((c) => {
      c.addEventListener('mousedown', (e) => {
        state.isDragging = true;
        state.dragStartX = e.clientX - state.panX;
        state.dragStartY = e.clientY - state.panY;
      });

      c.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          state.isDragging = true;
          state.dragStartX = e.touches[0].clientX - state.panX;
          state.dragStartY = e.touches[0].clientY - state.panY;
        }
      });
    });

    window.addEventListener('mousemove', (e) => {
      if (!state.isDragging) return;
      state.panX = e.clientX - state.dragStartX;
      state.panY = e.clientY - state.dragStartY;
      renderAllCanvases();
    });

    window.addEventListener('mouseup', () => {
      state.isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (!state.isDragging || e.touches.length !== 1) return;
      state.panX = e.touches[0].clientX - state.dragStartX;
      state.panY = e.touches[0].clientY - state.dragStartY;
      renderAllCanvases();
    });

    window.addEventListener('touchend', () => {
      state.isDragging = false;
    });

    downloadBtn.addEventListener('click', () => {
      playFanfareSound();
      launchConfetti();
      exportImage();
    });

    shareBtn.addEventListener('click', () => {
      playFanfareSound();
      launchConfetti();
      shareModal.classList.add('active');
    });

    closeShareBtn.addEventListener('click', () => {
      playClickSound();
      shareModal.classList.remove('active');
    });

    copyAndOpenTweetBtn.addEventListener('click', () => {
      playClickSound();
      const tweetText = `Building the future at @hhgoa 🌴 Check out my official Builder Card for Hacker House Goa 2026! 🚀 #FrameInGoa`;
      navigator.clipboard.writeText(tweetText).catch(() => {});
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
      window.open(tweetUrl, '_blank');
      shareModal.classList.remove('active');
    });
  }

  function handleFileSelect(file) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        state.photoImg = img;
        state.panX = 0;
        state.panY = 0;
        state.zoom = 1.0;
        zoomSlider.value = 1.0;
        zoomVal.textContent = '1.0x';
        renderAllCanvases();
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  function launchConfetti() {
    const activeCanvas = showcaseCanvas;
    const activeCtx = activeCanvas.getContext('2d');
    const confettiCount = 90;
    const particles = [];
    const colors = ['#FEE101', '#FF007A', '#00F0FF', '#FFFFFF', '#026834'];

    for (let i = 0; i < confettiCount; i++) {
      particles.push({
        x: activeCanvas.width / 2,
        y: activeCanvas.height / 2,
        vx: (Math.random() - 0.5) * 26,
        vy: (Math.random() - 0.7) * 26,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 14 + 6,
        life: 1,
      });
    }

    function animateConfetti() {
      drawCanvasContent(activeCanvas, activeCtx);
      let active = false;

      particles.forEach((p) => {
        if (p.life <= 0) return;
        active = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45;
        p.life -= 0.02;

        activeCtx.save();
        activeCtx.fillStyle = p.color;
        activeCtx.globalAlpha = Math.max(p.life, 0);
        activeCtx.fillRect(p.x, p.y, p.size, p.size);
        activeCtx.restore();
      });

      if (active) requestAnimationFrame(animateConfetti);
    }

    animateConfetti();
  }

  // --- DUAL CANVAS RENDERER ---
  function renderAllCanvases() {
    [formCanvas, showcaseCanvas].forEach((c) => {
      if (state.format === 'pfp') {
        c.width = 1024;
        c.height = 1024; // 1:1 Square Ratio
      } else {
        c.width = 1024;
        c.height = 1280; // 4:5 Reduced Height Ratio
      }
      drawCanvasContent(c, c.getContext('2d'));
    });
  }

  function drawCanvasContent(targetCanvas, targetCtx) {
    if (state.format === 'pfp') {
      renderPfpFrame(targetCanvas, targetCtx);
    } else {
      renderBuilderCard(targetCanvas, targetCtx);
    }
  }

  function applyPhotoFilter(cCtx) {
    if (state.filter === 'warm') {
      cCtx.filter = 'sepia(0.35) contrast(1.1) brightness(1.05) saturate(1.3)';
    } else if (state.filter === 'cyber') {
      cCtx.filter = 'hue-rotate(140deg) saturate(1.4) contrast(1.1)';
    } else if (state.filter === 'bw') {
      cCtx.filter = 'grayscale(1) contrast(1.3) brightness(0.95)';
    } else {
      cCtx.filter = 'none';
    }
  }

  // --- CANVAS HELPER UTILITIES ---
  function drawFittedText(ctx, text, x, y, maxWidth, maxFontSize, minFontSize, fontFamily, color, align = 'left', weight = '900') {
    ctx.save();
    ctx.fillStyle = color;
    ctx.textAlign = align;
    let fontSize = maxFontSize;
    ctx.font = `${weight} ${fontSize}px ${fontFamily}`;
    
    while (ctx.measureText(text).width > maxWidth && fontSize > minFontSize) {
      fontSize -= 1;
      ctx.font = `${weight} ${fontSize}px ${fontFamily}`;
    }
    
    ctx.fillText(text, x, y);
    ctx.restore();
    return fontSize;
  }

  function drawBarcode(ctx, x, y, width, height, color = '#026834') {
    ctx.save();
    ctx.fillStyle = color;
    const bars = [3, 1, 4, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 4, 2, 1, 3, 4, 1, 2, 3, 1, 2];
    let currentX = x;
    const totalWeight = bars.reduce((a, b) => a + b, 0);
    const unitWidth = width / totalWeight;

    bars.forEach((b, idx) => {
      if (idx % 2 === 0) {
        ctx.fillRect(currentX, y, b * unitWidth, height);
      }
      currentX += b * unitWidth;
    });
    ctx.restore();
  }

  function drawPalmMotif(ctx, x, y, scale = 1, flipX = false) {
    ctx.save();
    ctx.translate(x, y);
    if (flipX) ctx.scale(-1, 1);
    ctx.scale(scale, scale);
    
    ctx.strokeStyle = '#026834';
    ctx.lineWidth = 3.5;
    
    ctx.beginPath();
    ctx.quadraticCurveTo(20, -30, 40, -60);
    ctx.stroke();

    const fronds = [[10, -15], [20, -30], [30, -45], [38, -55]];
    fronds.forEach(([fx, fy]) => {
      ctx.beginPath();
      ctx.quadraticCurveTo(fx + 20, fy - 8, fx + 32, fy + 10);
      ctx.stroke();
      ctx.beginPath();
      ctx.quadraticCurveTo(fx - 20, fy - 8, fx - 32, fy + 10);
      ctx.stroke();
    });
    ctx.restore();
  }

  // --- FORMAT A: PFP FRAME OVERLAY (1:1 CLEAN & SYMMETRICAL) ---
  function renderPfpFrame(targetCanvas, targetCtx) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;

    const primaryDark = '#026834';
    const accentYellow = '#FEE101';
    const accentPink = '#FF007A';
    const bgCream = '#FFF8EB';

    // Canvas Background
    targetCtx.fillStyle = bgCream;
    targetCtx.fillRect(0, 0, w, h);

    // Profile Photo Rendering inside Circular Window
    const centerX = w / 2;
    const centerY = h / 2;
    const radius = 350; // 700px diameter

    if (state.photoImg) {
      targetCtx.save();
      targetCtx.beginPath();
      targetCtx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      targetCtx.closePath();
      targetCtx.clip();

      applyPhotoFilter(targetCtx);

      const imgW = state.photoImg.width;
      const imgH = state.photoImg.height;
      const scale = Math.max((radius * 2) / imgW, (radius * 2) / imgH) * state.zoom;

      const drawW = imgW * scale;
      const drawH = imgH * scale;

      const drawX = centerX - drawW / 2 + state.panX;
      const drawY = centerY - drawH / 2 + state.panY;

      targetCtx.drawImage(state.photoImg, drawX, drawY, drawW, drawH);
      targetCtx.restore();
    }

    // Outer Frame Borders
    const frameMargin = 32;
    targetCtx.lineWidth = 14;
    targetCtx.strokeStyle = primaryDark;
    targetCtx.strokeRect(frameMargin, frameMargin, w - frameMargin * 2, h - frameMargin * 2);

    targetCtx.lineWidth = 4;
    targetCtx.strokeStyle = accentYellow;
    targetCtx.strokeRect(frameMargin + 10, frameMargin + 10, w - (frameMargin + 10) * 2, h - (frameMargin + 10) * 2);

    // Circular Photo Frame Rings
    targetCtx.lineWidth = 10;
    targetCtx.strokeStyle = accentYellow;
    targetCtx.beginPath();
    targetCtx.arc(centerX, centerY, radius + 5, 0, Math.PI * 2);
    targetCtx.stroke();

    targetCtx.lineWidth = 6;
    targetCtx.strokeStyle = primaryDark;
    targetCtx.beginPath();
    targetCtx.arc(centerX, centerY, radius + 13, 0, Math.PI * 2);
    targetCtx.stroke();

    // Corner Tropical Palm Motifs
    drawPalmMotif(targetCtx, 60, 110, 0.7, false);
    drawPalmMotif(targetCtx, w - 60, 110, 0.7, true);

    // Header Banner (Top)
    targetCtx.fillStyle = primaryDark;
    roundRect(targetCtx, w / 2 - 270, 24, 540, 68, 18, true, false);
    targetCtx.fillStyle = accentYellow;
    targetCtx.font = '900 32px "Plus Jakarta Sans", sans-serif';
    targetCtx.textAlign = 'center';
    targetCtx.fillText('HACKER HOUSE GOA 2026', w / 2, 70);

    // Footer Banner (Bottom)
    const bottomY = h - 105;
    targetCtx.fillStyle = primaryDark;
    roundRect(targetCtx, 60, bottomY, w - 120, 72, 20, true, false);

    targetCtx.fillStyle = accentYellow;
    targetCtx.font = 'bold 24px "Space Mono", monospace';
    targetCtx.textAlign = 'left';
    targetCtx.fillText('GOA, INDIA • OCT 28-31', 90, bottomY + 44);

    targetCtx.textAlign = 'right';
    targetCtx.fillStyle = accentPink;
    targetCtx.font = '900 26px "Plus Jakarta Sans", sans-serif';
    targetCtx.fillText('#FrameInGoa', w - 90, bottomY + 44);

    // Stamp Logo (Top Right)
    if (stampImg.complete && stampImg.naturalWidth !== 0) {
      targetCtx.drawImage(stampImg, w - 170, 35, 125, 125);
    }
  }

  // --- FORMAT B: BUILDER PASS (COMBINING REFERENCE 1 TICKET STRUCTURE + REFERENCE 2 GOA RETRO PALETTE) ---
  function renderBuilderCard(targetCanvas, targetCtx) {
    const w = targetCanvas.width;
    const h = targetCanvas.height;

    const primaryDark = '#026834';
    const accentYellow = '#FEE101';
    const accentPink = '#FF007A';
    const bgCream = '#FFF8EB';
    const mutedText = '#4e6b5c';

    // 1. Outer Deep Emerald Green Frame with Ticket Notches
    targetCtx.fillStyle = primaryDark;
    targetCtx.fillRect(0, 0, w, h);

    // Inner Cream Ticket Body
    const ticketMargin = 24;
    const ticketW = w - ticketMargin * 2;
    const ticketH = h - ticketMargin * 2;

    targetCtx.fillStyle = bgCream;
    roundRect(targetCtx, ticketMargin, ticketMargin, ticketW, ticketH, 20, true, false);

    targetCtx.lineWidth = 4;
    targetCtx.strokeStyle = primaryDark;
    roundRect(targetCtx, ticketMargin + 6, ticketMargin + 6, ticketW - 12, ticketH - 12, 16, false, true);

    // Side Ticket Cutout Notches (Matching Reference 1)
    const notchY = 675;
    const notchRadius = 24;
    targetCtx.fillStyle = primaryDark;
    targetCtx.beginPath();
    targetCtx.arc(ticketMargin, notchY, notchRadius, -Math.PI / 2, Math.PI / 2, false);
    targetCtx.fill();

    targetCtx.beginPath();
    targetCtx.arc(w - ticketMargin, notchY, notchRadius, Math.PI / 2, -Math.PI / 2, false);
    targetCtx.fill();

    // 2. HEADER SECTION (Reference 1 Hierarchy + Reference 2 Goa Styling)
    // Devanagari "गोवा" Stamp on Left
    targetCtx.fillStyle = accentPink;
    roundRect(targetCtx, 52, 45, 85, 48, 12, true, false);
    targetCtx.fillStyle = accentYellow;
    targetCtx.font = 'bold 26px "Rozha One", serif';
    targetCtx.textAlign = 'center';
    targetCtx.fillText('गोवा', 94, 78);

    // Center Title & Subtitle
    targetCtx.fillStyle = primaryDark;
    targetCtx.font = '900 36px "Plus Jakarta Sans", sans-serif';
    targetCtx.textAlign = 'center';
    targetCtx.fillText('HH GOA 2026', w / 2, 68);

    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 16px "Space Mono", monospace';
    targetCtx.fillText('OFFICIAL BUILDER PASS', w / 2, 94);

    // Right Ticket Code Tag
    targetCtx.fillStyle = primaryDark;
    targetCtx.font = '800 18px "Space Mono", monospace';
    targetCtx.textAlign = 'right';
    targetCtx.fillText('#GOA-2026', w - 52, 75);

    // Dashed Divider Line 1
    targetCtx.save();
    targetCtx.strokeStyle = 'rgba(2, 104, 52, 0.4)';
    targetCtx.lineWidth = 2.5;
    targetCtx.setLineDash([8, 8]);
    targetCtx.beginPath();
    targetCtx.moveTo(48, 118);
    targetCtx.lineTo(w - 48, 118);
    targetCtx.stroke();
    targetCtx.restore();

    // 3. MAIN PROJECT / PHOTO VIEWPORT CONTAINER (Y: 135 to 645)
    const imgContainerX = 52;
    const imgContainerY = 138;
    const imgContainerW = w - imgContainerX * 2;
    const imgContainerH = 505;

    // Viewport Frame
    targetCtx.fillStyle = '#FFFFFF';
    roundRect(targetCtx, imgContainerX, imgContainerY, imgContainerW, imgContainerH, 18, true, true);

    // Clip & Draw User Photo
    if (state.photoImg) {
      targetCtx.save();
      roundRect(targetCtx, imgContainerX + 4, imgContainerY + 4, imgContainerW - 8, imgContainerH - 8, 14, false, false);
      targetCtx.clip();

      applyPhotoFilter(targetCtx);

      const imgW = state.photoImg.width;
      const imgH = state.photoImg.height;
      const scale = Math.max(imgContainerW / imgW, imgContainerH / imgH) * state.zoom;

      const drawW = imgW * scale;
      const drawH = imgH * scale;

      const drawX = imgContainerX + imgContainerW / 2 - drawW / 2 + state.panX;
      const drawY = imgContainerY + imgContainerH / 2 - drawH / 2 + state.panY;

      targetCtx.drawImage(state.photoImg, drawX, drawY, drawW, drawH);
      targetCtx.restore();
    }

    // Viewport Pin-stripe Border
    targetCtx.lineWidth = 4;
    targetCtx.strokeStyle = primaryDark;
    roundRect(targetCtx, imgContainerX, imgContainerY, imgContainerW, imgContainerH, 18, false, true);

    targetCtx.lineWidth = 2;
    targetCtx.strokeStyle = accentYellow;
    roundRect(targetCtx, imgContainerX + 4, imgContainerY + 4, imgContainerW - 8, imgContainerH - 8, 14, false, true);

    // Dashed Divider Line 2 (Across Notches)
    targetCtx.save();
    targetCtx.strokeStyle = 'rgba(2, 104, 52, 0.4)';
    targetCtx.lineWidth = 2.5;
    targetCtx.setLineDash([8, 8]);
    targetCtx.beginPath();
    targetCtx.moveTo(ticketMargin + notchRadius + 10, notchY);
    targetCtx.lineTo(w - (ticketMargin + notchRadius + 10), notchY);
    targetCtx.stroke();
    targetCtx.restore();

    // 4. STRUCTURED BUILDER DETAILS SECTION (Ref 1 Hierarchy with Fitted Text)
    const contentX = 56;
    const maxContentWidth = w - contentX * 2;

    // SECTION A: BUILDER NAME
    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 15px "Space Mono", monospace';
    targetCtx.textAlign = 'left';
    targetCtx.fillText('BUILDER NAME', contentX, 735);

    drawFittedText(
      targetCtx,
      state.userName.toUpperCase(),
      contentX,
      785,
      maxContentWidth,
      44,
      22,
      '"Plus Jakarta Sans", sans-serif',
      primaryDark,
      'left',
      '900'
    );

    // SECTION B: TITLE / ROLE
    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 15px "Space Mono", monospace';
    targetCtx.fillText('TITLE / ROLE', contentX, 835);

    const fullTitle = `${state.builderTitle} • ${state.role}`;
    drawFittedText(
      targetCtx,
      fullTitle.toUpperCase(),
      contentX,
      875,
      maxContentWidth,
      30,
      16,
      '"Space Mono", monospace',
      accentPink,
      'left',
      '800'
    );

    // SECTION C: STACK & LOCATION
    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 15px "Space Mono", monospace';
    targetCtx.fillText('STACK & LOCATION', contentX, 925);

    const fullStack = state.stackLocation || 'ANJUNA BEACH • NEXT.JS • TYPESCRIPT • TAILWIND';
    drawFittedText(
      targetCtx,
      fullStack.toUpperCase(),
      contentX,
      960,
      maxContentWidth,
      22,
      13,
      '"Space Mono", monospace',
      primaryDark,
      'left',
      '700'
    );

    // SECTION D: BEACH BAG & PERKS
    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 15px "Space Mono", monospace';
    targetCtx.fillText('BEACH BAG & PERKS', contentX, 1010);

    const perksText = state.perks.join('   ');
    drawFittedText(
      targetCtx,
      perksText,
      contentX,
      1045,
      maxContentWidth,
      20,
      12,
      '"Plus Jakarta Sans", sans-serif',
      primaryDark,
      'left',
      '700'
    );

    // Solid Divider Line
    targetCtx.fillStyle = primaryDark;
    targetCtx.fillRect(48, 1085, w - 96, 3);

    // 5. FOOTER & VECTOR BARCODE (Matching Reference 1 Bottom Layout)
    const footerY = 1115;

    // Left Footer Details
    targetCtx.fillStyle = primaryDark;
    targetCtx.font = '800 18px "Space Mono", monospace';
    targetCtx.textAlign = 'left';
    targetCtx.fillText(`BUILDER ID: ${state.builderId}`, contentX, footerY + 32);

    targetCtx.fillStyle = mutedText;
    targetCtx.font = '700 15px "Space Mono", monospace';
    targetCtx.fillText('GOA, INDIA • OCT 28-31, 2026', contentX, footerY + 62);

    // Right Vector Barcode
    const barcodeW = 220;
    const barcodeH = 50;
    const barcodeX = w - contentX - barcodeW;
    const barcodeY = footerY + 12;

    drawBarcode(targetCtx, barcodeX, barcodeY, barcodeW, barcodeH, primaryDark);

    targetCtx.fillStyle = primaryDark;
    targetCtx.font = '800 14px "Space Mono", monospace';
    targetCtx.textAlign = 'center';
    targetCtx.fillText(`#HH-GOA-${state.builderId.split('-').pop() || '2026'}`, barcodeX + barcodeW / 2, barcodeY + barcodeH + 18);
  }

  function roundRect(ctx, x, y, width, height, radius, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function exportImage() {
    renderAllCanvases();
    const link = document.createElement('a');
    link.download = `HH-Goa-2026-${state.format.toUpperCase()}-Pass.png`;
    link.href = showcaseCanvas.toDataURL('image/png');
    link.click();
  }

  window.addEventListener('DOMContentLoaded', init);

})();
