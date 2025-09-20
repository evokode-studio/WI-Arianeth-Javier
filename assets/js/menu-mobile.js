document.addEventListener("DOMContentLoaded", (event) => {

    //seleccionar mis dos elementos principales
    let mobile_btn = document.querySelector(".navbar__mobile-btn");
    let mobile_menu = document.querySelector(".menu-mobile");

    //funcion mostrar y ocultar menu
    const showHiddenMenu = () => {
        let show = document.querySelector(".menu-mobile--show");

        if (show) {
            mobile_menu.classList.remove("menu-mobile--show");
        } else {
            mobile_menu.classList.add("menu-mobile--show");
        }
    };

    //Al dar click a btnmenu mostrar el menu de navegacion
    mobile_btn.addEventListener("click", showHiddenMenu);

    //Al redimensionar la pantalla ocultar el menu
    window.addEventListener("resize", () => {
        let window_width = document.body.clientWidth;

        if (window_width >= 1000) {
            mobile_menu.classList.remove("menu-mobile--show");
        }
    });

    //Al clicar X cerrar 
    let btn_close = document.querySelector(".menu-mobile__close");
    btn_close.addEventListener("click", showHiddenMenu);

    // Desplegar submenus (VERSIÓN ÚNICA Y CORRECTA)
    let menu_items = document.querySelectorAll(".menu-mobile__item");

    menu_items.forEach(item => {
        // Buscamos el submenú y el enlace que lo debe abrir
        const submenu = item.querySelector(".menu--mobile__submenu");
        const triggerLink = item.querySelector(".menu-mobile__title");

        // Solo si este item de verdad tiene un submenú, continuamos
        if (submenu) {
            // Ocultamos el submenú al cargar la página
            submenu.style.display = "none";

            // Añadimos el listener de clic SOLAMENTE al enlace que abre el menú
            triggerLink.addEventListener("click", (event) => {
                // Prevenimos que SOLO este enlace navegue
                event.preventDefault();

                // Mostramos u ocultamos el submenú
                if (submenu.style.display === "block") {
                    submenu.style.display = "none";
                } else {
                    submenu.style.display = "block";
                }
            });
        }
    });

});