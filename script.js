(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const body = document.body;
  const header = document.querySelector('.site-header');

  const loader = document.querySelector('.loader');
  if (loader) {
    const line = loader.querySelector('.loader-line i');
    if (line && window.gsap && !reducedMotion) {
      gsap.to(line, { width: '100%', duration: .75, ease: 'power2.out', onComplete: () => loader.classList.add('is-hidden') });
    } else {
      window.setTimeout(() => loader.classList.add('is-hidden'), 300);
    }
  }

  if (!reducedMotion && window.innerWidth > 620 && window.Lenis && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: .85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: .08,
      touchMultiplier: 1.35,
      wheelMultiplier: .92
    });

    lenis.on('scroll', ScrollTrigger.update);

    ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(value) {
        if (arguments.length) {
          lenis.scrollTo(value, { immediate: true });
          return value;
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: 'transform'
    });

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const selector = link.getAttribute('href');
        if (!selector || selector === '#') return;
        const target = document.querySelector(selector);
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: 0, duration: 1.05 });
      });
    });

    window.portfolioLenis = lenis;
  } else if (reducedMotion) {
    document.documentElement.style.scrollBehavior = 'auto';
  }

  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 30);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.set('.name-line', { yPercent: 115 });
    gsap.set('.hero-kicker, .hero-statement', { opacity: 0, y: 24 });

    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroTl
      .to('.name-line', { yPercent: 0, duration: 1.1, stagger: .12 })
      .to('.hero-kicker, .hero-statement', { opacity: 1, y: 0, duration: .8, stagger: .12 }, '-=.55');

    gsap.to('.orb-a', { y: -100, rotation: 32, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.orb-b', { y: 150, x: -60, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.3 } });
    gsap.to('.hero-content', { y: -130, opacity: .12, scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.name-outline', { x: '4vw', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });

    gsap.fromTo('.photo-frame', { clipPath: 'inset(0 100% 0 0)', y: 80, rotateY: 12 }, {
      clipPath: 'inset(0 0% 0 0)', y: 0, rotateY: 4, duration: 1.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.about-stage', start: 'top 68%', once: false }
    });
    gsap.to('.photo-frame img', { yPercent: -8, scale: 1.03, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.to('.photo-frame', { y: -55, ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.from('.about-copy h2, .about-text p', { y: 60, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.about-stage', start: 'top 72%' } });
    gsap.to('.about-marquee div', { x: '-18%', ease: 'none', scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 } });

    if (window.innerWidth > 620) {
      gsap.to('.timeline-line i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 55%', scrub: 1 } });
    } else {
      gsap.to('.timeline-line i', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 55%', scrub: 1 } });
    }
    gsap.from('.timeline-card', { opacity: 0, y: (index) => index ? 230 : -230, scale: .94, stagger: .15, duration: .8, scrollTrigger: { trigger: '.timeline', start: 'top 70%' } });

    gsap.from('.skill-group', { y: 70, opacity: 0, stagger: .12, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.skill-groups', start: 'top 78%' } });
    document.querySelectorAll('.skill-group li').forEach((item) => {
      gsap.from(item, { x: 35, opacity: 0, duration: .55, scrollTrigger: { trigger: item, start: 'top 90%' } });
    });

    if (window.innerWidth > 620) {
      const track = document.querySelector('.project-track');
      if (track) {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + window.innerWidth * .055);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: { trigger: '.projects', start: 'top top', end: 'bottom bottom', pin: '.projects-pin', scrub: 1, invalidateOnRefresh: true }
        });
        gsap.to('.projects-head h2', { x: -110, opacity: .55, ease: 'none', scrollTrigger: { trigger: '.projects', start: 'top top', end: '35% 40%', scrub: 1 } });
        document.querySelectorAll('.project-preview').forEach((preview) => {
          gsap.to(preview, { y: -35, rotateY: -3, ease: 'none', scrollTrigger: { trigger: preview, containerAnimation: undefined, start: 'left 90%', end: 'left 20%', scrub: 1 } });
        });
      }
    }

    gsap.from('.statement>p', { y: 100, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.statement', start: 'top 68%' } });
    gsap.to('.statement-bg', { x: '18%', ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top bottom', end: 'bottom top', scrub: 1 } });
    gsap.from('.contact-stage h2, .contact-button', { y: 70, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.contact-stage', start: 'top 65%' } });

    const sectionLinks = [...document.querySelectorAll('.nav-links a')];
    document.querySelectorAll('[data-section]').forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActive(section.id),
        onEnterBack: () => setActive(section.id)
      });
    });
    function setActive(id) {
      sectionLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
    }
  }

  if (finePointer && !reducedMotion) {
    const cursor = document.querySelector('.cursor');
    const dot = document.querySelector('.cursor-dot');
    let cursorX = innerWidth / 2;
    let cursorY = innerHeight / 2;
    let dotX = cursorX;
    let dotY = cursorY;

    window.addEventListener('pointermove', (event) => {
      cursorX = event.clientX;
      cursorY = event.clientY;
    }, { passive: true });
    const renderCursor = () => {
      dotX += (cursorX - dotX) * .25;
      dotY += (cursorY - dotY) * .25;
      if (cursor) cursor.style.transform = `translate(${cursorX}px,${cursorY}px) translate(-50%, -50%)`;
      if (dot) dot.style.transform = `translate(${dotX}px,${dotY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    renderCursor();

    document.querySelectorAll('a, button, .magnetic').forEach((element) => {
      element.addEventListener('mouseenter', () => cursor?.classList.add('is-active'));
      element.addEventListener('mouseleave', () => cursor?.classList.remove('is-active'));
    });

    document.querySelectorAll('.magnetic').forEach((element) => {
      element.addEventListener('pointermove', (event) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        element.style.transform = `translate(${x * .12}px,${y * .12}px)`;
      });
      element.addEventListener('pointerleave', () => {
        element.style.transform = '';
      });
    });
  }

  const modal = document.querySelector('#contact-modal');
  const openButton = document.querySelector('[data-contact-open]');
  const closeButtons = modal ? modal.querySelectorAll('[data-contact-close]') : [];
  let previousFocus = null;

  if (modal && openButton) {
    const openModal = () => {
      previousFocus = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      body.classList.add('modal-open');
      if (window.portfolioLenis) window.portfolioLenis.stop();
      window.setTimeout(() => modal.querySelector('.modal-close')?.focus(), 100);
    };
    const closeModal = () => {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      body.classList.remove('modal-open');
      if (window.portfolioLenis) window.portfolioLenis.start();
      window.setTimeout(() => previousFocus?.focus(), reducedMotion ? 0 : 500);
    };

    openButton.addEventListener('click', openModal);
    closeButtons.forEach((button) => button.addEventListener('click', closeModal));
    document.addEventListener('keydown', (event) => {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeModal();
      if (event.key === 'Tab') {
        const focusable = [...modal.querySelectorAll('a[href], button:not([disabled])')];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  window.addEventListener('load', () => {
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 180);
  }, { passive: true });
})();
