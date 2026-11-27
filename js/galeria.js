/**
 * galeria.js
 * ---------------------------------------------------------------
 * pages/galeria.html:
 *   1. Mosaico de fotos (SITIO.galeria) con visor ampliado:
 *      flechas ← →, Esc para cerrar.
 *   2. Vista previa de la foto del cliente. La imagen solo se muestra
 *      en el navegador; todavía no se envía a ningún servidor.
 */
(() => {
    /* ---------- 1. Mosaico + visor ---------- */
    const mosaico = document.getElementById("mosaico");
    const visor = document.getElementById("visor");
    const fotos = SITIO.galeria;
    let actual = 0;

    mosaico.innerHTML = fotos.map(({ img, alt }, i) => `
        <button class="reveal" style="--i:${i % 4}" data-indice="${i}" aria-label="Ampliar: ${alt}">
            <img src="${RAIZ}img/${img}" alt="${alt}" loading="lazy">
        </button>`).join("");

    const mostrar = (indice) => {
        actual = (indice + fotos.length) % fotos.length;
        visor.querySelector("img").src = `${RAIZ}img/${fotos[actual].img}`;
        visor.querySelector("img").alt = fotos[actual].alt;
        visor.querySelector("figcaption").textContent = `${fotos[actual].alt} · ${actual + 1}/${fotos.length}`;
    };

    const abrir = (indice) => {
        mostrar(indice);
        visor.classList.add("abierto");
        visor.querySelector(".v-cerrar").focus();
    };

    const cerrar = () => visor.classList.remove("abierto");

    mosaico.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-indice]");
        if (boton) abrir(Number(boton.dataset.indice));
    });

    visor.addEventListener("click", (e) => {
        if (e.target.closest(".v-ant")) mostrar(actual - 1);
        else if (e.target.closest(".v-sig")) mostrar(actual + 1);
        else if (e.target === visor || e.target.closest(".v-cerrar")) cerrar();
    });

    document.addEventListener("keydown", (e) => {
        if (!visor.classList.contains("abierto")) return;
        if (e.key === "Escape") cerrar();
        if (e.key === "ArrowLeft") mostrar(actual - 1);
        if (e.key === "ArrowRight") mostrar(actual + 1);
    });

    /* ---------- 2. Vista previa de la foto del cliente ---------- */
    const zona = document.getElementById("zona-archivo");
    const entrada = document.getElementById("imagenUsuario");
    const vista = document.getElementById("preview");
    const MAX_MB = 5;

    const previsualizar = (archivo) => {
        if (!archivo) return;
        if (!archivo.type.startsWith("image/")) {
            vista.innerHTML = "<p>El archivo debe ser una imagen.</p>";
            return;
        }
        if (archivo.size > MAX_MB * 1024 * 1024) {
            vista.innerHTML = `<p>La imagen pesa más de ${MAX_MB} MB.</p>`;
            return;
        }

        const img = document.createElement("img");
        img.src = URL.createObjectURL(archivo);
        img.alt = "Vista previa de tu imagen";
        img.onload = () => URL.revokeObjectURL(img.src);          // libera memoria
        const nota = document.createElement("p");
        nota.textContent = "¡Gracias por compartir! Por ahora la foto solo se ve en tu navegador.";
        vista.replaceChildren(img, nota);
    };

    entrada.addEventListener("change", () => previsualizar(entrada.files[0]));

    // Arrastrar y soltar sobre la zona punteada
    ["dragenter", "dragover"].forEach((nombre) =>
        zona.addEventListener(nombre, (e) => { e.preventDefault(); zona.classList.add("arrastrando"); }));
    ["dragleave", "drop"].forEach((nombre) =>
        zona.addEventListener(nombre, () => zona.classList.remove("arrastrando")));
    zona.addEventListener("drop", (e) => {
        e.preventDefault();
        previsualizar(e.dataTransfer.files[0]);
    });
})();
