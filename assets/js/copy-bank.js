  document.addEventListener("DOMContentLoaded", () => {
    const imgWrap = document.querySelector(".bank__img-wrap");
    const copyIcon = document.querySelector(".copy-icon");
    const copyMessage = document.querySelector(".copy-message");
    const copyNumber = "638180000165437415";

    imgWrap.addEventListener("click", () => {
      navigator.clipboard.writeText(copyNumber).then(() => {
        // feedback del icono
        copyIcon.style.transform = "scale(1.2)";
        setTimeout(() => {
          copyIcon.style.transform = "scale(1)";
        }, 200);

        // mostrar mensaje "Número copiado"
        copyMessage.classList.add("show");
        setTimeout(() => {
          copyMessage.classList.remove("show");
        }, 1500);
      });
    });
  });