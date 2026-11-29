document.addEventListener('DOMContentLoaded', () => {

  // Ano atual no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      menuToggle.classList.toggle('is-active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        menuToggle.classList.remove('is-active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Cabeçalho com estado de rolagem + link ativo no menu
  const header = document.getElementById('siteHeader');
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);

    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', onScroll);
  onScroll();

  // Linha do tempo: acende o trecho percorrido conforme a rolagem
  const timelineItems = document.querySelectorAll('.timeline-item');

  if ('IntersectionObserver' in window && timelineItems.length) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    timelineItems.forEach((item) => timelineObserver.observe(item));
  } else {
    timelineItems.forEach((item) => item.classList.add('in-view'));
  }

  // Substitui fotos que não carregarem por um ícone simples
  document.querySelectorAll('.photo-frame, .project-media').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) return;
    img.addEventListener('error', () => box.classList.add('no-image'));
  });

});
