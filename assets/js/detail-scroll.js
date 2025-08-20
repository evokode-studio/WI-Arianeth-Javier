document.addEventListener("DOMContentLoaded", () => {
  const maskLeft = document.querySelector(".home__mask-left");
  const maskRight = document.querySelector(".home__mask-right");
  const trigger = document.querySelector(".home__detail");

  window.addEventListener("scroll", () => {
    const rect = trigger.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight / 2 && rect.bottom > windowHeight / 2) {
      maskLeft.classList.add("active");
      maskRight.classList.add("active");
    } else {
      maskLeft.classList.remove("active");
      maskRight.classList.remove("active");
    }
  });
});
