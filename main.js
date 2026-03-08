/* ============================================================
   BETWEEN US & GOD — Shared JavaScript
   main.js — applies to ALL pages
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── 1. SCROLL REVEAL ──────────────────────────────────────
  // Animates any element with class="reveal" when it enters the viewport
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // animate once only
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  // ── 2. NAVBAR SCROLL EFFECT ───────────────────────────────
  // Adds .scrolled class to nav when user scrolls down
  const navbar = document.querySelector('nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }


  // ── 3. HAMBURGER MENU ─────────────────────────────────────
  // Toggles mobile nav menu open/closed
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');

      // Animate hamburger bars into X
      const bars = hamburger.querySelectorAll('span');
      if (mobileMenu.classList.contains('open')) {
        bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      }
    });

    // Close mobile menu when a link inside it is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        const bars = hamburger.querySelectorAll('span');
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      });
    });

    // Close mobile menu when clicking outside it
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        mobileMenu.classList.remove('open');
        const bars = hamburger.querySelectorAll('span');
        bars[0].style.transform = '';
        bars[1].style.opacity = '';
        bars[2].style.transform = '';
      }
    });
  }


  // ── 4. SMOOTH SCROLL FOR ANCHOR LINKS ─────────────────────
  // Offsets scroll to account for fixed navbar height (72px)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });


  // ── 5. ACTIVE NAV LINK ────────────────────────────────────
  // Highlights the correct nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });


  // ── 6. EMAIL OPT-IN FORMS ─────────────────────────────────
  // Handles all .optin-btn submit clicks with a success state
  document.querySelectorAll('.optin-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = btn.closest('.optin-form')?.querySelector('.optin-input');
      if (!input) return;

      const email = input.value.trim();
      if (!email || !email.includes('@')) {
        input.style.borderBottom = '2px solid #c0392b';
        input.placeholder = 'Please enter a valid email';
        setTimeout(() => {
          input.style.borderBottom = '';
          input.placeholder = 'Enter your email address';
        }, 2000);
        return;
      }

      // Success state
      btn.textContent = '✓ You\'re in!';
      btn.style.background = 'var(--green)';
      btn.style.color = 'white';
      btn.disabled = true;
      input.value = '';
      input.placeholder = 'Welcome to the community 🌿';
      input.disabled = true;
    });
  });


  // ── 7. BACK TO TOP ────────────────────────────────────────
  // Creates and shows a back-to-top button after scrolling 400px
  const backToTop = document.createElement('button');
  backToTop.innerHTML = '↑';
  backToTop.setAttribute('aria-label', 'Back to top');
  backToTop.style.cssText = `
    position: fixed; bottom: 32px; right: 32px;
    width: 44px; height: 44px;
    background: var(--deep); color: var(--gold-lt);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 3px; font-size: 1.1rem;
    cursor: pointer; z-index: 800;
    opacity: 0; pointer-events: none;
    transition: opacity 0.3s, background 0.3s, transform 0.3s;
    font-family: serif;
  `;
  document.body.appendChild(backToTop);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.style.opacity = '1';
      backToTop.style.pointerEvents = 'auto';
    } else {
      backToTop.style.opacity = '0';
      backToTop.style.pointerEvents = 'none';
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  backToTop.addEventListener('mouseenter', () => {
    backToTop.style.background = 'var(--green)';
    backToTop.style.transform = 'translateY(-2px)';
  });

  backToTop.addEventListener('mouseleave', () => {
    backToTop.style.background = 'var(--deep)';
    backToTop.style.transform = '';
  });

}); // end DOMContentLoaded
