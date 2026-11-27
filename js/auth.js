/**
 * auth.js
 * ---------------------------------------------------------------
 * Inicio de sesión y registro (pages/login.html y pages/registro.html).
 *
 * DEMO SIN SERVIDOR: las cuentas se guardan solo en este navegador
 * (localStorage). La contraseña nunca se guarda en texto plano: se guarda
 * su huella SHA-256 con una "sal" aleatoria. Esto sirve para probar el flujo,
 * pero NO reemplaza a un backend real con autenticación segura.
 */
(() => {
    const formulario = document.querySelector("form[data-auth]");
    if (!formulario) return;

    const modo = formulario.dataset.auth;               // "login" o "registro"
    const aviso = formulario.querySelector(".aviso-form");
    const CLAVE_USUARIOS = "sg_usuarios";

    /** Huella SHA-256 (hexadecimal) de la contraseña con su sal. */
    async function huella(contrasena, sal) {
        const bytes = new TextEncoder().encode(sal + contrasena);
        const resumen = await crypto.subtle.digest("SHA-256", bytes);
        return [...new Uint8Array(resumen)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }

    const salAleatoria = () =>
        [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");

    const mostrarError = (campo, mensaje) => {
        const contenedor = campo.closest(".campo");
        contenedor.classList.toggle("con-error", Boolean(mensaje));
        contenedor.querySelector(".error-campo").textContent = mensaje;
        return !mensaje;
    };

    const decir = (texto, tipo) => {
        aviso.textContent = texto;
        aviso.className = `aviso-form ${tipo}`;
    };

    const campos = Object.fromEntries([...formulario.elements].filter((e) => e.name).map((e) => [e.name, e]));

    formulario.addEventListener("input", (e) => {
        if (e.target.closest(".campo")) mostrarError(e.target, "");
        decir("", "");
    });

    formulario.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!window.crypto?.subtle) {
            decir("Tu navegador no permite crear cuentas en modo local.", "error");
            return;
        }

        const correo = campos.correo.value.trim().toLowerCase();
        const contrasena = campos.contrasena.value;

        const validos = [
            mostrarError(campos.correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ? "" : "Escribe un correo válido."),
            mostrarError(campos.contrasena, contrasena.length >= 6 ? "" : "Mínimo 6 caracteres."),
        ];
        if (modo === "registro") {
            validos.push(mostrarError(campos.nombre, campos.nombre.value.trim().length >= 2 ? "" : "Escribe tu nombre."));
        }
        if (!validos.every(Boolean)) return;

        const usuarios = almacen.leer(CLAVE_USUARIOS, {});

        if (modo === "registro") {
            if (usuarios[correo]) {
                mostrarError(campos.correo, "Ese correo ya está registrado.");
                return;
            }
            const sal = salAleatoria();
            usuarios[correo] = { nombre: campos.nombre.value.trim(), sal, huella: await huella(contrasena, sal) };
            if (!almacen.guardar(CLAVE_USUARIOS, usuarios)) {
                decir("No se pudo guardar la cuenta (¿modo privado?).", "error");
                return;
            }
            sesion.iniciar({ nombre: usuarios[correo].nombre, correo });
            decir("¡Cuenta creada! Entrando…", "ok");
        } else {
            const usuario = usuarios[correo];
            if (!usuario || usuario.huella !== await huella(contrasena, usuario.sal)) {
                decir("Correo o contraseña incorrectos.", "error");
                return;
            }
            sesion.iniciar({ nombre: usuario.nombre, correo });
            decir(`¡Hola, ${usuario.nombre}! Entrando…`, "ok");
        }

        setTimeout(() => (location.href = "../index.html"), 900);
    });
})();
