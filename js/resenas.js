/**
 * resenas.js
 * ---------------------------------------------------------------
 * Reseñas de clientes (sección #resenas del inicio):
 *   - Muestra las de ejemplo (data/sitio.js) y las que escribe el visitante.
 *   - Calcula el puntaje promedio.
 *   - "Ver más comentarios" muestra de a 3.
 *   - Las reseñas nuevas se guardan en este navegador (localStorage).
 */
(() => {
    const grid = document.getElementById("resenas-grid");
    if (!grid) return;

    const formulario = document.getElementById("form-resena");
    const botonMas = document.getElementById("btn-mas-resenas");
    const aviso = document.getElementById("aviso-resena");
    const CLAVE = "sg_resenas";
    const POR_PAGINA = 3;
    let visibles = POR_PAGINA;

    const usuario = sesion.obtener();
    if (usuario) formulario.elements.nombre.value = usuario.nombre;

    const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);

    /** Las del visitante van primero, luego las de ejemplo. */
    const todas = () => [...almacen.leer(CLAVE, []), ...SITIO.resenas];

    const pintarPromedio = (lista) => {
        const conNota = lista.filter((r) => r.estrellas);
        const promedio = conNota.reduce((s, r) => s + r.estrellas, 0) / (conNota.length || 1);
        document.getElementById("resenas-promedio").textContent = promedio.toFixed(1);
        document.getElementById("resenas-estrellas").textContent = estrellas(Math.round(promedio));
        document.getElementById("resenas-cantidad").textContent =
            `${conNota.length} valoraciones · ${lista.length} comentarios`;
    };

    const pintar = (nuevas = 0) => {
        const lista = todas();
        pintarPromedio(lista);

        grid.innerHTML = lista.slice(0, visibles).map((r, i) => {
            const avatar = r.avatar
                ? `<img class="avatar" src="${RAIZ}img/${escaparHTML(r.avatar)}" alt="">`
                : `<span class="avatar" aria-hidden="true">${escaparHTML(r.nombre.charAt(0).toUpperCase())}</span>`;
            return `<article class="resena-card entra" style="--i:${i < nuevas ? 0 : i % POR_PAGINA}">
                <div class="resena-autor">${avatar}<span>${escaparHTML(r.nombre)}</span></div>
                ${r.estrellas ? `<div class="estrellas" aria-label="${r.estrellas} de 5">${estrellas(r.estrellas)}</div>` : ""}
                <p>${escaparHTML(r.texto)}</p>
            </article>`;
        }).join("");

        botonMas.hidden = visibles >= lista.length;
    };

    botonMas.addEventListener("click", () => {
        visibles += POR_PAGINA;
        pintar();
    });

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = formulario.elements.nombre.value.trim();
        const texto = formulario.elements.texto.value.trim();
        const nota = Number(formulario.elements.estrellas.value);

        let error = "";
        if (nombre.length < 2) error = "Escribe tu nombre.";
        else if (!nota) error = "Elige de 1 a 5 estrellas.";
        else if (texto.length < 10) error = "Cuéntanos un poco más (mínimo 10 caracteres).";

        aviso.className = `aviso-form ${error ? "error" : "ok"}`;
        if (error) {
            aviso.textContent = error;
            return;
        }

        const propias = almacen.leer(CLAVE, []);
        almacen.guardar(CLAVE, [{ nombre, estrellas: nota, texto }, ...propias].slice(0, 50));
        formulario.elements.texto.value = "";
        formulario.querySelectorAll("[name=estrellas]").forEach((radio) => (radio.checked = false));
        aviso.textContent = "¡Gracias por tu reseña!";
        pintar(1);
    });

    pintar();
})();
