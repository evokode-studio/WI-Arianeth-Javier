const scheduleItems = document.querySelectorAll('.schedule__item');

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // ya no lo vuelve a observar
    }
  });
}, { threshold: 0.3 });

scheduleItems.forEach(item => observer.observe(item));
