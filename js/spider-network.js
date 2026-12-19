/**
 * SPIDER_WEB NEURAL NETWORK (Ultra-Lightweight 60 FPS)
 * Red de telarañas interactiva de ultra bajo consumo
 */
class SpiderNetworkBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext("2d");

    this.points = [];
    this.pulses = [];
    this.webShots = [];
    this.mouse = { x: -1000, y: -1000, radius: 120, radiusSq: 14400 };

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener("resize", () => this.resize());

    window.addEventListener("mousemove", (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
      this.mouse.x = -1000;
      this.mouse.y = -1000;
    });

    window.addEventListener("click", (e) => {
      this.shootWebBurst(e.clientX, e.clientY);
    });

    this.generatePoints();
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    if (this.points.length === 0) {
      this.generatePoints();
    }
  }

  generatePoints() {
    this.points = [];
    const numPoints = Math.min(Math.max(Math.floor((this.width * this.height) / 45000), 18), 24);

    for (let i = 0; i < numPoints; i++) {
      this.points.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: 1.8,
        isRed: Math.random() < 0.3
      });
    }
  }

  shootWebBurst(targetX, targetY) {
    const burstCount = 4;
    for (let i = 0; i < burstCount; i++) {
      const p = this.points[Math.floor(Math.random() * this.points.length)];
      if (p) {
        this.webShots.push({
          startX: p.x,
          startY: p.y,
          targetX: targetX + (Math.random() - 0.5) * 30,
          targetY: targetY + (Math.random() - 0.5) * 30,
          progress: 0,
          life: 1.0,
          color: Math.random() < 0.5 ? "rgba(255, 23, 68, " : "rgba(0, 210, 255, "
        });
      }
    }

    this.pulses.push({
      x: targetX,
      y: targetY,
      radius: 4,
      alpha: 0.9
    });
  }

  animate() {
    this.draw();
    requestAnimationFrame(() => this.animate());
  }

  draw() {
    const { ctx, width, height, points, mouse } = this;
    if (!ctx) return;

    ctx.clearRect(0, 0, width, height);

    const maxDist = 140;
    const maxDistSq = 19600;
    const pLen = points.length;

    // 1. Movimiento de partículas
    for (let i = 0; i < pLen; i++) {
      const p = points[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx = -p.vx;
      if (p.y < 0 || p.y > height) p.vy = -p.vy;

      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const distSq = dx * dx + dy * dy;

      if (distSq < mouse.radiusSq && distSq > 0.1) {
        const dist = Math.sqrt(distSq);
        const force = (1 - dist / mouse.radius) * 12;
        p.x -= (dx / dist) * force * 0.25;
        p.y -= (dy / dist) * force * 0.25;
      }
    }

    // 2. Líneas de seda
    for (let i = 0; i < pLen; i++) {
      const p = points[i];

      ctx.fillStyle = p.isRed ? "rgba(255, 23, 68, 0.8)" : "rgba(0, 210, 255, 0.8)";
      ctx.fillRect(p.x - 1, p.y - 1, 2.5, 2.5);

      for (let j = i + 1; j < pLen; j++) {
        const p2 = points[j];
        const distX = p.x - p2.x;
        const distY = p.y - p2.y;
        const distanceSq = distX * distX + distY * distY;

        if (distanceSq < maxDistSq) {
          const alpha = (1 - distanceSq / maxDistSq) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = p.isRed || p2.isRed
            ? `rgba(255, 23, 68, ${alpha})`
            : `rgba(0, 210, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Hilo hacia el mouse
      const mdx = mouse.x - p.x;
      const mdy = mouse.y - p.y;
      const mDistSq = mdx * mdx + mdy * mdy;
      if (mDistSq < mouse.radiusSq) {
        const mAlpha = (1 - mDistSq / mouse.radiusSq) * 0.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = p.isRed ? `rgba(255, 23, 68, ${mAlpha})` : `rgba(0, 210, 255, ${mAlpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    // 3. Disparos
    for (let k = this.webShots.length - 1; k >= 0; k--) {
      const shot = this.webShots[k];
      shot.progress += 0.2;
      shot.life -= 0.04;

      const currentX = shot.startX + (shot.targetX - shot.startX) * Math.min(shot.progress, 1);
      const currentY = shot.startY + (shot.targetY - shot.startY) * Math.min(shot.progress, 1);

      ctx.beginPath();
      ctx.moveTo(shot.startX, shot.startY);
      ctx.lineTo(currentX, currentY);
      ctx.strokeStyle = `${shot.color}${Math.max(shot.life, 0)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (shot.life <= 0) {
        this.webShots.splice(k, 1);
      }
    }

    // 4. Pulso
    for (let m = this.pulses.length - 1; m >= 0; m--) {
      const pulse = this.pulses[m];
      pulse.radius += 5.5;
      pulse.alpha -= 0.04;

      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 23, 68, ${Math.max(pulse.alpha, 0)})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      if (pulse.alpha <= 0) {
        this.pulses.splice(m, 1);
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  window.spiderNetwork = new SpiderNetworkBackground("spiderBgCanvas");
});
