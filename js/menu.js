/**
 * menu.js
 * ---------------------------------------------------------------
 * Menú de navegación en móvil (botón hamburguesa → pantalla completa).
 * Se usa en todas las páginas que tienen el encabezado del sitio.
 */
(() => {
    const boton = document.querySelector(".menu-hamburguesa");
    const menu = document.querySelector(".menu");
    if (!boton || !menu) return;

    /** Abre o cierra el menú y sincroniza icono, aria-expanded y bloqueo del scroll. */
    const alternarMenu = (abierto) => {
        menu.classList.toggle("activo", abierto);
        boton.classList.toggle("activado", abierto);
        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
        document.body.classList.toggle("menu-abierto", abierto);
    };

    boton.addEventListener("click", () => alternarMenu(!menu.classList.contains("activo")));

    // Al tocar un enlace del menú se cierra solo.
    menu.addEventListener("click", (e) => {
        if (e.target.closest("a")) alternarMenu(false);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") alternarMenu(false);
    });
})();
