/**
 * Small, dependency-free interactions:
 *  - sticky header state
 *  - accessible mobile navigation
 *  - reveal-on-scroll (disabled for reduced-motion users)
 *  - print button used by the CV page
 */

const header = document.querySelector<HTMLElement>('[data-header]');
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLElement>('[data-mobile-nav]');

/* Header shadow on scroll ------------------------------------------------ */

const updateHeader = () => {
  if (!header) return;
  header.classList.toggle('is-scrolled', window.scrollY > 8);
};

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

/* Mobile navigation ------------------------------------------------------ */

const isOpen = () => toggle?.getAttribute('aria-expanded') === 'true';

const openMenu = () => {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', 'true');
  toggle.setAttribute('aria-label', 'Close menu');
  panel.classList.add('is-open');
  document.body.style.overflow = 'hidden';
  panel.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
};

const closeMenu = (restoreFocus = false) => {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  panel.classList.remove('is-open');
  document.body.style.overflow = '';
  if (restoreFocus) toggle.focus();
};

toggle?.addEventListener('click', () => {
  if (isOpen()) closeMenu(true);
  else openMenu();
});

panel?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => closeMenu());
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isOpen()) closeMenu(true);
});

document.addEventListener('click', (event) => {
  if (!isOpen()) return;
  const target = event.target as Node;
  if (panel?.contains(target) || toggle?.contains(target)) return;
  closeMenu();
});

const desktopQuery = window.matchMedia('(min-width: 981px)');
const onDesktop = (event: MediaQueryListEvent) => {
  if (event.matches) closeMenu();
};
if (typeof desktopQuery.addEventListener === 'function') {
  desktopQuery.addEventListener('change', onDesktop);
}

/* Reveal on scroll ------------------------------------------------------- */

const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion || !('IntersectionObserver' in window)) {
  reveals.forEach((element) => element.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );

  reveals.forEach((element, index) => {
    // A gentle stagger for grids of sibling cards.
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 60}ms`);
    observer.observe(element);
  });
}

/* CV print --------------------------------------------------------------- */

document.querySelectorAll<HTMLButtonElement>('[data-print]').forEach((button) => {
  button.addEventListener('click', () => window.print());
});
