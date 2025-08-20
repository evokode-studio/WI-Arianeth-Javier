document.addEventListener("DOMContentLoaded", () => {
  const letter = document.querySelector(".letter__inner");
  const trigger = document.querySelector(".home__letter");

  window.addEventListener("scroll", () => {
    const rect = trigger.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Si el centro de la carta está visible
    if (rect.top < windowHeight / 2 && rect.bottom > windowHeight / 2) {
      letter.classList.add("flipped");
    } else {
      letter.classList.remove("flipped");
    }
  });
});
