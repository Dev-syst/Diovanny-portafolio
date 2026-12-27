// Inicio del script
console.log("Portafolio iniciado correctamente");

// Elementos del menú
const botonMenu = document.querySelector(".boton-menu");
const menu = document.querySelector(".menu");
const enlacesMenu = document.querySelectorAll(".menu a");

// Abrir y cerrar menú
botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("activo");
    botonMenu.setAttribute("aria-expanded", abierto);
});

// Cerrar al seleccionar enlace
enlacesMenu.forEach((enlace) => {
    enlace.addEventListener("click", () => {
        menu.classList.remove("activo");
        botonMenu.setAttribute("aria-expanded", "false");
    });
});