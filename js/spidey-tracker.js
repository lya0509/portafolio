/**
 * PROYECTOS SPIDEY // SPIDEY TRACKER CONSOLE (Perfection Release)
 * - Zona de exclusión total para que ningún proyecto tape a Spider-Man ni su hilo
 * - Límites de texto contenidos: ningún nombre se corta en los bordes de la pantalla
 * - Física de péndulo suave con anclaje perfecto hilo-pies
 * - Resaltado HUD y tooltip holográfico al pasar el ratón
 */
class SpideyTrackerConsole {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    // Canvases Offscreen para máximo rendimiento (60 FPS estables)
    this.offscreenBg = document.createElement("canvas");
    this.offscreenCtx = this.offscreenBg.getContext("2d");

    this.sweepCanvas = document.createElement("canvas");
    this.sweepCtx = this.sweepCanvas.getContext("2d");

    // Array de fotogramas pre-cortados de Spider-Man
    this.spideyFrames = [];
    this.framesReady = false;

    // Logo Oficial The Amazing Spider-Man
    this.amazingSpiderLogo = new Image();
    this.amazingSpiderLogo.src = "assets/spidey/amazing_spiderman_logo.png";
    this.amazingSpiderLogo.onload = () => {
      this.cacheStaticBackground();
    };

    // Sprites Oficiales
    this.spideyWebSprite = new Image();
    this.spideyWebSprite.src = "assets/spidey/preloader/SpiderMan_web.png";
    this.spideyWebSprite.onload = () => {
      this.preSliceSpideyFrames();
    };

    this.redPin = new Image();
    this.redPin.src = "assets/spidey/ui/map/red_pin.png";

    this.greenPin = new Image();
    this.greenPin.src = "assets/spidey/ui/map/green_pin.png";

    this.whitePin = new Image();
    this.whitePin.src = "assets/spidey/ui/map/white_pin.png";

    this.pinTypes = ["green", "red", "white"];

    // Tiempo y Física
    this.lastTime = performance.now();
    this.time = 0;
    this.frameTimer = 0;
    this.currentFrameIndex = 0;

    // Péndulo de Spider-Man
    this.spidey = {
      anchorX: 0,
      anchorY: 0,
      length: 105,
      angle: 0,
      angleVel: 0,
      isHovered: false
    };

    this.radarAngle = 0;

    // Catálogo de Proyectos
    this.projectCatalog = [
      { id: "condominio-parcela28", name: "CONDOMINIO P28", tag: "React 18 / Supabase" },
      { id: "domino-score", name: "DOMINO MATCH", tag: "React Native / Expo" },
      { id: "yv-control-horas", name: "YV SAP CONNECTOR", tag: "FastAPI / Docker" },
      { id: "plan-progresivo-scout", name: "PLAN PROGRESIVO", tag: "Expo / Supabase" },
      { id: "app-qr-scout", name: "QR CHECK-IN", tag: "Flutter / Dart" },
      { id: "app-maria-contable", name: "APPMARIACONTABLE", tag: "Full-Stack Web" },
      { id: "event-platform", name: "EVENT PLATFORM", tag: "FastAPI / React" },
      { id: "runner-scout-2026", name: "RUNNER SCOUT", tag: "Flutter / Firebase" },
      { id: "venezuela-bot-platform", name: "TELEGRAM BOT VZLA", tag: "Telegram / Python" },
      { id: "weather-intel-app", name: "WEATHER INTEL", tag: "Weather API / JS" },
      { id: "music-sound-engine", name: "FLAC AUDIO ENGINE", tag: "Kotlin / Go SDK" },
      { id: "nexon-orion-web", name: "NEXON ORION WEB", tag: "HTML5 / Canvas" }
    ];

    this.trackerNodes = [];
    this.mouse = { x: -1000, y: -1000 };
    this.hoveredNode = null;
    this.spiderSenseRipples = [];

    this.init();
  }

  init() {
    this.resize();
    this.randomizeProjectPositions();

    window.addEventListener("resize", () => {
      this.resize();
      this.cacheStaticBackground();
      this.cacheRadarSweep();
      this.randomizeProjectPositions();
    });

    this.canvas.addEventListener("mousemove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
      this.checkHover();
    });

    this.canvas.addEventListener("mouseleave", () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
      this.hoveredNode = null;
      this.spidey.isHovered = false;
      this.canvas.style.cursor = "default";
    });

    this.canvas.addEventListener("click", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // 1. Clic en Proyecto -> Abrir Modal
      if (this.hoveredNode) {
        if (window.hudAudio) window.hudAudio.playClick();
        if (window.openProjectModal) {
          window.openProjectModal(this.hoveredNode.id);
        }
        return;
      }

      // 2. Clic en Spider-Man
      const sx = this.spidey.anchorX + Math.sin(this.spidey.angle) * this.spidey.length;
      const sy = this.spidey.anchorY + Math.cos(this.spidey.angle) * this.spidey.length;
      const distToSpidey = Math.hypot(clickX - sx, clickY - (sy + 30));

      if (distToSpidey < 40) {
        this.spidey.angleVel = (Math.random() - 0.5) * 1.8;
        if (window.hudAudio) window.hudAudio.playThwip();
        this.triggerSpiderSense(sx, sy + 40);
        return;
      }

      // 3. Clic en radar libre
      if (window.hudAudio) window.hudAudio.playThwip();
      this.triggerSpiderSense(clickX, clickY);
      this.spidey.angleVel += (clickX > this.width / 2 ? 0.4 : -0.4);
    });

    window.randomizeTrackerRadar = () => {
      this.randomizeProjectPositions();
      this.triggerSpiderSense(this.width / 2, this.height * 0.52);
      if (window.hudAudio) window.hudAudio.playThwip();
    };

    this.animate();
  }

  // Pre-corta los 77 fotogramas del spritesheet en memoria
  preSliceSpideyFrames() {
    const totalFrames = 77;
    const fw = 82;
    const fh = 124;
    const renderW = 44;
    const renderH = Math.round((fh / fw) * renderW);

    this.spideyFrames = [];

    for (let i = 0; i < totalFrames; i++) {
      const frameCanvas = document.createElement("canvas");
      frameCanvas.width = renderW;
      frameCanvas.height = renderH;
      const fCtx = frameCanvas.getContext("2d");
      fCtx.imageSmoothingEnabled = false;

      fCtx.drawImage(
        this.spideyWebSprite,
        i * fw, 0, fw, fh,
        0, 0, renderW, renderH
      );

      this.spideyFrames.push(frameCanvas);
    }

    this.renderW = renderW;
    this.renderH = renderH;
    this.framesReady = true;
  }

  cacheRadarSweep() {
    const maxR = Math.min(this.width, this.height) * 0.42;
    const size = Math.round(maxR * 2 + 10);
    this.sweepCanvas.width = size;
    this.sweepCanvas.height = size;
    this.sweepRadius = maxR;

    const sCtx = this.sweepCtx;
    sCtx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    const sweepGrad = sCtx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
    sweepGrad.addColorStop(0, "rgba(255, 23, 68, 0.28)");
    sweepGrad.addColorStop(0.5, "rgba(0, 210, 255, 0.12)");
    sweepGrad.addColorStop(1, "rgba(0, 210, 255, 0)");

    sCtx.fillStyle = sweepGrad;
    sCtx.beginPath();
    sCtx.moveTo(cx, cy);
    sCtx.arc(cx, cy, maxR, -Math.PI * 0.35, 0);
    sCtx.closePath();
    sCtx.fill();
  }

  // Genera posiciones de proyectos asegurando que NUNCA tapen a Spider-Man y nunca se corten en los bordes
  randomizeProjectPositions() {
    const total = this.projectCatalog.length;
    const shuffled = [...this.projectCatalog].sort(() => Math.random() - 0.5);
    const cx = this.width / 2;
    const cy = this.height * 0.52;
    const maxR = Math.min(this.width, this.height) * 0.38; // Radio controlado para no salir del canvas

    // 12 sectores angulares excluyendo el sector central superior (-90° / Spider-Man corridor)
    // Usamos ángulos seguros: de -40° a 220° (o distribuidos en los lados y parte inferior)
    const validAngles = [];
    for (let i = 0; i < total; i++) {
      // Mapear los 12 proyectos en el arco de -30° hasta 210° (evitando de -30° a -150° que es el techo con Spider-Man)
      const t = i / total;
      const angle = -0.45 + t * (Math.PI * 1.9);
      validAngles.push(angle);
    }
    validAngles.sort(() => Math.random() - 0.5);

    // Radios escalonados seguros entre 0.35 y 0.82
    const radialLayers = [0.42, 0.68, 0.80, 0.52, 0.74, 0.60];

    this.trackerNodes = shuffled.map((proj, i) => {
      const angle = validAngles[i];
      const radius = radialLayers[i % radialLayers.length] + (Math.random() - 0.5) * 0.04;
      const randomType = this.pinTypes[Math.floor(Math.random() * this.pinTypes.length)];

      let nx = cx + Math.cos(angle) * (maxR * radius);
      let ny = cy + Math.sin(angle) * (maxR * radius);

      // Zona de seguridad estricta para Spider-Man (caja central superior)
      if (nx > cx - 60 && nx < cx + 60 && ny < cy + 20) {
        ny = cy + 45 + Math.random() * 30; // Desplazar abajo
      }

      // Limitar coordenadas X para que las etiquetas nunca se corten
      const isRight = nx >= cx;
      if (isRight && nx > this.width - 110) {
        nx = this.width - 110;
      } else if (!isRight && nx < 110) {
        nx = 110;
      }

      return {
        id: proj.id,
        name: proj.name,
        tag: proj.tag,
        type: randomType,
        x: Math.round(nx),
        y: Math.round(ny),
        ping: 0
      };
    });

    // Pasadas de separación anti-colisión
    const minDistance = 44;
    for (let pass = 0; pass < 20; pass++) {
      for (let i = 0; i < this.trackerNodes.length; i++) {
        for (let j = i + 1; j < this.trackerNodes.length; j++) {
          const n1 = this.trackerNodes[i];
          const n2 = this.trackerNodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.hypot(dx, dy);

          if (dist < minDistance && dist > 0.01) {
            const overlap = (minDistance - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;
            n1.x -= Math.round(nx * overlap);
            n1.y -= Math.round(ny * overlap);
            n2.x += Math.round(nx * overlap);
            n2.y += Math.round(ny * overlap);

            // Mantener fuera de Spider-Man
            if (n1.x > cx - 55 && n1.x < cx + 55 && n1.y < cy + 15) n1.y += 15;
            if (n2.x > cx - 55 && n2.x < cx + 55 && n2.y < cy + 15) n2.y += 15;
          }
        }
      }
    }
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const width = parent.clientWidth || 360;
    const height = Math.min(Math.max(width * 0.95, 350), 450);

    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;

    this.spidey.anchorX = width / 2;
    this.spidey.anchorY = 0;
    this.spidey.length = height * 0.33;

    this.cacheStaticBackground();
    this.cacheRadarSweep();
  }

  cacheStaticBackground() {
    const { width, height, offscreenBg, offscreenCtx } = this;
    if (!width || !height) return;

    offscreenBg.width = width;
    offscreenBg.height = height;

    const cx = width / 2;
    const cy = height * 0.52;

    // 1. Fondo Degradado
    const bgGrad = offscreenCtx.createRadialGradient(cx, cy, 10, cx, cy, width * 0.7);
    bgGrad.addColorStop(0, "#202834");
    bgGrad.addColorStop(0.6, "#131b26");
    bgGrad.addColorStop(1, "#090f18");
    offscreenCtx.fillStyle = bgGrad;
    offscreenCtx.fillRect(0, 0, width, height);

    // 2. Cuadrícula CRT
    offscreenCtx.strokeStyle = "rgba(150, 224, 247, 0.04)";
    offscreenCtx.lineWidth = 1;
    const gridSize = 24;
    for (let x = 0; x < width; x += gridSize) {
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(x, 0);
      offscreenCtx.lineTo(x, height);
      offscreenCtx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      offscreenCtx.beginPath();
      offscreenCtx.moveTo(0, y);
      offscreenCtx.lineTo(width, y);
      offscreenCtx.stroke();
    }

    // 3. Scanlines estáticas
    offscreenCtx.fillStyle = "rgba(0, 0, 0, 0.12)";
    for (let y = 0; y < height; y += 4) {
      offscreenCtx.fillRect(0, y, width, 1.5);
    }

    // 4. Logo Oficial The Amazing Spider-Man (CENTRADO PERFECTAMENTE EN EL TÓRAX)
    if (this.amazingSpiderLogo && this.amazingSpiderLogo.complete && this.amazingSpiderLogo.naturalWidth > 0) {
      offscreenCtx.save();
      const targetScale = (height * 0.76) / 679;
      const logoW = 300 * targetScale;
      const logoH = 679 * targetScale;

      const drawX = cx - (150 * targetScale);
      const drawY = cy - (230 * targetScale);

      offscreenCtx.globalAlpha = 0.22;
      offscreenCtx.drawImage(this.amazingSpiderLogo, drawX, drawY, logoW, logoH);
      offscreenCtx.restore();
    }

    // 5. Anillos concéntricos de radar
    const maxR = Math.min(width, height) * 0.42;
    offscreenCtx.strokeStyle = "rgba(0, 210, 255, 0.14)";
    offscreenCtx.lineWidth = 1;
    [0.32, 0.65, 0.95].forEach(r => {
      offscreenCtx.beginPath();
      offscreenCtx.arc(cx, cy, maxR * r, 0, Math.PI * 2);
      offscreenCtx.stroke();
    });
  }

  triggerSpiderSense(originX, originY) {
    const x = originX !== undefined ? originX : this.width / 2;
    const y = originY !== undefined ? originY : this.height * 0.52;
    this.spiderSenseRipples.push({
      x: x,
      y: y,
      radius: 8,
      alpha: 1.0
    });
  }

  // Detección de Hover Precisa con Hitbox Inteligente
  checkHover() {
    const { mouse, trackerNodes, spidey, width } = this;
    const cx = width / 2;

    // 1. Hover sobre Spider-Man
    const sx = spidey.anchorX + Math.sin(spidey.angle) * spidey.length;
    const sy = spidey.anchorY + Math.cos(spidey.angle) * spidey.length;
    const distToSpidey = Math.hypot(mouse.x - sx, mouse.y - (sy + 30));
    
    if (distToSpidey < 36) {
      spidey.isHovered = true;
      this.hoveredNode = null;
      this.canvas.style.cursor = "pointer";
      return;
    } else {
      spidey.isHovered = false;
    }

    // 2. Hover sobre Pines y su Texto
    this.hoveredNode = null;
    for (let node of trackerNodes) {
      const isRight = node.x >= cx;
      const leftBound = isRight ? node.x - 14 : node.x - 115;
      const rightBound = isRight ? node.x + 115 : node.x + 14;
      const topBound = node.y - 12;
      const bottomBound = node.y + 12;

      if (mouse.x >= leftBound && mouse.x <= rightBound && mouse.y >= topBound && mouse.y <= bottomBound) {
        this.hoveredNode = node;
        node.ping = 1.0;
        this.canvas.style.cursor = "pointer";
        return;
      }
    }

    this.canvas.style.cursor = "crosshair";
  }

  animate() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  update() {
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1);
    this.lastTime = now;
    this.time += dt;

    // Física de Péndulo Amortiguada Suave
    const gravity = 8.0;
    const restAngle = Math.sin(this.time * 1.6) * 0.06; // Oscilación base sutil
    const targetAngle = restAngle + (this.spidey.isHovered ? (this.mouse.x > this.width / 2 ? 0.08 : -0.08) : 0);

    const diff = targetAngle - this.spidey.angle;
    this.spidey.angleVel += diff * gravity * dt;
    this.spidey.angleVel *= Math.pow(0.88, dt * 60); // Damping elástico
    this.spidey.angle += this.spidey.angleVel * dt;

    // Avance de fotogramas suave a 22 FPS
    this.frameTimer += dt * 22;
    this.currentFrameIndex = Math.floor(this.frameTimer) % 77;

    // Rotación continua del radar
    this.radarAngle += 1.1 * dt;
  }

  draw() {
    const { ctx, offscreenBg } = this;
    if (!ctx) return;

    // 1. Fondo estático pre-cacheado
    if (offscreenBg.width > 0) {
      ctx.drawImage(offscreenBg, 0, 0);
    }

    // 2. Barrido del Radar
    this.drawRadarSweep();

    // 3. Nodos de Proyectos
    this.drawTrackerNodes();

    // 4. Ondas Spider-Sense
    this.drawSpiderSenseRipples();

    // 5. Spider-Man Colgando Boca Abajo
    this.drawHangingSpidey();
  }

  drawRadarSweep() {
    const { ctx, width, height, radarAngle, sweepCanvas } = this;
    if (!sweepCanvas || sweepCanvas.width === 0) return;

    const cx = width / 2;
    const cy = height * 0.52;
    const half = sweepCanvas.width / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(radarAngle);
    ctx.drawImage(sweepCanvas, -half, -half);
    ctx.restore();
  }

  drawTrackerNodes() {
    const { ctx, trackerNodes, radarAngle, width } = this;
    const cx = width / 2;
    const cy = this.height * 0.52;

    trackerNodes.forEach(node => {
      const angleToNode = Math.atan2(node.y - cy, node.x - cx);
      let diff = (radarAngle - angleToNode) % (Math.PI * 2);
      if (diff < 0) diff += Math.PI * 2;

      if (diff < 0.12) node.ping = 1.0;
      if (node.ping > 0) node.ping -= 0.015;

      const isHovered = this.hoveredNode === node;

      let pinImg = this.greenPin;
      if (node.type === "red") pinImg = this.redPin;
      if (node.type === "white") pinImg = this.whitePin;

      // Halo brillante al hacer hover
      if (isHovered) {
        ctx.strokeStyle = "#00f2fe";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Dibujar pin oficial
      if (pinImg && pinImg.complete && pinImg.naturalWidth > 0) {
        const pinSize = isHovered ? 22 : 17;
        ctx.drawImage(pinImg, node.x - pinSize / 2, node.y - pinSize / 2, pinSize, pinSize);
      }

      // Tipografía nítida
      ctx.font = isHovered ? "bold 10px 'Orbitron', sans-serif" : "8px 'JetBrains Mono', monospace";
      ctx.fillStyle = isHovered ? "#00f2fe" : "rgba(226, 241, 248, 0.85)";

      if (node.x >= cx) {
        ctx.textAlign = "left";
        ctx.fillText(node.name, node.x + 12, node.y + 3);
      } else {
        ctx.textAlign = "right";
        ctx.fillText(node.name, node.x - 12, node.y + 3);
      }
    });

    ctx.textAlign = "left";
  }

  drawSpiderSenseRipples() {
    const { ctx } = this;
    for (let i = this.spiderSenseRipples.length - 1; i >= 0; i--) {
      const rip = this.spiderSenseRipples[i];
      rip.radius += 4.0;
      rip.alpha -= 0.035;

      ctx.strokeStyle = `rgba(255, 23, 68, ${Math.max(rip.alpha, 0)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
      ctx.stroke();

      if (rip.alpha <= 0) {
        this.spiderSenseRipples.splice(i, 1);
      }
    }
  }

  drawHangingSpidey() {
    const { ctx, spidey, spideyFrames, framesReady, currentFrameIndex, renderW } = this;
    const sx = spidey.anchorX + Math.sin(spidey.angle) * spidey.length;
    const sy = spidey.anchorY + Math.cos(spidey.angle) * spidey.length;

    // Hilo de telaraña blanco recto que conecta exactamente con los pies
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(spidey.anchorX, spidey.anchorY);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    // Dibujar Spider-Man rotando desde el punto de sujeción (pies)
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(spidey.angle);

    if (framesReady && spideyFrames[currentFrameIndex]) {
      const frameImg = spideyFrames[currentFrameIndex];
      ctx.drawImage(frameImg, -renderW / 2, 0);
    }

    ctx.restore();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.spideyTracker = new SpideyTrackerConsole("spideyTrackerCanvas");
});
