# Sabores Globales

Sitio web de un restaurante de cocina internacional. Presenta el menú de **10 países**
(Colombia, Costa Rica, Italia, Francia, Portugal, España, México, Argentina, Ecuador y Alemania),
con reserva de mesa, galería, horario en vivo, reseñas y cuentas de usuario.

Es un sitio **estático**: solo HTML, CSS y JavaScript puro. No usa frameworks ni necesita
instalar o compilar nada.

---

## Cómo ejecutarlo

1. Abre la carpeta del proyecto.
2. Haz doble clic en `index.html` (o usa la extensión **Live Server** de VS Code).

> Funciona abriendo los archivos directamente porque los scripts son normales (no módulos ES).
> Las tipografías (Playfair Display y DM Sans) se cargan desde Google Fonts; sin internet
> se usan Georgia y la fuente del sistema.

---

## Qué hace el sitio

| Función | Cómo funciona |
|---|---|
| **Explorador de menú** | Pestañas por país + categorías (platos, acompañamientos, bebidas, postres). |
| **Reserva de mesa** | Los turnos dependen del día elegido y del horario del local. Valida los campos, guarda la reserva en el navegador, permite cancelarla y confirmarla por **WhatsApp**. |
| **Horario en vivo** | Resalta el día de hoy y muestra "Abierto ahora / Cerrado" (hora de Bogotá). |
| **Reseñas** | Promedio calculado, "ver más comentarios" y formulario para agregar la propia (se guarda en el navegador). |
| **Cuentas** | Registro e inicio de sesión de **demostración** (ver limitaciones). |
| **Galería** | Mosaico con visor ampliado (flechas y Esc) y vista previa de la foto del cliente. |
| **Menú por país** | `pages/pais.html?pais=italia`: una sola plantilla para los 10 países, con botón de imprimir / guardar PDF. |
| **Descargar menú** | Genera un `.txt` con todo el menú. |

### Animaciones (inspiradas en rüpal.de)

Progreso de lectura (barra y porcentaje) · encabezado que se oculta al bajar y reaparece al subir ·
menú móvil en pantalla completa · títulos que suben por líneas · fotos que se "destapan" ·
marquesinas infinitas (países y galería) · pestañas con indicador deslizante · contadores animados ·
texto que se enciende palabra por palabra · parallax suave.
Si el sistema tiene activado **"reducir movimiento"**, todo se muestra sin animar.

---

## Estructura del proyecto

```
Sabores_globales/
├── index.html              Inicio (todas las secciones)
├── README.md
├── .gitignore
│
├── pages/
│   ├── pais.html           Plantilla ÚNICA del menú de un país (?pais=italia)
│   ├── galeria.html        Galería + vista previa de foto del cliente
│   ├── login.html          Inicio de sesión
│   └── registro.html       Registro
│
├── css/                    Un archivo por responsabilidad
│   ├── base.css            Variables (colores, fuentes), reset, botones y formularios
│   ├── animaciones.css     Reveal, marquesinas, líneas que suben, indicador de scroll
│   ├── layout.css          Encabezado, menú, barra de progreso y pie
│   ├── home.css            Secciones del inicio
│   ├── carta.css           Tarjetas de plato, chips y página de país
│   ├── galeria.css         Mosaico, visor y subida de foto
│   └── auth.css            Login y registro
│
├── js/
│   ├── data/
│   │   ├── paises.js       DATOS: países, platos e imágenes
│   │   └── sitio.js        DATOS: contacto, horario, platos del día, reseñas, galería
│   ├── comun.js            Utilidades (almacenamiento, sesión, horas, tarjetas de plato)
│   ├── menu.js             Menú hamburguesa
│   ├── home.js             Inicio: explorador, plato estrella, platos del día, galería
│   ├── horario.js          Horario y estado abierto/cerrado
│   ├── reservas.js         Reserva de mesa
│   ├── resenas.js          Reseñas
│   ├── pais.js             Dibuja el menú del país indicado en la URL
│   ├── galeria.js          Mosaico, visor y vista previa
│   ├── auth.js             Registro e inicio de sesión
│   └── animaciones.js      Progreso, reveal, contadores, palabras y parallax
│
└── img/                    Imágenes y video
```

### Orden de carga de los scripts

```
data/paises.js → data/sitio.js → comun.js → menu.js → (script de la página) → animaciones.js
```

`animaciones.js` va **siempre al final** para que ya existan los elementos que crean los demás scripts.

---

## Cómo cambiar el contenido

| Quiero cambiar... | Edito... |
|---|---|
| Un plato, o agregar un país | `js/data/paises.js` (la clave del país va en minúsculas y sin tildes: `"peru"`) |
| Teléfono, dirección, redes, horario | `js/data/sitio.js` |
| Platos del día, reseñas de ejemplo, fotos de galería | `js/data/sitio.js` |
| Colores o tipografías | Variables `:root` en `css/base.css` |

Los botones de países, la página de cada país, las cifras del inicio y el menú descargable se
actualizan solos al cambiar los datos.

---

## Convenciones

- Nombres de clases, archivos y comentarios en **español**.
- Cada archivo CSS/JS empieza con un comentario que explica para qué sirve.
- Los colores repetidos son variables CSS (`var(--rojo)`, `var(--crema)`...).
- Las rutas dentro de `pages/` suben un nivel (`../img/...`); `<body data-raiz>` le dice a los scripts dónde está `/img`.
- Todo texto escrito por el visitante se escapa antes de mostrarse (`escaparHTML` en `comun.js`).

---

## Limitaciones y pendientes

- **No hay servidor.** Reservas, reseñas y cuentas se guardan solo en el navegador de cada persona
  (`localStorage`): no se comparten entre dispositivos ni le llegan al restaurante. Por eso la reserva
  se confirma enviando un mensaje por WhatsApp.
- **Cuentas de demostración.** La contraseña no se guarda en texto plano (huella SHA-256 con sal), pero
  esto **no reemplaza** a un backend real con autenticación segura.
- **Subir imagen:** la foto del cliente solo se ve en su navegador; no se guarda.
- **Imágenes que faltan en `img/`:** estos platos ya estaban referenciados en las páginas originales,
  pero los archivos nunca se agregaron. Mientras tanto la tarjeta muestra la inicial del plato:

- **España** (13): `paella.jpg`, `gazpacho.jpg`, `tortilla.jpg`, `cocido-madrileno.jpg`, `pulpo-gallega.jpg`, `patatas-bravas.jpg`, `pimientos-padron.jpg`, `jamon-iberico.jpg`, `sangria.jpg`, `tinto-verano.jpg`, `churros.jpg`, `tarta-santiago.jpg`, `flan.jpg`
- **México** (13): `tacos.jpg`, `mole.jpg`, `chiles-en-nogada.jpg`, `cochinita.jpg`, `pozole.jpg`, `guacamole.jpg`, `elotes.jpg`, `frijoles-charros.jpg`, `jamaica.jpg`, `michelada.jpg`, `churros.jpg`, `capirotada.jpg`, `flan-napolitano.jpg`
- **Argentina** (14): `asado.jpg`, `milanesa.jpg`, `locro.jpg`, `humita.jpg`, `provoleta.jpg`, `chimichurri.jpg`, `ensalada-rusa.jpg`, `empanadas.jpg`, `mate.jpg`, `fernet.jpg`, `malbec.jpg`, `alfajores.jpg`, `pasta-frola.jpg`, `helado.jpg`
- **Ecuador** (12): `encebollado.jpg`, `ceviche.jpg`, `seco-de-chivo.jpg`, `bolon.jpg`, `guatita.jpg`, `tostado.jpg`, `maduros.jpg`, `canelazo.jpg`, `colada-morada.jpg`, `quesadillas.jpg`, `suspiros.jpg`, `pristiños.jpg`
- **Alemania** (14): `bratwurst.jpg`, `schnitzel.jpg`, `eisbein.jpg`, `kassler.jpg`, `kohlrouladen.jpg`, `spaetzle.jpg`, `kartoffelsalat.jpg`, `pretzel.jpg`, `cerveza-alemana.jpg`, `gluhwein.jpg`, `apfelschorle.jpg`, `strudel.jpg`, `schwarzwalder.jpg`, `stollen.jpg`

- **Imágenes de baja resolución:** casi todas miden ~236 px de ancho, por eso se muestran en tamaños
  medianos. Con fotos más grandes se verán más nítidas.
- **Nombres de archivo con errores:** `sancicho.jpg` (sancocho) y `samales.jpg` (tamales). Si los corriges,
  actualiza también `paises.js`.
- **Archivos pesados:** el video de portada pesa ~78 MB. Por eso solo se descarga en pantallas grandes
  (y sin "ahorro de datos"); conviene comprimirlo a menos de 10 MB.
- **Imágenes sin uso:** `QR.png`, `img-1carr.png`, `telefono.jpg`, `telefono.png`, `inicio_seccion.png`
  y la imagen de ChatGPT no se usan en ninguna página.
