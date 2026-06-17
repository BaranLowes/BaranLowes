/* =========================================================
   BaranLowes — Scroll Animasyonları
   Intersection Observer API ile performanslı scroll-triggered efektler
   ========================================================= */

class ScrollAnimations {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    // Reduced motion tercihine saygı
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Tüm elementleri görünür yap
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        el.classList.add('visible');
      });
      return;
    }

    this.createObserver();
    this.observeElements();
  }

  createObserver() {
    const options = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Bir kez tetiklendikten sonra gözlemeyi bırak
          this.observer.unobserve(entry.target);
        }
      });
    }, options);
  }

  observeElements() {
    const animatedElements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right'
    );

    animatedElements.forEach(el => {
      this.observer.observe(el);
    });
  }

  // Dinamik olarak eklenen elementleri gözlemle
  observe(element) {
    if (this.observer) {
      this.observer.observe(element);
    }
  }
}

/* =========================================================
   Skill Bar Animasyonları
   ========================================================= */
class SkillBarAnimator {
  constructor() {
    this.animated = false;
    this.init();
  }

  init() {
    const skillsSection = document.querySelector('.skills');
    if (!skillsSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated) {
          this.animateBars();
          this.animated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(skillsSection);
  }

  animateBars() {
    const bars = document.querySelectorAll('.skill-bar__fill');
    bars.forEach((bar, index) => {
      const targetWidth = bar.getAttribute('data-width');
      setTimeout(() => {
        bar.style.width = targetWidth + '%';
      }, index * 150);
    });
  }
}

// Başlat
document.addEventListener('DOMContentLoaded', () => {
  new ScrollAnimations();
  new SkillBarAnimator();
});
