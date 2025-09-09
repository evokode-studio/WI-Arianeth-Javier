document.addEventListener("DOMContentLoaded", () => {
    const marriedElements = document.querySelectorAll(".fade-up");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // animar solo una vez
            }
        });
    }, { threshold: 0.3 });

    marriedElements.forEach(el => observer.observe(el));
});
