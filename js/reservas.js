/**
 * reservas.js
 * ---------------------------------------------------------------
 * Reserva de mesa (sección #mesa del inicio):
 *   - Las horas disponibles dependen del día elegido (SITIO.horario).
 *   - Valida los campos y guarda la reserva en este navegador (localStorage).
 *   - Muestra la confirmación y permite avisar al restaurante por WhatsApp.
 *   - Lista "Mis reservas" con opción de cancelar.
 * Nota: no hay servidor; la reserva se confirma enviando el mensaje por WhatsApp.
 */
(() => {
    const formulario = document.getElementById("form-reserva");
    if (!formulario) return;

    const caja = document.getElementById("caja-reserva");        // contiene formulario y confirmación
    const listaReservas = document.getElementById("mis-reservas");
    const campos = {
        nombre: formulario.elements.nombre,
        telefono: formulario.elements.telefono,
        personas: formulario.elements.personas,
        fecha: formulario.elements.fecha,
        hora: formulario.elements.hora,
        nota: formulario.elements.nota,
    };
    const CLAVE = "sg_reservas";

    /* ---------- Utilidades de fecha ---------- */
    const dosDigitos = (n) => String(n).padStart(2, "0");
    const aTexto = (d) => `${d.getFullYear()}-${dosDigitos(d.getMonth() + 1)}-${dosDigitos(d.getDate())}`;
    const aFecha = (texto) => {                      // "2026-12-24" -> Date local (sin desfase de zona horaria)
        const [a, m, d] = texto.split("-").map(Number);
        return new Date(a, m - 1, d);
    };
    const fechaLarga = (texto) =>
        aFecha(texto).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
    const hoyTexto = aTexto(new Date());

    campos.fecha.min = hoyTexto;

    // Si hay sesión iniciada, se rellena el nombre
    const usuario = sesion.obtener();
    if (usuario) campos.nombre.value = usuario.nombre;

    /* ---------- Horas según el día ---------- */
    /** Turnos de una hora desde que abre hasta una hora antes de cerrar. */
    const llenarHoras = () => {
        campos.hora.innerHTML = '<option value="" disabled selected>Elige la hora</option>';
        if (!campos.fecha.value) return;

        const { abre, cierra } = SITIO.horario[aFecha(campos.fecha.value).getDay()];
        const horaActual = new Date().getHours();
        const esHoy = campos.fecha.value === hoyTexto;

        for (let h = abre; h < cierra; h++) {
            if (esHoy && h <= horaActual) continue;           // turnos que ya pasaron
            campos.hora.add(new Option(fmtHora(h), h));
        }
        if (campos.hora.options.length === 1) {
            campos.hora.options[0].textContent = "Sin turnos disponibles ese día";
        }
    };

    campos.fecha.addEventListener("change", llenarHoras);

    /* ---------- Validación ---------- */
    const mostrarError = (campo, mensaje) => {
        const contenedor = campo.closest(".campo");
        contenedor.classList.toggle("con-error", Boolean(mensaje));
        contenedor.querySelector(".error-campo").textContent = mensaje;
        return !mensaje;
    };

    const validar = () => {
        const telefono = campos.telefono.value.replace(/[\s\-().+]/g, "");
        const resultados = [
            mostrarError(campos.nombre, campos.nombre.value.trim().length < 2 ? "Escribe tu nombre." : ""),
            mostrarError(campos.telefono, !/^\d{7,15}$/.test(telefono) ? "Escribe un teléfono válido." : ""),
            mostrarError(campos.personas, !campos.personas.value ? "Elige cuántas personas." : ""),
            mostrarError(campos.fecha, !campos.fecha.value || campos.fecha.value < hoyTexto ? "Elige una fecha desde hoy." : ""),
            mostrarError(campos.hora, !campos.hora.value ? "Elige una hora." : ""),
        ];
        return resultados.every(Boolean);
    };

    // Limpia el error de un campo apenas el usuario lo corrige
    formulario.addEventListener("input", (e) => {
        if (e.target.closest(".campo")) mostrarError(e.target, "");
    });

    /* ---------- Reservas guardadas ---------- */
    const leerReservas = () => almacen.leer(CLAVE, []).filter((r) => r.fecha >= hoyTexto);

    const pintarReservas = () => {
        const reservas = leerReservas();
        listaReservas.hidden = reservas.length === 0;
        listaReservas.innerHTML = `<h4>Mis reservas en este dispositivo</h4><ul>${reservas.map((r) => `
            <li><span>${fechaLarga(r.fecha)} · ${fmtHora(r.hora)} · ${r.personas} pers.</span>
                <button type="button" data-id="${r.id}">Cancelar</button></li>`).join("")}</ul>`;
    };

    listaReservas.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-id]");
        if (!boton) return;
        almacen.guardar(CLAVE, leerReservas().filter((r) => String(r.id) !== boton.dataset.id));
        pintarReservas();
    });

    /* ---------- Confirmación ---------- */
    const mostrarConfirmacion = (r) => {
        const mensaje = `Hola ${SITIO.nombre}, quiero confirmar mi reserva: ${r.nombre}, ` +
            `${r.personas} persona(s), ${fechaLarga(r.fecha)} a las ${fmtHora(r.hora)}.` +
            (r.nota ? ` Nota: ${r.nota}` : "");

        formulario.hidden = true;
        const confirmacion = document.createElement("div");
        confirmacion.className = "confirmacion";
        confirmacion.innerHTML = `
            <div class="check">✓</div>
            <h3>¡Reserva registrada!</h3>
            <p>Para dejarla confirmada, avísanos por WhatsApp.</p>
            <div class="resumen-reserva">
                <div><span>A nombre de</span><strong>${escaparHTML(r.nombre)}</strong></div>
                <div><span>Personas</span><strong>${r.personas}</strong></div>
                <div><span>Fecha</span><strong>${fechaLarga(r.fecha)}</strong></div>
                <div><span>Hora</span><strong>${fmtHora(r.hora)}</strong></div>
            </div>
            <div class="acciones-confirmacion">
                <a class="btn btn-primario" target="_blank" rel="noopener"
                   href="https://wa.me/${SITIO.telefono}?text=${encodeURIComponent(mensaje)}">Confirmar por WhatsApp</a>
                <button class="btn btn-oscuro" type="button">Hacer otra reserva</button>
            </div>`;
        caja.prepend(confirmacion);

        confirmacion.querySelector("button").addEventListener("click", () => {
            confirmacion.remove();
            formulario.reset();
            if (usuario) campos.nombre.value = usuario.nombre;
            llenarHoras();
            formulario.hidden = false;
        });
    };

    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!validar()) return;

        const reserva = {
            id: Date.now(),
            nombre: campos.nombre.value.trim(),
            telefono: campos.telefono.value.trim(),
            personas: Number(campos.personas.value),
            fecha: campos.fecha.value,
            hora: Number(campos.hora.value),
            nota: campos.nota.value.trim(),
        };
        almacen.guardar(CLAVE, [...leerReservas(), reserva]);
        pintarReservas();
        mostrarConfirmacion(reserva);
    });

    llenarHoras();
    pintarReservas();
})();
