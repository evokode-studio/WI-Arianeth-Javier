document.addEventListener("DOMContentLoaded", () => {
  const detailSection = document.querySelector(".home__detail");
  const leftImg = document.querySelector(".home__detail-left");
  const rightImg = document.querySelector(".home__detail-right");

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        leftImg.classList.add("animate-detail-left");
        rightImg.classList.add("animate-detail-right");
        observer.unobserve(entry.target); // solo animar una vez
      }
    });
  }, { threshold: 0.3 });

  observer.observe(detailSection);
});
