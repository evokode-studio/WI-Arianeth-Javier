document.addEventListener('DOMContentLoaded', () => {
    const video = document.querySelector('.home__video');
    const container = document.querySelector('.home__image');

    window.addEventListener('scroll', () => {
        const containerTop = container.offsetTop;
        const scrollY = window.scrollY;
        const speed = 0.3;

        video.style.transform = `translateY(${-(scrollY - containerTop) * speed}px)`;
    });
});
