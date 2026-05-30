// АНТРАЦИТ — brutalist editorial animations
gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  duration: 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const t = document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    lenis.scrollTo(t, { offset: -60, duration: 1.2 });
  });
});

// Hero text split
function splitToChars(el) {
  const text = el.textContent;
  el.textContent = '';
  [...text].forEach((ch) => {
    if (ch === ' ') {
      el.appendChild(document.createTextNode(' '));
    } else {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = ch;
      el.appendChild(span);
    }
  });
  return el.querySelectorAll('.char');
}

const heroChars = [];
document.querySelectorAll('.hero__title [data-split]').forEach((line) => {
  heroChars.push(...splitToChars(line));
});

const tl = gsap.timeline({ delay: 0.25, defaults: { ease: 'power3.out' } });
tl.from('.hero__label', { opacity: 0, y: 16, duration: 0.65 })
  .from(heroChars, { opacity: 0, y: 60, stagger: 0.018, duration: 0.95 }, '-=0.3')
  .from('.hero__sub', { opacity: 0, y: 20, duration: 0.7 }, '-=0.5')
  .from('.hero__panel', { opacity: 0, y: 20, duration: 0.6 }, '-=0.4');

// Reveals
gsap.utils.toArray('[data-reveal]').forEach((el) => {
  gsap.from(el, {
    opacity: 0,
    y: 36,
    duration: 0.95,
    ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%' },
  });
});

gsap.utils.toArray('[data-fade]').forEach((el) => {
  if (el.closest('.hero')) return;
  gsap.from(el, {
    opacity: 0,
    y: 24,
    duration: 0.85,
    ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%' },
  });
});

// Counters
gsap.utils.toArray('[data-count]').forEach((el) => {
  const target = parseInt(el.dataset.count, 10);
  const obj = { val: 0 };
  ScrollTrigger.create({
    trigger: el,
    start: 'top 80%',
    once: true,
    onEnter: () => {
      gsap.to(obj, {
        val: target,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => {
          el.textContent = Math.round(obj.val) + (obj.val >= 1000 ? '+' : (target >= 23 && obj.val >= target - 0.5 && obj.val < 100 ? '+' : ''));
        },
        onComplete: () => {
          if (target >= 1000) el.textContent = target + '+';
          else if (target === 23 || target === 47) el.textContent = target;
          else el.textContent = target;
        }
      });
    },
  });
});

// Hero image parallax on scroll
gsap.to('.hero__right img', {
  yPercent: 8,
  scale: 1.06,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
  },
});
