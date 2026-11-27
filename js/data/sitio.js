/**
 * data/sitio.js
 * ---------------------------------------------------------------
 * Datos del restaurante (contacto, horario, platos del día,
 * reseñas iniciales y fotos de la galería).
 * Para cambiar un teléfono, un horario o una reseña de ejemplo
 * solo hay que editar este archivo.
 */
const SITIO = {
    nombre: "Sabores Globales",
    telefono: "573101234567",              // formato internacional (para WhatsApp)
    telefonoVisible: "+57 310 123 4567",
    direccion: "Calle 123 #45-67, Barrio Central, Bogotá, Colombia",
    zonaHoraria: "America/Bogota",
    facebook: "https://facebook.com/saboresglobales",
    instagram: "https://instagram.com/saboresglobales",
    parqueadero: "También contamos con plazas de aparcamiento para tu comodidad en nuestra sede principal. El estacionamiento más cercano es Parqueadero La Clarita, a 183 metros.",

    /** Horario por día. El índice coincide con Date.getDay(): 0 = domingo.
     *  "abre" y "cierra" van en horas de 24 h (24 = medianoche). */
    horario: [
        { dia: "Domingo",   abre: 20, cierra: 24 },
        { dia: "Lunes",     abre: 19, cierra: 23 },
        { dia: "Martes",    abre: 19, cierra: 23 },
        { dia: "Miércoles", abre: 19, cierra: 23 },
        { dia: "Jueves",    abre: 19, cierra: 23 },
        { dia: "Viernes",   abre: 19, cierra: 23 },
        { dia: "Sábado",    abre: 20, cierra: 23 },
    ],

    /** Platos del día (se muestran como tarjetas y abren una ventana con el detalle). */
    platosDelDia: [
        { titulo: "Soupe à l’Oignon", tipo: "Entrada", puntaje: "4.0", img: "Soupe à l’Oignon.jpg",
          descripcion: "Sopa de cebolla caramelizada con caldo de res y vino blanco, gratinada con queso gruyère y pan tostado." },
        { titulo: "Boeuf Bourguignon", tipo: "Plato principal", puntaje: "4.2", img: "Boeuf Bourguignon.jpg",
          descripcion: "Guiso de carne de res cocida lentamente en vino tinto de Borgoña con champiñones, zanahorias y cebollitas perla." },
        { titulo: "Crème Brûlée", tipo: "Postre", puntaje: "4.2", img: "Crème Brûlée.jpg",
          descripcion: "Crema de vainilla horneada con una costra de azúcar caramelizada en la parte superior." },
        { titulo: "Kir Royal", tipo: "Bebida", puntaje: "4.4", img: "Kir Royal.jpg",
          descripcion: "Un cóctel elegante hecho con champán y licor de cassis (grosella negra)." },
    ],

    /** Fotos de la galería (carpeta img/). */
    galeria: [
        { img: "comida 1.jpg", alt: "Katsu curry con arroz" },
        { img: "comida2.jpg",  alt: "Salteado de res con papas" },
        { img: "comida3.jpg",  alt: "Lasaña gratinada" },
        { img: "comida4.jpg",  alt: "Nachos con guacamole" },
        { img: "comida5.jpg",  alt: "Burrito de pollo" },
        { img: "comida6.jpg",  alt: "Pasta cremosa con carne" },
        { img: "pizza.jpg",    alt: "Pizza de la casa" },
        { img: "chef.jpg",     alt: "Nuestra chef en la cocina" },
    ],

    /** Reseñas de ejemplo. "estrellas" es opcional (1 a 5). */
    resenas: [
        { nombre: "Luca", estrellas: 5, avatar: "persona1.jpg",
          texto: "¡Una experiencia gastronómica increíble! Visitar Sabores Globales fue una de las mejores decisiones que he tomado. La variedad de platos internacionales es impresionante, cada uno con sabores auténticos y bien preparados." },
        { nombre: "Emma", estrellas: 4, avatar: "persona2.jpg",
          texto: "¡Una experiencia gastronómica increíble! La variedad de platos internacionales es impresionante, cada uno con sabores auténticos y bien preparados." },
        { nombre: "Patricia", estrellas: 4, avatar: "persona3.jpg",
          texto: "¡Una experiencia gastronómica increíble! Visitar Sabores Globales fue una de las mejores decisiones que he tomado." },
        { nombre: "لويسا فريد", estrellas: null,
          texto: "La comida es increíble, con sabores auténticos de distintas partes del mundo. Para mí, lo mejor es el ramen japonés y el curry tailandés, ¡simplemente espectaculares!" },
        { nombre: "Berry Kuphal", estrellas: null,
          texto: "El restaurante ofrece una gran variedad de platillos de diferentes países, y la mayoría están muy bien preparados. El ambiente es agradable, el servicio es rápido y los precios son razonables." },
    ],

    plato: {
        estrella: {
            titulo: "Pizza de la casa", puntaje: "4.2", evaluaciones: 5984, img: "pizza.jpg",
            parrafos: [
                "Una explosión de ingredientes seleccionados de cada rincón del mundo. Comenzamos con una base crujiente y dorada al horno de piedra, untada con nuestra salsa de tomate casera, enriquecida con especias mediterráneas.",
                "Luego, añadimos una mezcla de quesos artesanales: el cremoso mozzarella italiano, el intenso gouda holandés y un toque de feta griego. Sobre esta base colocamos finas lonjas de jamón serrano español, champiñones portobello y aceitunas negras kalamata.",
            ],
        },
    },
};
