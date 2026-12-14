import { onMounted, onUnmounted } from 'vue';

export function useScrollReveal() {
  let observer = null;

  onMounted(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => {
        el.classList.remove(
          'opacity-0',
          'translate-y-8',
          'translate-x-12',
          '-translate-x-12',
          'reveal-fade-up',
          'reveal-fade-left',
          'reveal-fade-right',
          'reveal-scale-up'
        );
        el.classList.add('reveal-active', 'opacity-100', 'translate-y-0', 'translate-x-0');
      });
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Scrolled into view (forward or reverse)
            entry.target.classList.add('reveal-active');
          } else {
            // Reset state when scrolled out so it can re-animate
            entry.target.classList.remove('reveal-active');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    targets.forEach((el) => observer.observe(el));
  });

  onUnmounted(() => {
    if (observer) observer.disconnect();
  });
}