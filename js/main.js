/* =========================================================
   BaranLowes — Ana JavaScript Modülü
   Navigasyon, Typing Efekti, Dinamik Render, Form Validasyonu
   ========================================================= */

// =========================================================
// 1. NAVBAR
// =========================================================
class Navbar {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.toggle = document.getElementById('navbar-toggle');
    this.menu = document.getElementById('navbar-menu');
    this.links = document.querySelectorAll('.navbar__link');
    this.sections = document.querySelectorAll('section[id]');

    this.init();
  }

  init() {
    // Scroll ile arka plan
    window.addEventListener('scroll', () => this.handleScroll());

    // Hamburger menü
    if (this.toggle) {
      this.toggle.addEventListener('click', () => this.toggleMenu());
    }

    // Link tıklama — mobil menüyü kapat
    this.links.forEach(link => {
      link.addEventListener('click', () => {
        this.closeMenu();
      });
    });

    // Dışarı tıklama — menüyü kapat
    document.addEventListener('click', (e) => {
      if (!this.menu.contains(e.target) && !this.toggle.contains(e.target)) {
        this.closeMenu();
      }
    });
  }

  handleScroll() {
    if (window.scrollY > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }

    this.highlightActiveSection();
  }

  highlightActiveSection() {
    const scrollPos = window.scrollY + 120;

    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        this.links.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  toggleMenu() {
    this.toggle.classList.toggle('active');
    this.menu.classList.toggle('open');
    document.body.style.overflow = this.menu.classList.contains('open') ? 'hidden' : '';
  }

  closeMenu() {
    this.toggle.classList.remove('active');
    this.menu.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// =========================================================
// 2. TYPING EFEKTİ
// =========================================================
class TypingEffect {
  constructor(elementId, phrases, options = {}) {
    this.element = document.getElementById(elementId);
    if (!this.element) return;

    this.phrases = phrases;
    this.typeSpeed = options.typeSpeed || 80;
    this.deleteSpeed = options.deleteSpeed || 40;
    this.pauseTime = options.pauseTime || 2000;
    this.currentPhraseIndex = 0;
    this.currentCharIndex = 0;
    this.isDeleting = false;

    this.start();
  }

  start() {
    this.tick();
  }

  tick() {
    const currentPhrase = this.phrases[this.currentPhraseIndex];

    if (this.isDeleting) {
      this.currentCharIndex--;
    } else {
      this.currentCharIndex++;
    }

    this.element.textContent = currentPhrase.substring(0, this.currentCharIndex);

    let delay = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

    if (!this.isDeleting && this.currentCharIndex === currentPhrase.length) {
      delay = this.pauseTime;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentCharIndex === 0) {
      this.isDeleting = false;
      this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
      delay = 400;
    }

    setTimeout(() => this.tick(), delay);
  }
}

// =========================================================
// 3. PORTFOLYO RENDER
// =========================================================
class PortfolioRenderer {
  constructor() {
    this.grid = document.getElementById('portfolio-grid');
    this.filterBtns = document.querySelectorAll('.filter-btn');
    this.projects = [];
    this.currentFilter = 'all';

    this.init();
  }

  async init() {
    await this.loadProjects();
    this.render(this.projects);
    this.bindFilters();
  }

  async loadProjects() {
    try {
      const response = await fetch('data/projects.json', { cache: 'no-cache' });
      this.projects = await response.json();
    } catch (error) {
      console.warn('Projeler yüklenemedi, fallback veri kullanılıyor.');
      this.projects = this.getFallbackData();
    }
  }

  getFallbackData() {
    return [
      {
        id: 1, title: 'Berkan Oto Kurtarma', description: 'Modern kurumsal web sitesi tasarımı.',
        image: '', technologies: ['HTML', 'CSS', 'JS'], liveUrl: '#', githubUrl: '#', category: 'web'
      },
      {
        id: 2, title: 'Fiyat Hesaplama Aracı', description: 'Dinamik fiyat hesaplama web uygulaması.',
        image: '', technologies: ['JavaScript', 'CSS3'], liveUrl: '#', githubUrl: '#', category: 'tools'
      },
      {
        id: 3, title: 'Python Otomasyon', description: 'Web scraping ve otomasyon scriptleri.',
        image: '', technologies: ['Python', 'Selenium'], liveUrl: null, githubUrl: '#', category: 'automation'
      }
    ];
  }

  render(projects) {
    if (!this.grid) return;

    this.grid.innerHTML = projects.map((project, index) => `
      <article class="project-card reveal stagger-${(index % 6) + 1}" id="project-${project.id}">
        <div class="project-card__image">
          ${project.image
            ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
            : `<div style="width:100%;height:100%;background:linear-gradient(135deg, var(--clr-bg-secondary), var(--clr-bg-card-hover));display:flex;align-items:center;justify-content:center;font-size:2rem;color:var(--clr-accent-blue);">{ }</div>`
          }
          <div class="project-card__overlay">
            ${project.liveUrl ? `<a href="${project.liveUrl}" class="btn btn--primary btn--small" target="_blank" rel="noopener">Canlı Site</a>` : ''}
            ${project.githubUrl ? `<a href="${project.githubUrl}" class="btn btn--outline btn--small" target="_blank" rel="noopener">GitHub</a>` : ''}
          </div>
        </div>
        <div class="project-card__body">
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__desc">${project.description}</p>
          <div class="project-card__tags">
            ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
          </div>
        </div>
      </article>
    `).join('');

    // Yeni eklenen elementlere scroll animasyonu uygula
    this.grid.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }

  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        this.currentFilter = filter;

        const filtered = filter === 'all'
          ? this.projects
          : this.projects.filter(p => p.category === filter);

        this.grid.style.opacity = '0';
        setTimeout(() => {
          this.render(filtered);
          this.grid.style.opacity = '1';
        }, 300);
      });
    });
  }
}

// =========================================================
// 4. BLOG RENDER
// =========================================================
class BlogRenderer {
  constructor() {
    this.grid = document.getElementById('blog-grid');
    this.posts = [];

    this.init();
  }

  async init() {
    await this.loadPosts();
    this.render();
  }

  async loadPosts() {
    try {
      const response = await fetch('data/blog-posts.json', { cache: 'no-cache' });
      this.posts = await response.json();
    } catch (error) {
      console.warn('Blog yazıları yüklenemedi, fallback veri kullanılıyor.');
      this.posts = this.getFallbackData();
    }
  }

  getFallbackData() {
    return [
      {
        id: 1, title: 'Web Performans İpuçları', excerpt: 'Sitenizi hızlandırmanın yolları.',
        date: '2025-06-15', readTime: '8 dk', coverImage: '', tags: ['Performans', 'Web'], slug: 'performans'
      },
      {
        id: 2, title: 'Python ile Otomasyon', excerpt: 'İş süreçlerinizi otomatikleştirin.',
        date: '2025-05-28', readTime: '12 dk', coverImage: '', tags: ['Python'], slug: 'python'
      },
      {
        id: 3, title: 'cPanel Rehberi', excerpt: 'Sunucu yönetiminin temelleri.',
        date: '2025-05-10', readTime: '10 dk', coverImage: '', tags: ['cPanel', 'Sunucu'], slug: 'cpanel'
      }
    ];
  }

  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  render() {
    if (!this.grid) return;

    this.grid.innerHTML = this.posts.map((post, index) => `
      <article class="blog-card reveal stagger-${(index % 6) + 1}" id="blog-${post.id}">
        <div class="blog-card__image">
          ${post.coverImage
            ? `<img src="${post.coverImage}" alt="${post.title}" loading="lazy">`
            : `<div style="width:100%;height:100%;background:linear-gradient(135deg, #2D2D34, #3A3A44);display:flex;align-items:center;justify-content:center;font-size:1.5rem;color:var(--clr-accent-orange);">📝</div>`
          }
        </div>
        <div class="blog-card__body">
          <div class="blog-card__meta">
            <span>📅 ${this.formatDate(post.date)}</span>
            <span>⏱️ ${post.readTime}</span>
          </div>
          <h3 class="blog-card__title">${post.title}</h3>
          <p class="blog-card__excerpt">${post.excerpt}</p>
          <div class="blog-card__tags">
            ${post.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
          </div>
          <a href="blog-post.html?slug=${post.slug}" class="blog-card__read-more">
            Devamını Oku <span class="arrow-icon">→</span>
          </a>
        </div>
      </article>
    `).join('');

    // Scroll animasyonlarını tetikle
    this.grid.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('visible');
    });
  }
}

// =========================================================
// 5. İLETİŞİM FORMU
// =========================================================
class ContactForm {
  constructor() {
    this.form = document.getElementById('contact-form');
    this.statusEl = document.getElementById('form-status');

    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();

    const name = this.form.querySelector('#contact-name').value.trim();
    const email = this.form.querySelector('#contact-email').value.trim();
    const message = this.form.querySelector('#contact-message').value.trim();

    // Validasyon
    if (!name || !email || !message) {
      this.showStatus('Lütfen tüm alanları doldurun.', 'error');
      return;
    }

    if (!this.isValidEmail(email)) {
      this.showStatus('Lütfen geçerli bir e-posta adresi girin.', 'error');
      return;
    }

    // Başarı simülasyonu (gerçek backend entegrasyonu için burası güncellenir)
    const submitBtn = this.form.querySelector('.btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Gönderiliyor...';

    setTimeout(() => {
      this.showStatus('Mesajınız başarıyla gönderildi! En kısa sürede dönüş yapacağım. 🚀', 'success');
      this.form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Mesaj Gönder';
    }, 1500);
  }

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  showStatus(message, type) {
    if (!this.statusEl) return;
    this.statusEl.textContent = message;
    this.statusEl.className = `form-status ${type}`;

    setTimeout(() => {
      this.statusEl.className = 'form-status';
    }, 5000);
  }
}

// =========================================================
// 6. SMOOTH SCROLL
// =========================================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        const navbarHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-height'));
        const targetPosition = targetEl.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// =========================================================
// 7. CURRENT YEAR
// =========================================================
function setCurrentYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

// =========================================================
// INITIALIZATION
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  // Core
  new Navbar();
  initSmoothScroll();
  setCurrentYear();

  // Typing efekti
  new TypingEffect('typed-text', [
    'Web Tasarım & Geliştirme',
    'Python Otomasyonları',
    'cPanel & Sunucu Yönetimi',
    'SEO Optimizasyonu',
    'Responsive Tasarım'
  ]);

  // Dinamik içerik
  new PortfolioRenderer();
  new BlogRenderer();

  // İletişim formu
  new ContactForm();
});
