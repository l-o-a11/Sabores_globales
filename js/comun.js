/**
 * comun.js
 * ---------------------------------------------------------------
 * Utilidades compartidas por TODAS las páginas:
 *   - RAIZ: prefijo para llegar a /img desde la página actual.
 *   - almacen: lectura/escritura segura en localStorage.
 *   - escaparHTML: evita inyectar HTML cuando se muestran textos escritos por el usuario.
 *   - sesion: usuario que inició sesión (demo, guardado en el navegador).
 *   - Horarios (fmtHora, ahoraEnLocal) usados por horario.js y reservas.js.
 *   - Tarjetas de plato y marquesinas.
 * Debe cargarse DESPUÉS de data/paises.js y data/sitio.js.
 */

/** "" en index.html y "../" en las páginas dentro de /pages (ver <body data-raiz>). */
const RAIZ = document.body.dataset.raiz || "";

/* ---------- Almacenamiento (localStorage) ---------- */
const almacen = {
    leer(clave, defecto) {
        try {
            const valor = localStorage.getItem(clave);
            return valor ? JSON.parse(valor) : defecto;
        } catch {
            return defecto;             // modo privado o datos dañados
        }
    },
    guardar(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
            return true;
        } catch {
            return false;
        }
    },
};

/** Convierte un texto en HTML seguro (para nombres y comentarios escritos por el usuario). */
const escaparHTML = (texto) =>
    String(texto).replace(/[&<>"']/g, (c) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Sesión (demo sin servidor) ---------- */
const sesion = {
    obtener: () => almacen.leer("sg_sesion", null),
    iniciar: (usuario) => almacen.guardar("sg_sesion", usuario),
    cerrar: () => localStorage.removeItem("sg_sesion"),
};

/** Cambia "Iniciar sesión" por "Hola, Nombre · Salir" cuando hay sesión. */
(function pintarCuenta() {
    const zona = document.querySelector("[data-cuenta]");
    const usuario = sesion.obtener();
    if (!zona || !usuario) return;

    const primerNombre = escaparHTML(usuario.nombre.split(" ")[0]);
    zona.innerHTML = `<span class="saludo">Hola, ${primerNombre}</span>
                      <button class="btn-salir" type="button">Salir</button>`;
    zona.querySelector("button").addEventListener("click", () => {
        sesion.cerrar();
        location.reload();
    });
})();

/* ---------- Horas ---------- */

/** 19 -> "7:00 pm", 24 -> "12:00 am". */
const fmtHora = (hora) => {
    const h = hora % 24;
    const sufijo = h >= 12 ? "pm" : "am";
    return `${h % 12 || 12}:00 ${sufijo}`;
};

/** Día de la semana (0 = domingo) y hora decimal en la zona horaria del restaurante. */
function ahoraEnLocal() {
    const partes = new Intl.DateTimeFormat("en-US", {
        timeZone: SITIO.zonaHoraria, weekday: "short", hour: "numeric",
        minute: "numeric", hourCycle: "h23",
    }).formatToParts(new Date());
    const dato = (tipo) => partes.find((p) => p.type === tipo).value;
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(dato("weekday"));
    return { dia, hora: Number(dato("hour")) + Number(dato("minute")) / 60 };
}

/* ---------- Tarjetas de plato ---------- */

/** HTML de una tarjeta de plato. Si la foto no existe, el marcador lo pone el listener de abajo. */
const crearTarjetaPlato = ({ nombre, img }, indice = 0) => `
    <figure class="plato-card entra" style="--i:${indice}">
        <div class="plato-foto" data-inicial="${escaparHTML(nombre.charAt(0))}">
            <img src="${RAIZ}img/${escaparHTML(img)}" alt="${escaparHTML(nombre)}" loading="lazy">
        </div>
        <figcaption>${escaparHTML(nombre)}</figcaption>
    </figure>`;

// Las imágenes que faltan en /img no se ven rotas: se muestra la inicial del plato.
// (El evento "error" no sube por el DOM, por eso se escucha en la fase de captura.)
document.addEventListener("error", (e) => {
    const foto = e.target.tagName === "IMG" && e.target.closest(".plato-foto");
    if (!foto) return;
    foto.classList.add("sin-foto");
    e.target.remove();
}, true);

/* ---------- Marquesinas ---------- */

/** Llena un contenedor .marquesina con una pista duplicada para que el bucle sea continuo. */
function crearMarquesina(contenedor, elementosHTML) {
    const lote = elementosHTML.join("");
    contenedor.innerHTML =
        `<div class="marquesina-pista">${lote}${lote}</div>` +
        `<div class="marquesina-pista" aria-hidden="true">${lote}${lote}</div>`;
}
