/**
 * horario.js
 * ---------------------------------------------------------------
 * Tabla de horario con el día de hoy resaltado y el aviso
 * "Abierto ahora / Cerrado" (se actualiza cada minuto).
 * Los horarios salen de SITIO.horario (data/sitio.js).
 */
(() => {
    const lista = document.getElementById("tabla-horario");
    const estado = document.getElementById("estado-local");
    if (!lista || !estado) return;

    // Se muestra de lunes a domingo (SITIO.horario empieza en domingo)
    const orden = [1, 2, 3, 4, 5, 6, 0];

    const pintar = () => {
        const { dia, hora } = ahoraEnLocal();
        const hoy = SITIO.horario[dia];

        lista.innerHTML = orden.map((i) => {
            const d = SITIO.horario[i];
            return `<li class="${i === dia ? "hoy" : ""}">
                        <span>${d.dia}</span><span>${fmtHora(d.abre)} – ${fmtHora(d.cierra)}</span>
                    </li>`;
        }).join("");

        const abierto = hora >= hoy.abre && hora < hoy.cierra;
        estado.className = `estado-local ${abierto ? "abierto" : "cerrado"}`;

        if (abierto) {
            estado.textContent = `Abierto ahora · cierra a las ${fmtHora(hoy.cierra)}`;
        } else if (hora < hoy.abre) {
            estado.textContent = `Cerrado · abre hoy a las ${fmtHora(hoy.abre)}`;
        } else {
            const manana = SITIO.horario[(dia + 1) % 7];
            estado.textContent = `Cerrado · abre ${manana.dia.toLowerCase()} a las ${fmtHora(manana.abre)}`;
        }
    };

    pintar();
    setInterval(pintar, 60000);
})();
