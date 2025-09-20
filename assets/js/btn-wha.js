document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".btn-wha");
  if (btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault(); // evita que intente ir a "#"
      window.open("https://wa.me/5218717098673?text=Hola!%20Quiero%20una%20Invitacion%20para%20mi%20boda!%20", "_blank");
    });
  }
});
