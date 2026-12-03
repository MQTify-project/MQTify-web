import { onMounted, onUnmounted } from 'vue';

export function useScrollReveal() {
  let observer = null;

  onMounted(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.classList.remove('opacity-0', 'translate-y-8', 'translate-x-12', '-translate-x-12');
        el.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
      });
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Remove initial offset and hidden opacity
            entry.target.classList.remove('opacity-0', 'translate-y-8', 'translate-x-12', '-translate-x-12');
            entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
            observer.unobserve(entry.target); // Animate only once
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer.observe(el);
    });
  });

  onUnmounted(() => {
    if (observer) observer.disconnect();
  });
}