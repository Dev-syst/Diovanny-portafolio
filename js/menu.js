console.log("Portafolio iniciado correctamente");

// Seleccionar elementos HTML
const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector(".menu");
const enlacesMenu = document.querySelectorAll(".menu a");

// Abrir y cerrar el menú
botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("activo");
    botonMenu.setAttribute("aria-expanded", abierto);
});

// Cerrar el menú al seleccionar un enlace
enlacesMenu.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        menu.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
    });
});