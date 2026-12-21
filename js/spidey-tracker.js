/**
 * PROYECTOS SPIDEY // SPIDEY TRACKER CONSOLE
 * - Pines pulsantes limpios sin etiquetas de texto superpuestas dentro del canvas
 * - Tooltip HTML dinámico clampeado dentro del contenedor (hover / focus / tap)
 * - Acción directa para abrir el Case Study Drawer del proyecto
 */
class SpideyTrackerConsole {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");
    this.frameEl = this.canvas.parentElement;

    // Canvases Offscreen para máximo rendimiento
    this.offscreenBg = document.createElement("canvas");
    this.offscreenCtx = this.offscreenBg.getContext("2d");

    this.sweepCanvas = document.createElement("canvas");
    this.sweepCtx = this.sweepCanvas.getContext("2d");

    this.spideyFrames = [];
    this.framesReady = false;

    this.amazingSpiderLogo = new Image();
    this.amazingSpiderLogo.src = "assets/spidey/amazing_spiderman_logo.png";
    this.amazingSpiderLogo.onload = () => this.cacheStaticBackground();

    this.spideyWebSprite = new Image();
    this.spideyWebSprite.src = "assets/spidey/preloader/SpiderMan_web.png";
    this.spideyWebSprite.onload = () => this.preSliceSpideyFrames();

    this.redPin = new Image();
    this.redPin.src = "assets/spidey/ui/map/red_pin.png";
    this.greenPin = new Image();
    this.greenPin.src = "assets/spidey/ui/map/green_pin.png";
    this.whitePin = new Image();
    this.whitePin.src = "assets/spidey/ui/map/white_pin.png";

    this.pinTypes = ["green", "red", "white"];

    this.lastTime = performance.now();
    this.time = 0;
    this.frameTimer = 0;
    this.currentFrameIndex = 0;

    this.spidey = {
      anchorX: 0,
      anchorY: 0,
      length: 96,
      angle: 0,
      angleVel: 0,
      isHovered: false
    };

    this.radarAngle = 0;
    this.trackerNodes = [];
    this.activeNode = null;
    this.spiderSenseRipples = [];

    this.projectCatalog =
      typeof PROJECTS_DATA !== "undefined" && Array.isArray(PROJECTS_DATA)
        ? PROJECTS_DATA.map((p) => ({
            id: p.id,
            name: p.title,
            tag: (p.techStack || []).slice(0, 3).join(" / "),
            status: p.environment || p.status,
            isFlagship: Boolean(p.caseStudy)
          }))
        : [];

    this.setupOverlayElements();
    this.init();
  }

  setupOverlayElements() {
    if (!this.frameEl) return;

    // Contenedor de botones hotspot accesibles (hover/focus/tap)
    this.hotspotLayer = document.createElement("div");
    this.hotspotLayer.className = "radar-hotspot-layer";
    this.frameEl.appendChild(this.hotspotLayer);

    // Tooltip HTML dinámico clampeado
    this.tooltipEl = document.createElement("div");
    this.tooltipEl.className = "radar-tooltip";
    this.tooltipEl.setAttribute("role", "status");
    this.tooltipEl.setAttribute("aria-live", "polite");
    this.tooltipEl.innerHTML = `
      <div class="radar-tooltip-top">
        <span class="radar-tooltip-status" id="radarTipStatus"></span>
        <span class="radar-tooltip-badge" id="radarTipFlag" style="display:none;">CASO</span>
      </div>
      <div class="radar-tooltip-title" id="radarTipTitle"></div>
      <div class="radar-tooltip-stack" id="radarTipStack"></div>
      <button type="button" class="radar-tooltip-action" id="radarTipOpenBtn">
        Ver caso / arquitectura ↗
      </button>
    `;
    this.frameEl.appendChild(this.tooltipEl);

    this.tipTitle = this.tooltipEl.querySelector("#radarTipTitle");
    this.tipStack = this.tooltipEl.querySelector("#radarTipStack");
    this.tipStatus = this.tooltipEl.querySelector("#radarTipStatus");
    this.tipFlag = this.tooltipEl.querySelector("#radarTipFlag");
    this.tipBtn = this.tooltipEl.querySelector("#radarTipOpenBtn");

    this.tipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (this.activeNode && window.openProjectModal) {
        if (window.hudAudio) window.hudAudio.playClick();
        window.openProjectModal(this.activeNode.id);
      }
    });

    this.tooltipEl.addEventListener("mouseenter", () => {
      this.isPointerInTooltip = true;
    });
    this.tooltipEl.addEventListener("mouseleave", () => {
      this.isPointerInTooltip = false;
      this.hideTooltip();
    });
  }

  init() {
    this.resize();
    this.randomizeProjectPositions();

    window.addEventListener("resize", () => {
      this.resize();
      this.cacheStaticBackground();
      this.cacheRadarSweep();
      this.randomizeProjectPositions();
      this.hideTooltip();
    });

    this.canvas.addEventListener("click", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      this.hideTooltip();
      if (window.hudAudio) window.hudAudio.playThwip();
      this.triggerSpiderSense(clickX, clickY);
      this.spidey.angleVel += clickX > this.width / 2 ? 0.35 : -0.35;
    });

    window.randomizeTrackerRadar = () => {
      this.randomizeProjectPositions();
      this.hideTooltip();
      this.triggerSpiderSense(this.width / 2, this.height * 0.52);
      if (window.hudAudio) window.hudAudio.playThwip();
    };

    this.animate();
  }

  preSliceSpideyFrames() {
    const totalFrames = 77;
    const fw = 82;
    const fh = 124;
    const renderW = 40;
    const renderH = Math.round((fh / fw) * renderW);

    this.spideyFrames = [];
    for (let i = 0; i < totalFrames; i++) {
      const frameCanvas = document.createElement("canvas");
      frameCanvas.width = renderW;
      frameCanvas.height = renderH;
      const fCtx = frameCanvas.getContext("2d");
      fCtx.imageSmoothingEnabled = false;
      fCtx.drawImage(this.spideyWebSprite, i * fw, 0, fw, fh, 0, 0, renderW, renderH);
      this.spideyFrames.push(frameCanvas);
    }
    this.renderW = renderW;
    this.renderH = renderH;
    this.framesReady = true;
  }

  cacheRadarSweep() {
    const maxR = Math.min(this.width, this.height) * 0.43;
    const size = Math.round(maxR * 2 + 10);
    this.sweepCanvas.width = size;
    this.sweepCanvas.height = size;

    const sCtx = this.sweepCtx;
    sCtx.clearRect(0, 0, size, size);
    const cx = size / 2;
    const cy = size / 2;

    const sweepGrad = sCtx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
    sweepGrad.addColorStop(0, "rgba(255, 23, 68, 0.25)");
    sweepGrad.addColorStop(0.55, "rgba(0, 210, 255, 0.11)");
    sweepGrad.addColorStop(1, "rgba(0, 210, 255, 0)");

    sCtx.fillStyle = sweepGrad;
    sCtx.beginPath();
    sCtx.moveTo(cx, cy);
    sCtx.arc(cx, cy, maxR, -Math.PI * 0.35, 0);
    sCtx.closePath();
    sCtx.fill();
  }

  randomizeProjectPositions() {
    const total = this.projectCatalog.length;
    if (!total || !this.width || !this.height) return;

    const shuffled = [...this.projectCatalog].sort(() => Math.random() - 0.5);
    const cx = this.width / 2;
    const cy = this.height * 0.54;
    const maxR = Math.min(this.width, this.height) * 0.4;
    const pad = 28;

    this.trackerNodes = shuffled.map((proj, i) => {
      // Distribución en anillo evitando el corredor superior central donde cuelga Spider-Man
      const goldenAngle = (i / total) * Math.PI * 1.68 - Math.PI * 0.34;
      const layer = i % 3 === 0 ? 0.52 : i % 3 === 1 ? 0.78 : 0.96;

      let nx = cx + Math.cos(goldenAngle) * (maxR * layer);
      let ny = cy + Math.sin(goldenAngle) * (maxR * layer);

      // Zona de exclusión de Spider-Man
      if (nx > cx - 44 && nx < cx + 44 && ny < cy + 8) {
        ny = cy + 36 + (i % 3) * 20;
      }

      nx = Math.max(pad, Math.min(this.width - pad, nx));
      ny = Math.max(pad + 18, Math.min(this.height - pad, ny));

      return {
        ...proj,
        type: proj.isFlagship ? "red" : this.pinTypes[i % this.pinTypes.length],
        x: Math.round(nx),
        y: Math.round(ny),
        phase: i * 0.7,
        ping: 0
      };
    });

    // Separación anti-colisión
    const minDist = 38;
    for (let pass = 0; pass < 24; pass++) {
      for (let i = 0; i < this.trackerNodes.length; i++) {
        for (let j = i + 1; j < this.trackerNodes.length; j++) {
          const a = this.trackerNodes[i];
          const b = this.trackerNodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < minDist && dist > 0.01) {
            const push = (minDist - dist) * 0.5;
            const ux = dx / dist;
            const uy = dy / dist;
            a.x = Math.max(pad, Math.min(this.width - pad, a.x - ux * push));
            a.y = Math.max(pad + 18, Math.min(this.height - pad, a.y - uy * push));
            b.x = Math.max(pad, Math.min(this.width - pad, b.x + ux * push));
            b.y = Math.max(pad + 18, Math.min(this.height - pad, b.y + uy * push));
          }
        }
      }
    }

    this.renderHotspots();
  }

  renderHotspots() {
    if (!this.hotspotLayer) return;
    this.hotspotLayer.innerHTML = "";

    this.trackerNodes.forEach((node) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "radar-pin-hotspot";
      btn.style.left = `${node.x}px`;
      btn.style.top = `${node.y}px`;
      btn.setAttribute("aria-label", `${node.name} (${node.tag})`);

      btn.addEventListener("mouseenter", () => this.showTooltip(node));
      btn.addEventListener("focus", () => {
        clearTimeout(this._hideTimer);
        this.showTooltip(node);
      });
      btn.addEventListener("mouseleave", () => {
        clearTimeout(this._hideTimer);
        this._hideTimer = setTimeout(() => {
          if (!this.isPointerInTooltip && document.activeElement !== btn) {
            this.hideTooltip();
          }
        }, 90);
      });
      btn.addEventListener("blur", () => {
        clearTimeout(this._hideTimer);
        this._hideTimer = setTimeout(() => {
          const active = document.activeElement;
          const stillOnHotspot = active && active.classList && active.classList.contains("radar-pin-hotspot");
          if (!this.isPointerInTooltip && !stillOnHotspot) this.hideTooltip();
        }, 120);
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.activeNode && this.activeNode.id === node.id && this.lastTappedId === node.id && window.openProjectModal) {
          this.lastTappedId = null;
          if (window.hudAudio) window.hudAudio.playClick();
          window.openProjectModal(node.id);
        } else {
          this.lastTappedId = node.id;
          this.showTooltip(node);
          node.ping = 1.0;
          if (window.hudAudio) window.hudAudio.playHover();
        }
      });

      this.hotspotLayer.appendChild(btn);
    });
  }

  showTooltip(node) {
    if (!this.tooltipEl || !node) return;
    this.activeNode = node;
    node.ping = 1.0;

    this.tipTitle.textContent = node.name;
    this.tipStack.textContent = node.tag;
    this.tipStatus.textContent = node.status;
    this.tipFlag.style.display = node.isFlagship ? "inline-flex" : "none";
    const isEn = window.i18n && window.i18n.currentLang === "en";
    this.tipFlag.textContent = isEn ? "CASE" : "CASO";
    this.tipBtn.textContent = isEn ? "View case / architecture ↗" : "Ver caso / arquitectura ↗";

    this.tooltipEl.classList.add("visible");

    // Clampear tooltip dentro de los bordes del contenedor
    const frameW = this.width || this.frameEl.clientWidth;
    const frameH = this.height || this.frameEl.clientHeight;
    const tipW = this.tooltipEl.offsetWidth || 210;
    const tipH = this.tooltipEl.offsetHeight || 96;
    const margin = 10;

    let left = node.x - tipW / 2;
    left = Math.max(margin, Math.min(frameW - tipW - margin, left));

    let top = node.y - tipH - 16;
    if (top < margin) {
      top = Math.min(frameH - tipH - margin, node.y + 18);
    }

    this.tooltipEl.style.left = `${Math.round(left)}px`;
    this.tooltipEl.style.top = `${Math.round(top)}px`;
  }

  hideTooltip() {
    if (!this.tooltipEl) return;
    this.activeNode = null;
    this.tooltipEl.classList.remove("visible");
  }

  resize() {
    if (!this.canvas || !this.frameEl) return;
    const width = this.frameEl.clientWidth || 340;
    const height = Math.min(Math.max(width * 0.92, 320), 420);

    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;

    this.spidey.anchorX = width / 2;
    this.spidey.anchorY = 0;
    this.spidey.length = height * 0.31;

    this.cacheStaticBackground();
    this.cacheRadarSweep();
  }

  cacheStaticBackground() {
    const { width, height, offscreenBg, offscreenCtx } = this;
    if (!width || !height) return;

    offscreenBg.width = width;
    offscreenBg.height = height;

    const cx = width / 2;
    const cy = height * 0.54;

    const bgGrad = offscreenCtx.createRadialGradient(cx, cy, 10, cx, cy, width * 0.72);
    bgGrad.addColorStop(0, "#1c2635");
    bgGrad.addColorStop(0.6, "#101824");
    bgGrad.addColorStop(1, "#070c14");
    offscreenCtx.fillStyle = bgGrad;
    offscreenCtx.fillRect(0, 0, width, height);

    offscreenCtx.strokeStyle = "rgba(150, 224, 247, 0.045)";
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

    if (this.amazingSpiderLogo && this.amazingSpiderLogo.complete && this.amazingSpiderLogo.naturalWidth > 0) {
      offscreenCtx.save();
      const targetScale = (height * 0.74) / 679;
      const logoW = 300 * targetScale;
      const logoH = 679 * targetScale;
      offscreenCtx.globalAlpha = 0.2;
      offscreenCtx.drawImage(this.amazingSpiderLogo, cx - 150 * targetScale, cy - 230 * targetScale, logoW, logoH);
      offscreenCtx.restore();
    }

    const maxR = Math.min(width, height) * 0.43;
    offscreenCtx.strokeStyle = "rgba(0, 210, 255, 0.16)";
    offscreenCtx.lineWidth = 1;
    [0.34, 0.66, 0.96].forEach((r) => {
      offscreenCtx.beginPath();
      offscreenCtx.arc(cx, cy, maxR * r, 0, Math.PI * 2);
      offscreenCtx.stroke();
    });
  }

  triggerSpiderSense(originX, originY) {
    this.spiderSenseRipples.push({
      x: originX !== undefined ? originX : this.width / 2,
      y: originY !== undefined ? originY : this.height * 0.54,
      radius: 8,
      alpha: 1.0
    });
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

    const restAngle = Math.sin(this.time * 1.5) * 0.055;
    const diff = restAngle - this.spidey.angle;
    this.spidey.angleVel += diff * 8.0 * dt;
    this.spidey.angleVel *= Math.pow(0.88, dt * 60);
    this.spidey.angle += this.spidey.angleVel * dt;

    this.frameTimer += dt * 22;
    this.currentFrameIndex = Math.floor(this.frameTimer) % 77;
    this.radarAngle += 1.0 * dt;
  }

  draw() {
    const { ctx, offscreenBg } = this;
    if (!ctx) return;

    if (offscreenBg.width > 0) ctx.drawImage(offscreenBg, 0, 0);
    this.drawRadarSweep();
    this.drawTrackerNodes();
    this.drawSpiderSenseRipples();
    this.drawHangingSpidey();
  }

  drawRadarSweep() {
    const { ctx, width, height, radarAngle, sweepCanvas } = this;
    if (!sweepCanvas || sweepCanvas.width === 0) return;

    ctx.save();
    ctx.translate(width / 2, height * 0.54);
    ctx.rotate(radarAngle);
    ctx.drawImage(sweepCanvas, -sweepCanvas.width / 2, -sweepCanvas.height / 2);
    ctx.restore();
  }

  drawTrackerNodes() {
    const { ctx, trackerNodes, radarAngle, width, height, time } = this;
    const cx = width / 2;
    const cy = height * 0.54;

    trackerNodes.forEach((node) => {
      const angleToNode = Math.atan2(node.y - cy, node.x - cx);
      let diff = (radarAngle - angleToNode) % (Math.PI * 2);
      if (diff < 0) diff += Math.PI * 2;
      if (diff < 0.12) node.ping = 1.0;
      if (node.ping > 0) node.ping = Math.max(0, node.ping - 0.015);

      const isActive = this.activeNode && this.activeNode.id === node.id;
      const pulse = 0.5 + 0.5 * Math.sin(time * 3 + node.phase);

      // Onda pulsante limpia alrededor del pin (sin texto superpuesto)
      const baseColor = node.isFlagship ? "255, 23, 68" : "0, 210, 255";
      const ringRadius = isActive ? 16 : 9 + pulse * 6 + node.ping * 6;
      ctx.strokeStyle = `rgba(${baseColor}, ${isActive ? 0.95 : 0.25 + node.ping * 0.45})`;
      ctx.lineWidth = isActive ? 2 : 1.2;
      ctx.beginPath();
      ctx.arc(node.x, node.y, ringRadius, 0, Math.PI * 2);
      ctx.stroke();

      let pinImg = this.greenPin;
      if (node.type === "red") pinImg = this.redPin;
      if (node.type === "white") pinImg = this.whitePin;

      if (pinImg && pinImg.complete && pinImg.naturalWidth > 0) {
        const pinSize = isActive ? 22 : node.isFlagship ? 19 : 16;
        ctx.drawImage(pinImg, node.x - pinSize / 2, node.y - pinSize / 2, pinSize, pinSize);
      } else {
        ctx.fillStyle = node.isFlagship ? "#ff1744" : "#00f2fe";
        ctx.beginPath();
        ctx.arc(node.x, node.y, isActive ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  drawSpiderSenseRipples() {
    const { ctx } = this;
    for (let i = this.spiderSenseRipples.length - 1; i >= 0; i--) {
      const rip = this.spiderSenseRipples[i];
      rip.radius += 3.8;
      rip.alpha -= 0.035;
      ctx.strokeStyle = `rgba(255, 23, 68, ${Math.max(rip.alpha, 0)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
      ctx.stroke();
      if (rip.alpha <= 0) this.spiderSenseRipples.splice(i, 1);
    }
  }

  drawHangingSpidey() {
    const { ctx, spidey, spideyFrames, framesReady, currentFrameIndex, renderW } = this;
    const sx = spidey.anchorX + Math.sin(spidey.angle) * spidey.length;
    const sy = spidey.anchorY + Math.cos(spidey.angle) * spidey.length;

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(spidey.anchorX, spidey.anchorY);
    ctx.lineTo(sx, sy);
    ctx.stroke();

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(spidey.angle);
    if (framesReady && spideyFrames[currentFrameIndex]) {
      ctx.drawImage(spideyFrames[currentFrameIndex], -renderW / 2, 0);
    }
    ctx.restore();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.spideyTracker = new SpideyTrackerConsole("spideyTrackerCanvas");
});
