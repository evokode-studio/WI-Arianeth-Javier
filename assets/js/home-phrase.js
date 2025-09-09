document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos los elementos
    const phrase1 = document.querySelector('.home__phrase1');
    const phrase2 = document.querySelector('.home__phrase2');
    const where = document.querySelector('.home__where');
    const envelope = document.querySelector('.home__envelope');

    // Inicializamos animaciones (clases iniciales)
    phrase1.classList.add('animate-left');
    phrase2.classList.add('animate-right');
    where.classList.add('animate-up');
    envelope.classList.add('animate-up');

    // Configuración del IntersectionObserver
    const observerOptions = {
        threshold: 0.3 // cuando el 30% del elemento sea visible
    };

    // Función genérica para animar
    function animateOnScroll(entries, observer) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animate-show');

                // Si es home__where, retrasamos un poco la animación de envelope
                if(entry.target === where){
                    setTimeout(() => {
                        envelope.classList.add('animate-show');
                    }, 500); // delay de 500ms
                }

                observer.unobserve(entry.target); // solo animar una vez
            }
        });
    }

    // Creamos el observer
    const observer = new IntersectionObserver(animateOnScroll, observerOptions);

    // Observamos los elementos
    observer.observe(phrase1);
    observer.observe(phrase2);
    observer.observe(where);
    observer.observe(envelope);
});
