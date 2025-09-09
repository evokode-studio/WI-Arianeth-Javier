document.addEventListener("DOMContentLoaded", () => {

  // --- Countdown hacia la fecha ---
  const countdownDate = new Date("2025-11-15T19:00:00").getTime();

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("minutes");
  const secsEl = document.getElementById("seconds");

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minsEl.textContent = mins;
    secsEl.textContent = secs;

    if (distance < 0) {
      clearInterval(countdownInterval);
      document.querySelector(".countdown__numbers").innerHTML = "<p>¡Ya llegó el gran día!</p>";
    }
  }

  const countdownInterval = setInterval(updateCountdown, 1000);

  // --- Animación count-up al hacer scroll ---
  const countdownSection = document.querySelector(".layout__countdown");
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !animated) {
        animated = true;

        const currentDays = parseInt(daysEl.textContent);
        const currentHours = parseInt(hoursEl.textContent);
        const currentMins = parseInt(minsEl.textContent);
        const currentSecs = parseInt(secsEl.textContent);

        function animateCountdownFromMax(el, maxCount, finalValue, duration) {
          let counter = maxCount;
          const stepTime = duration / maxCount; // calcular tiempo por paso
          function step() {
            el.textContent = counter;
            counter--;
            if(counter >= 0) {
              setTimeout(step, stepTime);
            } else {
              el.textContent = finalValue; // mostrar el valor real al final
            }
          }
          step();
        }

        // Todos empiezan al mismo tiempo, pero con diferentes duraciones
        animateCountdownFromMax(daysEl, 80, currentDays, 500);   // termina primero
        animateCountdownFromMax(hoursEl, 90, currentHours, 800); // termina después
        animateCountdownFromMax(minsEl, 100, currentMins, 1200);// luego
        animateCountdownFromMax(secsEl, 110, currentSecs, 1500);// termina al final

      }
    });
  }, { threshold: 0.3 });

  observer.observe(countdownSection);

});

