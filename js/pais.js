/**
 * pais.js
 * ---------------------------------------------------------------
 * Dibuja el menú de un país en pages/pais.html.
 * El país se toma de la URL:  pais.html?pais=colombia
 * y sus datos salen de data/paises.js (que debe cargarse antes).
 */
(() => {
    const contenedor = document.getElementById("menu-pais");
    const clave = new URLSearchParams(location.search).get("pais");

    // País inexistente o sin parámetro: mensaje y enlace de regreso.
    if (!Object.hasOwn(PAISES, clave)) {
        contenedor.innerHTML = `
            <div class="contenedor aviso-pais">
                <h1>País no encontrado</h1>
                <a class="btn btn-primario" href="../index.html#paises">Ver todos los países</a>
            </div>`;
        return;
    }

    const pais = PAISES[clave];
    const claves = Object.keys(PAISES);
    const total = Object.keys(CATEGORIAS).reduce((suma, cat) => suma + pais[cat].length, 0);
    const vecino = (paso) => claves[(claves.indexOf(clave) + paso + claves.length) % claves.length];

    document.title = `${pais.nombre} · Menú · Sabores Globales`;

    /** Una categoría: título numerado + cuadrícula de tarjetas. */
    const crearCategoria = (cat, titulo, numero) => `
        <section class="categoria-bloque" id="cat-${cat}">
            <h2 class="reveal"><small>${String(numero).padStart(2, "0")}</small>${titulo}</h2>
            <div class="grid-platos">${pais[cat].map(crearTarjetaPlato).join("")}</div>
        </section>`;

    contenedor.innerHTML = `
        <header class="pais-hero">
            <div class="contenedor">
                <p class="sobretitulo reveal">Menú por país</p>
                <h1 class="reveal-grupo"><span class="linea-mask"><span>cocina de <em>${pais.nombre}</em></span></span></h1>
                <p class="pais-meta reveal" style="--i:2">${total} platos · ${Object.keys(CATEGORIAS).length} categorías</p>
                <div class="pais-acciones reveal" style="--i:3">
                    <button class="btn btn-primario" type="button" id="btn-imprimir">Imprimir / guardar PDF</button>
                    <a class="btn btn-fantasma" href="../index.html#mesa">Reservar mesa</a>
                </div>
            </div>
        </header>

        <nav class="nav-categorias" aria-label="Categorías del menú">
            <div class="contenedor">
                <div class="chips">
                    ${Object.entries(CATEGORIAS).map(([cat, titulo]) =>
                        `<a class="chip" href="#cat-${cat}" aria-pressed="false" data-cat="${cat}">${titulo}</a>`).join("")}
                </div>
            </div>
        </nav>

        <div class="contenedor">
            ${Object.entries(CATEGORIAS).map(([cat, titulo], i) => crearCategoria(cat, titulo, i + 1)).join("")}

            <nav class="pais-nav" aria-label="Otros países">
                <a href="pais.html?pais=${vecino(-1)}"><small>← Anterior</small><strong>${PAISES[vecino(-1)].nombre}</strong></a>
                <a class="siguiente" href="pais.html?pais=${vecino(1)}"><small>Siguiente →</small><strong>${PAISES[vecino(1)].nombre}</strong></a>
            </nav>
        </div>`;

    document.getElementById("btn-imprimir").addEventListener("click", () => print());

    // El chip de la categoría que se está leyendo se resalta al hacer scroll
    const chips = [...contenedor.querySelectorAll(".chip")];
    const espia = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (!e.isIntersecting) return;
            chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.cat === e.target.id.slice(4)));
        });
    }, { rootMargin: "-40% 0px -55% 0px" });
    contenedor.querySelectorAll(".categoria-bloque").forEach((b) => espia.observe(b));
})();
