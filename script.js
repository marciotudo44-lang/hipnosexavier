
  // Header Sticky
  window.addEventListener('scroll', () => {
      const header = document.getElementById('header');
      header.classList.toggle('sticky', window.scrollY > 100);
  });

  // Menu Mobile
  const mobileBtn = document.getElementById('mobile-btn');
  const navMenu = document.getElementById('menu');

  mobileBtn.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileBtn.querySelector('i');
      const isVisible = navMenu.classList.contains('active');
      icon.setAttribute('data-lucide', isVisible ? 'x' : 'menu');
      lucide.createIcons();
  });

  // Fecha menu ao clicar no link
  document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
          navMenu.classList.remove('active');
          document.querySelector('#mobile-btn i').setAttribute('data-lucide', 'menu');
          lucide.createIcons();
      });
  });

  // Scroll Reveal
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.classList.add('active');
          }
      });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Scroll Suave para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          if(this.getAttribute('href').length > 1) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                  window.scrollTo({
                      top: target.offsetTop - 80,
                      behavior: 'smooth'
                  });
              }
          }
      });
  });
