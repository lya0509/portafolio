/**
 * SPIDER_CORE // SUIT HUD & WEB-SHOOTER RADAR CANVAS
 * 100% Estilo Spider-Man: Retícula de telaraña, emblema de Spidey y biosensores de Spider-Sense.
 */
class HudRadarCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    this.angle = 0;
    this.ringAngle1 = 0;
    this.ringAngle2 = 0;
    this.ringAngle3 = 0;
    this.pulse = 0;
    this.pulseDir = 1;
    this.mouseX = 0;
    this.mouseY = 0;
    this.isHovered = false;

    // Nodos de sensores del traje de Spider-Man
    this.nodes = [
      { r: 0.35, theta: 0.8, size: 3.5, label: "WEB_SHOOTER", pulse: 0, isRed: true },
      { r: 0.55, theta: 2.1, size: 2.5, label: "SPIDER_SENSE", pulse: 0, isRed: true },
      { r: 0.72, theta: 3.9, size: 3.0, label: "THWIP_GATE", pulse: 0, isRed: false },
      { r: 0.45, theta: 5.2, size: 2.8, label: "SUIT_CORE", pulse: 0, isRed: true },
      { r: 0.82, theta: 1.4, size: 2.2, label: "FLUID_LVL", pulse: 0, isRed: false }
    ];

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener("resize", () => this.resize());

    this.canvas.addEventListener("mousemove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = e.clientX - rect.left;
      this.mouseY = e.clientY - rect.top;
      this.isHovered = true;
    });

    this.canvas.addEventListener("mouseleave", () => {
      this.isHovered = false;
    });

    this.canvas.addEventListener("click", () => {
      if (window.hudAudio) window.hudAudio.playThwip();
      this.triggerShockwave();
    });

    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    const size = Math.min(parent.clientWidth || 360, 420);
    const dpr = window.devicePixelRatio || 1;
    
    this.width = size;
    this.height = size;
    this.canvas.width = size * dpr;
    this.canvas.height = size * dpr;
    this.canvas.style.width = `${size}px`;
    this.canvas.style.height = `${size}px`;
    this.ctx.scale(dpr, dpr);

    this.cx = size / 2;
    this.cy = size / 2;
    this.radius = size * 0.44;
  }

  triggerShockwave() {
    this.shockwaveRadius = 10;
    this.shockwaveAlpha = 0.95;
  }

  animate() {
    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  draw() {
    const { ctx, width, height, cx, cy, radius } = this;
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    // Actualizar rotaciones
    this.angle += 0.025;
    this.ringAngle1 += 0.006;
    this.ringAngle2 -= 0.009;
    this.ringAngle3 += 0.004;

    // Pulso del Spider-Sense
    this.pulse += 0.035 * this.pulseDir;
    if (this.pulse > 1) { this.pulse = 1; this.pulseDir = -1; }
    if (this.pulse < 0) { this.pulse = 0; this.pulseDir = 1; }

    // 1. Resplandor de fondo arácnido (Rojo Spider-Man y Azul Eléctrico)
    const bgGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, radius);
    bgGrad.addColorStop(0, "rgba(255, 0, 51, 0.12)");
    bgGrad.addColorStop(0.45, "rgba(0, 153, 255, 0.08)");
    bgGrad.addColorStop(1, "rgba(5, 10, 20, 0)");
    ctx.fillStyle = bgGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // 2. Ejes radiales de Telaraña (8 hilos principales del traje)
    const numSpokes = 8;
    ctx.strokeStyle = "rgba(0, 210, 255, 0.35)";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < numSpokes; i++) {
      const spkAngle = (i / numSpokes) * Math.PI * 2 + this.ringAngle1;
      const sx = cx + Math.cos(spkAngle) * radius;
      const sy = cy + Math.sin(spkAngle) * radius;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(sx, sy);
      ctx.stroke();
    }

    // 3. Anillos espirales poligonales de telaraña (Spidey Web Pattern)
    const webLevels = [0.22, 0.42, 0.65, 0.85, 1.0];
    webLevels.forEach((lvl, idx) => {
      const curR = radius * lvl;
      ctx.beginPath();
      ctx.strokeStyle = idx % 2 === 0 ? "rgba(255, 23, 68, 0.4)" : "rgba(0, 210, 255, 0.35)";
      ctx.lineWidth = 1.2;

      for (let i = 0; i <= numSpokes; i++) {
        const a = (i / numSpokes) * Math.PI * 2 + this.ringAngle1;
        const px = cx + Math.cos(a) * curR;
        const py = cy + Math.sin(a) * curR;
        if (i === 0) {
          ctx.moveTo(px, py);
        } else {
          // Curva cóncava suave hacia adentro simulando telaraña
          const prevA = ((i - 1) / numSpokes) * Math.PI * 2 + this.ringAngle1;
          const midA = (a + prevA) / 2;
          const midR = curR * 0.93;
          const mx = cx + Math.cos(midA) * midR;
          const my = cy + Math.sin(midA) * midR;
          ctx.quadraticCurveTo(mx, my, px, py);
        }
      }
      ctx.stroke();
    });

    // 4. Marcas de telemetría del traje
    const numTicks = 36;
    for (let i = 0; i < numTicks; i++) {
      const a = (i / numTicks) * Math.PI * 2 + this.ringAngle2;
      const isMajor = i % 9 === 0;
      const tickLen = isMajor ? 9 : 4;
      const x1 = cx + Math.cos(a) * (radius - tickLen);
      const y1 = cy + Math.sin(a) * (radius - tickLen);
      const x2 = cx + Math.cos(a) * radius;
      const y2 = cy + Math.sin(a) * radius;

      ctx.strokeStyle = isMajor ? "rgba(255, 23, 68, 0.95)" : "rgba(0, 210, 255, 0.35)";
      ctx.lineWidth = isMajor ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    // 5. Barrido del Radar con estela de seda arácnida
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.angle);

    const sweepAngle = Math.PI * 0.35;
    const sweepGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    sweepGrad.addColorStop(0, "rgba(255, 23, 68, 0.35)");
    sweepGrad.addColorStop(0.5, "rgba(0, 210, 255, 0.2)");
    sweepGrad.addColorStop(1, "rgba(255, 23, 68, 0)");

    ctx.fillStyle = sweepGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, -sweepAngle, 0);
    ctx.closePath();
    ctx.fill();

    // Línea de rayo frontal
    ctx.strokeStyle = "#ff1744";
    ctx.lineWidth = 2;
    ctx.shadowColor = "#ff1744";
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius, 0);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();

    // 6. EMBLEMA DE SPIDER-MAN EN EL PECHO DEL TRAJE (100% SPIDEY)
    this.drawSpiderEmblem(cx, cy, 23 + this.pulse * 2.5);

    // 7. Nodos de Telemetría
    this.nodes.forEach((node) => {
      const nodeR = radius * node.r;
      const nx = cx + Math.cos(node.theta) * nodeR;
      const ny = cy + Math.sin(node.theta) * nodeR;

      let angleDiff = (this.angle - node.theta) % (Math.PI * 2);
      if (angleDiff < 0) angleDiff += Math.PI * 2;

      if (angleDiff < 0.15) {
        node.pulse = 1.0;
      }
      if (node.pulse > 0) {
        node.pulse -= 0.02;
        if (node.pulse < 0) node.pulse = 0;
      }

      const color = node.isRed ? "#ff1744" : "#00d2ff";
      ctx.shadowColor = color;
      ctx.shadowBlur = node.pulse * 12;
      ctx.fillStyle = node.pulse > 0.2 ? "#ffffff" : color;
      ctx.beginPath();
      ctx.arc(nx, ny, node.size + (node.pulse * 2), 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      if (node.pulse > 0.1) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(nx, ny, (1 - node.pulse) * 16 + node.size, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.font = "9px 'JetBrains Mono', monospace";
      ctx.fillStyle = node.isRed ? "rgba(255, 23, 68, 0.9)" : "rgba(0, 210, 255, 0.85)";
      ctx.fillText(node.label, nx + 6, ny - 4);
    });

    // 8. Onda de choque Spider-Sense
    if (this.shockwaveRadius) {
      ctx.strokeStyle = `rgba(255, 23, 68, ${this.shockwaveAlpha})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, this.shockwaveRadius, 0, Math.PI * 2);
      ctx.stroke();

      this.shockwaveRadius += 5.0;
      this.shockwaveAlpha -= 0.025;
      if (this.shockwaveAlpha <= 0) {
        this.shockwaveRadius = null;
      }
    }

    // 9. Telemetría HUD en esquinas
    ctx.font = "10px 'Orbitron', sans-serif";
    ctx.fillStyle = "#ff1744";
    ctx.fillText("SPIDER_SENSE: 100%", 12, 18);
    ctx.fillStyle = "#00d2ff";
    ctx.fillText("WEB_FLUID: 98%", 12, height - 12);
    ctx.textAlign = "right";
    ctx.fillStyle = "#ff1744";
    ctx.fillText("THWIP_READY: YES", width - 12, 18);
    ctx.fillStyle = "#00d2ff";
    ctx.fillText("SUIT_HUD: ONLINE", width - 12, height - 12);
    ctx.textAlign = "left";
  }

  // Renderiza el emblema vectorial de araña clásico Spider-Man
  drawSpiderEmblem(x, y, scale) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(x, y);

    // Resplandor del núcleo arácnido
    const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, scale * 1.6);
    grad.addColorStop(0, "rgba(255, 23, 68, 0.95)");
    grad.addColorStop(0.45, "rgba(0, 153, 255, 0.85)");
    grad.addColorStop(1, "rgba(255, 23, 68, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, scale * 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Cuerpo de la araña
    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "#ff1744";
    ctx.shadowBlur = 12;

    // Cabeza
    ctx.beginPath();
    ctx.ellipse(0, -scale * 0.35, scale * 0.15, scale * 0.19, 0, 0, Math.PI * 2);
    ctx.fill();

    // Abdomen
    ctx.beginPath();
    ctx.ellipse(0, scale * 0.15, scale * 0.19, scale * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();

    // Patas estilizadas de Spider-Man (4 superiores, 4 inferiores)
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;

    const legDraw = (x1, y1, x2, y2, x3, y3) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.stroke();
    };

    // Patas izquierdas
    legDraw(-scale*0.1, -scale*0.2, -scale*0.65, -scale*0.65, -scale*0.85, -scale*0.35);
    legDraw(-scale*0.12, -scale*0.1, -scale*0.8, -scale*0.35, -scale*0.95, -0.05);
    legDraw(-scale*0.12, scale*0.1, -scale*0.75, scale*0.4, -scale*0.9, scale*0.75);
    legDraw(-scale*0.1, scale*0.25, -scale*0.55, scale*0.8, -scale*0.7, scale*1.15);

    // Patas derechas
    legDraw(scale*0.1, -scale*0.2, scale*0.65, -scale*0.65, scale*0.85, -scale*0.35);
    legDraw(scale*0.12, -scale*0.1, scale*0.8, -scale*0.35, scale*0.95, -0.05);
    legDraw(scale*0.12, scale*0.1, scale*0.75, scale*0.4, scale*0.9, scale*0.75);
    legDraw(scale*0.1, scale*0.25, scale*0.55, scale*0.8, scale*0.7, scale*1.15);

    ctx.shadowBlur = 0;
    ctx.restore();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.hudRadar = new HudRadarCanvas("hologramCanvas");
});
