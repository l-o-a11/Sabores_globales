/**
 * home.js
 * ---------------------------------------------------------------
 * Página de inicio (index.html):
 *   1. Video de fondo del hero (solo en pantallas grandes).
 *   2. Marquesina con los países y cifras (calculadas desde los datos).
 *   3. Explorador del menú: pestañas de países + categorías.
 *   4. Plato estrella.
 *   5. Platos del día y su ventana modal.
 *   6. Galería en movimiento.
 *   7. Descargar el menú completo (.txt).
 * Requiere data/paises.js, data/sitio.js y comun.js.
 */

const reducirMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const claves = Object.keys(PAISES);

/* ---------- 1. Video del hero ----------
   Pesa mucho (~78 MB): solo se descarga en pantallas grandes, sin "ahorro de datos"
   y si el usuario no pidió reducir el movimiento. */
(() => {
    const video = document.querySelector(".hero-video");
    const ahorraDatos = navigator.connection && navigator.connection.saveData;
    if (!video || reducirMovimiento || ahorraDatos || innerWidth < 900) return;

    video.src = video.dataset.src;
    video.addEventListener("canplay", () => {
        video.classList.add("listo");
        video.play().catch(() => {});
    }, { once: true });
    video.addEventListener("error", () => video.remove());   // si el archivo no está, se ignora
})();

/* ---------- 2. Marquesina y cifras ---------- */
crearMarquesina(
    document.getElementById("franja-paises"),
    claves.flatMap((clave) => [`<span>${PAISES[clave].nombre}</span>`, "<span>✦</span>"]),
);

const totalPlatos = claves.reduce((suma, clave) =>
    suma + Object.keys(CATEGORIAS).reduce((s, cat) => s + PAISES[clave][cat].length, 0), 0);

document.getElementById("cifra-paises").dataset.contador = claves.length;
document.getElementById("cifra-platos").dataset.contador = totalPlatos;
document.getElementById("cifra-dias").dataset.contador = SITIO.horario.length;
document.getElementById("cifra-puntaje").dataset.contador = SITIO.plato.estrella.puntaje;

/* ---------- 3. Explorador del menú ---------- */
(() => {
    const tabs = document.getElementById("tabs-paises");
    const chips = document.getElementById("chips");
    const grid = document.getElementById("grid-platos");
    const titulo = document.getElementById("panel-titulo");
    const enlace = document.getElementById("panel-enlace");
    let pais = claves[0];
    let categoria = "platos";

    tabs.innerHTML = claves.map((clave) =>
        `<button class="tab" role="tab" id="tab-${clave}" data-pais="${clave}"
                 aria-selected="false" tabindex="-1">${PAISES[clave].nombre}</button>`).join("") +
        `<span class="tab-indicador" aria-hidden="true"></span>`;
    const indicador = tabs.querySelector(".tab-indicador");

    /** Mueve la píldora dorada hasta la pestaña seleccionada. */
    const moverIndicador = () => {
        const activa = tabs.querySelector('[aria-selected="true"]');
        indicador.style.width = `${activa.offsetWidth}px`;
        indicador.style.transform = `translateX(${activa.offsetLeft}px)`;
        tabs.scrollTo({ left: activa.offsetLeft - 24, behavior: reducirMovimiento ? "auto" : "smooth" });
    };

    const pintarPlatos = () => {
        grid.innerHTML = PAISES[pais][categoria].map(crearTarjetaPlato).join("");
    };

    const pintarChips = () => {
        chips.innerHTML = Object.entries(CATEGORIAS).map(([clave, nombre]) =>
            `<button class="chip" data-cat="${clave}" aria-pressed="${clave === categoria}">
                ${nombre} · ${PAISES[pais][clave].length}</button>`).join("");
    };

    const elegirPais = (clave) => {
        pais = clave;
        tabs.querySelectorAll(".tab").forEach((t) => {
            const activa = t.dataset.pais === clave;
            t.setAttribute("aria-selected", activa);
            t.tabIndex = activa ? 0 : -1;
        });
        titulo.innerHTML = `Cocina de <em>${PAISES[clave].nombre}</em>`;
        enlace.href = `pages/pais.html?pais=${clave}`;
        pintarChips();
        pintarPlatos();
        moverIndicador();
    };

    tabs.addEventListener("click", (e) => {
        const tab = e.target.closest(".tab");
        if (tab) elegirPais(tab.dataset.pais);
    });

    // Flechas izquierda/derecha para cambiar de país con el teclado
    tabs.addEventListener("keydown", (e) => {
        const paso = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!paso) return;
        const nuevo = claves[(claves.indexOf(pais) + paso + claves.length) % claves.length];
        elegirPais(nuevo);
        document.getElementById(`tab-${nuevo}`).focus();
    });

    chips.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        categoria = chip.dataset.cat;
        pintarChips();
        pintarPlatos();
    });

    elegirPais(pais);
    addEventListener("resize", moverIndicador);
    document.fonts?.ready.then(moverIndicador);   // la tipografía cambia el ancho de las pestañas
})();

/* ---------- 4. Plato estrella ---------- */
(() => {
    const { titulo, puntaje, evaluaciones, img, parrafos } = SITIO.plato.estrella;
    document.getElementById("estrella-titulo").textContent = titulo;
    document.getElementById("estrella-puntaje").textContent =
        `${puntaje} / 5 · según ${evaluaciones.toLocaleString("es-CO")} evaluaciones`;
    document.getElementById("estrella-texto").innerHTML = parrafos.map((p) => `<p>${p}</p>`).join("");
    const foto = document.getElementById("estrella-img");
    foto.src = `${RAIZ}img/${img}`;
    foto.alt = titulo;
})();

/* ---------- 5. Platos del día + modal ---------- */
(() => {
    const contenedor = document.getElementById("platos-dia");
    const modal = document.getElementById("modal-plato");

    contenedor.innerHTML = SITIO.platosDelDia.map((plato, i) => `
        <button class="dia-card reveal" style="--i:${i}" data-indice="${i}" aria-haspopup="dialog">
            <figure><img src="${RAIZ}img/${plato.img}" alt="${plato.titulo}" loading="lazy"></figure>
            <div class="dia-info">
                <small>${plato.tipo}</small>
                <h3>${plato.titulo}</h3>
                <span class="puntaje"><span class="estrellas">★</span> ${plato.puntaje}/5</span>
            </div>
        </button>`).join("");

    let botonOrigen = null;   // para devolver el foco al cerrar

    const abrir = (plato, origen) => {
        botonOrigen = origen;
        modal.querySelector(".modal-header").textContent = plato.titulo;
        modal.querySelector("img").src = `${RAIZ}img/${plato.img}`;
        modal.querySelector("img").alt = plato.titulo;
        modal.querySelector(".modal-tipo").textContent = plato.tipo;
        modal.querySelector(".modal-descripcion").textContent = plato.descripcion;
        modal.classList.add("abierto");
        modal.querySelector(".cerrar").focus();
    };

    const cerrar = () => {
        modal.classList.remove("abierto");
        botonOrigen?.focus();
    };

    contenedor.addEventListener("click", (e) => {
        const tarjeta = e.target.closest(".dia-card");
        if (tarjeta) abrir(SITIO.platosDelDia[tarjeta.dataset.indice], tarjeta);
    });

    modal.addEventListener("click", (e) => {
        // Cierra con la X o al hacer clic en el fondo oscuro
        if (e.target === modal || e.target.closest(".cerrar")) cerrar();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("abierto")) cerrar();
    });
})();

/* ---------- 6. Galería en movimiento ---------- */
(() => {
    const fotos = SITIO.galeria.map(({ img, alt }) =>
        `<img src="${RAIZ}img/${img}" alt="${alt}" loading="lazy">`);
    crearMarquesina(document.getElementById("galeria-fila-1"), fotos);
    crearMarquesina(document.getElementById("galeria-fila-2"), [...fotos].reverse());
})();

/* ---------- 7. Descargar el menú ---------- */
document.getElementById("btn-descargar")?.addEventListener("click", () => {
    const lineas = [`${SITIO.nombre.toUpperCase()} — MENÚ COMPLETO`, ""];
    claves.forEach((clave) => {
        lineas.push(`== ${PAISES[clave].nombre.toUpperCase()} ==`);
        Object.entries(CATEGORIAS).forEach(([cat, nombre]) => {
            lineas.push(`${nombre}:`, ...PAISES[clave][cat].map((p) => `  - ${p.nombre}`));
        });
        lineas.push("");
    });

    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([lineas.join("\n")], { type: "text/plain;charset=utf-8" }));
    enlace.download = "menu-sabores-globales.txt";
    enlace.click();
    URL.revokeObjectURL(enlace.href);
});
