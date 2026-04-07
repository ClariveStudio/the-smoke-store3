/* =====================================================
   THE SMOKE STORE - Main JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
  initAgeModal();
  initStickyNav();
  initMobileMenu();
  initProductFilters();
  initScrollAnimations();
  initContactForm();
  initWhatsAppLinks();
  initSmoothScroll();
});

const WHATSAPP_NUMBER = '919876543210';
const WHATSAPP_MESSAGE = 'Hi%2C%20I%27m%20interested%20in%20your%20products';

function initAgeModal() {
  const modal = document.getElementById('age-modal');
  if (!modal) return;

  const verified = sessionStorage.getItem('ageVerified');
  
  if (!verified) {
    modal.classList.add('active');
  }

  const enterBtn = modal.querySelector('.btn-enter');
  const exitBtn = modal.querySelector('.btn-exit');

  if (enterBtn) {
    enterBtn.addEventListener('click', function() {
      sessionStorage.setItem('ageVerified', 'true');
      modal.classList.remove('active');
    });
  }

  if (exitBtn) {
    exitBtn.addEventListener('click', function() {
      window.location.href = 'https://www.google.com';
    });
  }
}

function initStickyNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = mobileMenu?.querySelectorAll('a');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });

  mobileLinks?.forEach(link => {
    link.addEventListener('click', function() {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
}

function initProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-category]');
  const loadMoreBtn = document.querySelector('.load-more-btn');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const filter = this.getAttribute('data-filter');
      
      filterBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
      const hiddenCards = document.querySelectorAll('.product-card.hidden');
      
      hiddenCards.forEach((card, index) => {
        if (index < 4) {
          card.classList.remove('hidden');
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 50);
        }
      });

      const remaining = document.querySelectorAll('.product-card.hidden').length;
      if (remaining === 0) {
        loadMoreBtn.style.display = 'none';
      }
    });
  }
}

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elements = document.querySelectorAll('.fade-in-up');
  elements.forEach(el => observer.observe(el));
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all fields');
      return;
    }

    if (!isValidEmail(email)) {
      showToast('Please enter a valid email address');
      return;
    }

    showToast('Message sent! We\'ll get back to you soon.');
    form.reset();
  });
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('active');

  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}

function initWhatsAppLinks() {
  const whatsappLinks = document.querySelectorAll('[data-whatsapp]');
  
  whatsappLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const customMessage = this.getAttribute('data-whatsapp') || WHATSAPP_MESSAGE;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${customMessage}`;
      window.open(url, '_blank');
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}