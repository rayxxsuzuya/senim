const headerBurger = document.querySelector('.header__burger');
const headerMobile = document.querySelector('.header-mobile');
const headerMobileBg = document.querySelector('.header-mobile__bg');
const headerMobileClose = document.querySelector('.header-mobile__close');

if (headerBurger && headerMobile) {
  headerBurger.addEventListener('click', () => {
    headerBurger.classList.toggle('active');
    headerMobile.classList.toggle('active');
  });
}

if (headerMobileBg && headerBurger && headerMobile) {
  headerMobileBg.addEventListener('click', () => {
    headerBurger.classList.remove('active');
    headerMobile.classList.remove('active');
  });
}

if (headerMobileClose && headerBurger && headerMobile) {
  headerMobileClose.addEventListener('click', () => {
    headerBurger.classList.remove('active');
    headerMobile.classList.remove('active');
  });
}

navLinks = document.querySelectorAll('.header-mobile .header-mobile__link');

navLinks.forEach(el => {
  el.addEventListener('click', function () {
    const hm = document.querySelector('.header-mobile');
    if (hm) {
      hm.classList.remove('active');
    }
    document.body.style.overflow = 'visible';
  })
});

if (window.Fancybox && typeof Fancybox.bind === 'function') {
  Fancybox.bind("[data-fancybox]", {});
}