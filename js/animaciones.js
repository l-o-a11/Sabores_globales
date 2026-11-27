/**
 * animaciones.js
 * ---------------------------------------------------------------
 * Movimiento de la página, inspirado en rüpal.de:
 *   1. Barra y porcentaje de progreso de lectura.
 *   2. Encabezado: se oculta al bajar y reaparece al subir.
 *   3. Aparición de elementos al entrar en pantalla (.reveal, .img-reveal, .reveal-grupo).
 *   4. Contadores animados ([data-contador]).
 *   5. Texto que se enciende palabra por palabra al hacer scroll (.texto-palabras).
 *   6. Parallax suave ([data-parallax="0.1"]).
 * Respeta "reducir movimiento" del sistema.
 *
 * IMPORTANTE: se carga el ÚLTIMO en cada página, para que ya existan los
 * elementos que crean los demás scripts.
 */
(() => {
    const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limitar = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));

    /* ---------- 3. Aparición al entrar en pantalla ---------- */
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target);
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });

    document.querySelectorAll(".reveal, .img-reveal, .reveal-grupo").forEach((el) => {
        if (reducir) el.classList.add("visible");
        else observador.observe(el);
    });

    /* ---------- 4. Contadores ---------- */
    const animarContador = (el) => {
        const meta = parseFloat(el.dataset.contador);
        const decimales = Number(el.dataset.decimales || 0);
        const duracion = 1800;
        const inicio = performance.now();

        const paso = (ahora) => {
            const t = limitar((ahora - inicio) / duracion);
            const suave = 1 - Math.pow(1 - t, 3);              // frena al final
            el.textContent = (meta * suave).toFixed(decimales);
            if (t < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
    };

    const observadorContadores = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            animarContador(entrada.target);
            observadorContadores.unobserve(entrada.target);
        });
    }, { threshold: 0.6 });

    document.querySelectorAll("[data-contador]").forEach((el) => {
        if (reducir) el.textContent = Number(el.dataset.contador).toFixed(Number(el.dataset.decimales || 0));
        else observadorContadores.observe(el);
    });

    /* ---------- 5. Texto palabra por palabra ---------- */
    const bloquesTexto = [...document.querySelectorAll(".texto-palabras")].map((bloque) => {
        bloque.querySelectorAll("p").forEach((p) => {
            p.innerHTML = p.textContent.trim().split(/\s+/)
                .map((palabra) => `<span class="palabra${reducir ? " encendida" : ""}">${escaparHTML(palabra)}</span>`)
                .join(" ");
        });
        return { bloque, palabras: [...bloque.querySelectorAll(".palabra")] };
    });

    /* ---------- 6. Parallax ---------- */
    const elementosParallax = reducir ? [] : [...document.querySelectorAll("[data-parallax]")];

    /* ---------- 1, 2, 5, 6. Todo lo que depende del scroll (un solo listener) ---------- */
    const barra = document.querySelector(".progreso-barra");
    const porcentaje = document.querySelector(".progreso-pct");
    const encabezado = document.getElementById("encabezado");
    let ultimoY = scrollY;
    let pendiente = false;

    const actualizar = () => {
        pendiente = false;
        const y = scrollY;
        const alto = innerHeight;

        // Progreso de lectura
        const total = document.documentElement.scrollHeight - alto;
        const progreso = total > 0 ? limitar(y / total) : 0;
        barra?.style.setProperty("--p", progreso);
        if (porcentaje) porcentaje.textContent = `${Math.round(progreso * 100)} %`;

        // Encabezado: fondo al bajar un poco; se oculta al bajar y vuelve al subir
        if (encabezado) {
            const menuAbierto = document.body.classList.contains("menu-abierto");
            encabezado.classList.toggle("fijo", y > 40);
            encabezado.classList.toggle("oculto", y > ultimoY && y > 320 && !menuAbierto);
        }
        ultimoY = y;

        // Parallax: cada elemento se mueve según su distancia al centro de la pantalla
        elementosParallax.forEach((el) => {
            const caja = el.getBoundingClientRect();
            const centro = caja.top + caja.height / 2 - alto / 2;
            el.style.translate = `0 ${(-centro * Number(el.dataset.parallax)).toFixed(1)}px`;
        });

        // Palabras que se encienden
        if (!reducir) {
            bloquesTexto.forEach(({ bloque, palabras }) => {
                const caja = bloque.getBoundingClientRect();
                const avance = limitar((alto * 0.85 - caja.top) / (caja.height + alto * 0.35));
                const encendidas = Math.round(avance * palabras.length);
                palabras.forEach((p, i) => p.classList.toggle("encendida", i < encendidas));
            });
        }
    };

    const pedirActualizacion = () => {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(actualizar);
    };

    addEventListener("scroll", pedirActualizacion, { passive: true });
    addEventListener("resize", pedirActualizacion);
    actualizar();
})();
