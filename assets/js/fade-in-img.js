document.addEventListener("DOMContentLoaded", () => {
    const faders = document.querySelectorAll('.fade-in-on-scroll, .fade-in-opacity');

    const options = {
      threshold: 0.2,       // cuánto debe verse el elemento (20%) para activarse
      rootMargin: "0px 0px -50px 0px" // activa un poco antes de que llegue
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // se ejecuta solo una vez
        }
      });
    }, options);

    faders.forEach(el => appearOnScroll.observe(el));
  });
