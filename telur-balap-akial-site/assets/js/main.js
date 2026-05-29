(() => {
  const config = window.AKIAL_CONFIG || {};

  const encodeWa = (message) => `https://wa.me/${config.phoneInternational || "6282345560549"}?text=${encodeURIComponent(message)}`;
  const mainWa = encodeWa(config.whatsappDefaultText || "Halo TELUR BALAP AKIAL, saya mau pesan telur. Apakah stok tersedia?");
  const productWa = encodeWa(config.whatsappProductText || "Halo TELUR BALAP AKIAL, saya mau pesan telur ayam ras. Apakah stok tersedia?");

  document.querySelectorAll('[data-config="price"]').forEach((element) => {
    element.textContent = config.productPriceLabel || element.textContent;
  });

  document.querySelectorAll('[data-config="phone"]').forEach((element) => {
    element.textContent = config.phoneDisplay || element.textContent;
  });

  document.querySelectorAll('[data-config="hours"]').forEach((element) => {
    element.textContent = config.hoursLabel || element.textContent;
  });

  document.querySelectorAll('[data-whatsapp="main"]').forEach((element) => {
    element.href = mainWa;
  });

  document.querySelectorAll('[data-whatsapp="product"]').forEach((element) => {
    element.href = productWa;
  });

  const header = document.querySelector('[data-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.querySelector('[data-nav-menu]');

  const onScroll = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    navMenu?.classList.toggle('is-open', !isOpen);
  });

  navMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle?.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('is-open');
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
})();
