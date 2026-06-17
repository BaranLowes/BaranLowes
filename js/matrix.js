/* =========================================================
   BaranLowes — Matrix Dijital Yağmur Efekti
   Canvas tabanlı, hafif, performans dostu arka plan animasyonu
   ========================================================= */

class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;

    this.ctx = this.canvas.getContext('2d');
    this.characters = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[]();:.';
    this.fontSize = 14;
    this.columns = 0;
    this.drops = [];
    this.animationId = null;
    this.isRunning = false;

    // Performans kontrolü — reduced motion tercihine saygı
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!this.prefersReducedMotion) {
      this.init();
      this.bindEvents();
    }
  }

  init() {
    this.resize();
    this.start();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.columns = Math.floor(this.canvas.width / this.fontSize);
    this.drops = new Array(this.columns).fill(1).map(() =>
      Math.random() * -this.canvas.height / this.fontSize
    );
  }

  draw() {
    // Yarı saydam siyah overlay — iz efekti
    this.ctx.fillStyle = 'rgba(26, 26, 29, 0.06)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = 'rgba(0, 229, 255, 0.35)';
    this.ctx.font = `${this.fontSize}px monospace`;

    for (let i = 0; i < this.drops.length; i++) {
      const char = this.characters.charAt(
        Math.floor(Math.random() * this.characters.length)
      );

      const x = i * this.fontSize;
      const y = this.drops[i] * this.fontSize;

      // Parlak baş karakter
      if (Math.random() > 0.97) {
        this.ctx.fillStyle = 'rgba(0, 229, 255, 0.7)';
      } else {
        this.ctx.fillStyle = 'rgba(0, 229, 255, 0.2)';
      }

      this.ctx.fillText(char, x, y);

      // Sütun sonuna ulaşınca veya rastgele başa dön
      if (y > this.canvas.height && Math.random() > 0.985) {
        this.drops[i] = 0;
      }

      this.drops[i] += 0.5; // Yavaş düşüş hızı
    }

    this.animationId = requestAnimationFrame(() => this.draw());
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.draw();
  }

  stop() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    this.isRunning = false;
  }

  bindEvents() {
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => this.resize(), 200);
    });

    // Tab görünürlük — performans optimizasyonu
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    });
  }
}

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
  new MatrixRain('matrix-canvas');
});
