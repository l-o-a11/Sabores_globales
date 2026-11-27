/**
 * data/paises.js
 * ---------------------------------------------------------------
 * Única fuente de datos del menú por país.
 *
 * Lo usan:
 *   - js/home.js  -> dibuja los botones de países en el inicio.
 *   - js/pais.js  -> dibuja la página de cada país (pages/pais.html?pais=<clave>).
 *
 * Para AGREGAR un país o un plato solo hay que editar este archivo:
 *   1. La clave (ej. "colombia") es la que va en la URL: pais.html?pais=colombia
 *      (en minúsculas, sin tildes ni espacios).
 *   2. "img" es el nombre del archivo dentro de la carpeta /img.
 *
 * Nota: es un script normal (no módulo) para que el sitio funcione
 * también abriendo los .html directamente con doble clic.
 */
const PAISES = {
    "colombia": {
        nombre: "Colombia",
        platos: [
            { nombre: "Bandeja paisa", img: "bandeja.jpg" },
            { nombre: "Ajiaco", img: "ajiaco.jpg" },
            { nombre: "Sancocho", img: "sancicho.jpg" },
            { nombre: "Tamales", img: "samales.jpg" },
            { nombre: "Lechona tolimense", img: "lechona.jpg" },
        ],
        acompanamientos: [
            { nombre: "Patacones", img: "patacones.jpg" },
            { nombre: "Empanadas colombianas", img: "empanada.jpg" },
            { nombre: "Buñuelos", img: "buñuelos.jpg" },
        ],
        bebidas: [
            { nombre: "Aguapanela", img: "aguapanela.jpg" },
            { nombre: "Lulada", img: "lulada.jpg" },
            { nombre: "Chicha", img: "chicha.jpg" },
        ],
        postres: [
            { nombre: "Arroz con leche", img: "arroz-con-leche.jpg" },
            { nombre: "Postre de natas", img: "postre_de_natas.jpg" },
            { nombre: "Flan de coco", img: "flan_de_coco.jpg" },
        ],
    },
    "costa-rica": {
        nombre: "Costa Rica",
        platos: [
            { nombre: "Gallo Pinto", img: "gallo-pinto.jpg" },
            { nombre: "Casado", img: "casado.jpg" },
            { nombre: "Olla de Carne", img: "olla-de-carne.jpg" },
            { nombre: "Arroz con Pollo", img: "arroz-con-pollo.jpg" },
            { nombre: "Chifrijo", img: "chifrijo.jpg" },
        ],
        acompanamientos: [
            { nombre: "Plátanos Maduros", img: "platanos-maduros.jpg" },
            { nombre: "Tortillas de Maíz", img: "tortillas.jpg" },
            { nombre: "Yuca Frita", img: "yuca-frita.jpg" },
        ],
        bebidas: [
            { nombre: "Horchata", img: "horchata.jpg" },
            { nombre: "Chicha de Maíz", img: "chicha-morada.jpg" },
            { nombre: "Refresco de Tamarindo", img: "refresco-tamarindo.jpg" },
        ],
        postres: [
            { nombre: "Tres Leches", img: "tres-leches.jpg" },
            { nombre: "Empanadas de Chiverre", img: "empanadas-de-chiverre.jpg" },
            { nombre: "Queque Seco", img: "queque-seco.jpg" },
        ],
    },
    "italia": {
        nombre: "Italia",
        platos: [
            { nombre: "Pasta Carbonara", img: "pasta-carbonara.jpg" },
            { nombre: "Lasagna", img: "lasagna.jpg" },
            { nombre: "Risotto", img: "risotto.jpg" },
            { nombre: "Ossobuco", img: "ossobuco.jpg" },
            { nombre: "Pizza Margherita", img: "pizza-margherita.jpg" },
        ],
        acompanamientos: [
            { nombre: "Focaccia", img: "focaccia.jpg" },
            { nombre: "Bruschetta", img: "bruschetta.jpg" },
            { nombre: "Caponata", img: "caponata.jpg" },
        ],
        bebidas: [
            { nombre: "Negroni", img: "negroni.jpg" },
            { nombre: "Aperol Spritz", img: "aperol-spritz.jpg" },
            { nombre: "Limoncello", img: "limoncello.jpg" },
        ],
        postres: [
            { nombre: "Tiramisú", img: "tiramisu.jpg" },
            { nombre: "Cannoli", img: "cannoli.jpg" },
            { nombre: "Panna Cotta", img: "panna-cotta.jpg" },
        ],
    },
    "francia": {
        nombre: "Francia",
        platos: [
            { nombre: "Coq au Vin", img: "coq-au-vin.jpg" },
            { nombre: "Bœuf Bourguignon", img: "bœuf-bourguignon.jpg" },
            { nombre: "Ratatouille", img: "ratatouille.jpg" },
            { nombre: "Quiche Lorraine", img: "quiche-lorraine.jpg" },
            { nombre: "Bouillabaisse", img: "bouillabaisse.jpg" },
        ],
        acompanamientos: [
            { nombre: "Gratin Dauphinois", img: "gratin-dauphinois.jpg" },
            { nombre: "Soupe à l'Oignon", img: "soupe-a-loignon.jpg" },
            { nombre: "Tarte Flambée", img: "tarte-flambee.jpg" },
        ],
        bebidas: [
            { nombre: "Champagne", img: "champagne.jpg" },
            { nombre: "Pastis", img: "pastis.jpg" },
            { nombre: "Kir Royal", img: "kir-royal.jpg" },
        ],
        postres: [
            { nombre: "Macarons", img: "macaron.jpg" },
            { nombre: "Crème Brûlée", img: "creme-brulee.jpg" },
            { nombre: "Tarte Tatin", img: "tarte-tatin.jpg" },
        ],
    },
    "portugal": {
        nombre: "Portugal",
        platos: [
            { nombre: "Bacalhau à Brás", img: "bacalhau-bras.jpg" },
            { nombre: "Francesinha", img: "francesinha.jpg" },
            { nombre: "Caldo Verde", img: "caldo-verde.jpg" },
            { nombre: "Arroz de Pato", img: "arroz-pato.jpg" },
            { nombre: "Polvo à Lagareiro", img: "polvo-lagareiro.jpg" },
        ],
        acompanamientos: [
            { nombre: "Broa de Milho", img: "broa-milho.jpg" },
            { nombre: "Queijo da Serra", img: "queijo-serra.jpg" },
            { nombre: "Feijoada à Portuguesa", img: "feijoada.jpg" },
        ],
        bebidas: [
            { nombre: "Vinho Verde", img: "vinho-verde.jpg" },
            { nombre: "Vino de Oporto", img: "porto.jpg" },
            { nombre: "Ginjinha", img: "ginjinha.jpg" },
        ],
        postres: [
            { nombre: "Pastéis de Nata", img: "pasteis-nata.jpg" },
            { nombre: "Arroz Doce", img: "arroz-doce.jpg" },
            { nombre: "Bolo Rei", img: "bolo-rei.jpg" },
        ],
    },
    "espana": {
        nombre: "España",
        platos: [
            { nombre: "Paella Valenciana", img: "paella.jpg" },
            { nombre: "Gazpacho", img: "gazpacho.jpg" },
            { nombre: "Tortilla Española", img: "tortilla.jpg" },
            { nombre: "Cocido Madrileño", img: "cocido-madrileno.jpg" },
            { nombre: "Pulpo a la Gallega", img: "pulpo-gallega.jpg" },
        ],
        acompanamientos: [
            { nombre: "Patatas Bravas", img: "patatas-bravas.jpg" },
            { nombre: "Pimientos de Padrón", img: "pimientos-padron.jpg" },
            { nombre: "Jamón Ibérico", img: "jamon-iberico.jpg" },
        ],
        bebidas: [
            { nombre: "Sangría", img: "sangria.jpg" },
            { nombre: "Tinto de Verano", img: "tinto-verano.jpg" },
            { nombre: "Horchata de Chufa", img: "horchata.jpg" },
        ],
        postres: [
            { nombre: "Churros con Chocolate", img: "churros.jpg" },
            { nombre: "Tarta de Santiago", img: "tarta-santiago.jpg" },
            { nombre: "Flan", img: "flan.jpg" },
        ],
    },
    "mexico": {
        nombre: "México",
        platos: [
            { nombre: "Tacos al Pastor", img: "tacos.jpg" },
            { nombre: "Mole Poblano", img: "mole.jpg" },
            { nombre: "Chiles en Nogada", img: "chiles-en-nogada.jpg" },
            { nombre: "Cochinita Pibil", img: "cochinita.jpg" },
            { nombre: "Pozole", img: "pozole.jpg" },
        ],
        acompanamientos: [
            { nombre: "Guacamole", img: "guacamole.jpg" },
            { nombre: "Elotes Preparados", img: "elotes.jpg" },
            { nombre: "Frijoles Charros", img: "frijoles-charros.jpg" },
        ],
        bebidas: [
            { nombre: "Agua de Horchata", img: "horchata.jpg" },
            { nombre: "Agua de Jamaica", img: "jamaica.jpg" },
            { nombre: "Michelada", img: "michelada.jpg" },
        ],
        postres: [
            { nombre: "Churros", img: "churros.jpg" },
            { nombre: "Capirotada", img: "capirotada.jpg" },
            { nombre: "Flan Napolitano", img: "flan-napolitano.jpg" },
        ],
    },
    "argentina": {
        nombre: "Argentina",
        platos: [
            { nombre: "Asado", img: "asado.jpg" },
            { nombre: "Milanesa", img: "milanesa.jpg" },
            { nombre: "Locro", img: "locro.jpg" },
            { nombre: "Humita", img: "humita.jpg" },
            { nombre: "Provoleta", img: "provoleta.jpg" },
        ],
        acompanamientos: [
            { nombre: "Chimichurri", img: "chimichurri.jpg" },
            { nombre: "Ensalada Rusa", img: "ensalada-rusa.jpg" },
            { nombre: "Empanadas Criollas", img: "empanadas.jpg" },
        ],
        bebidas: [
            { nombre: "Mate", img: "mate.jpg" },
            { nombre: "Fernet con Coca", img: "fernet.jpg" },
            { nombre: "Vino Malbec", img: "malbec.jpg" },
        ],
        postres: [
            { nombre: "Alfajores", img: "alfajores.jpg" },
            { nombre: "Pasta Frola", img: "pasta-frola.jpg" },
            { nombre: "Helado Artesanal", img: "helado.jpg" },
        ],
    },
    "ecuador": {
        nombre: "Ecuador",
        platos: [
            { nombre: "Encebollado", img: "encebollado.jpg" },
            { nombre: "Ceviche", img: "ceviche.jpg" },
            { nombre: "Seco de Chivo", img: "seco-de-chivo.jpg" },
            { nombre: "Bolón de Verde", img: "bolon.jpg" },
            { nombre: "Guatita", img: "guatita.jpg" },
        ],
        acompanamientos: [
            { nombre: "Yuca Frita", img: "yuca-frita.jpg" },
            { nombre: "Tostado", img: "tostado.jpg" },
            { nombre: "Plátanos Maduros", img: "maduros.jpg" },
        ],
        bebidas: [
            { nombre: "Canelazo", img: "canelazo.jpg" },
            { nombre: "Colada Morada", img: "colada-morada.jpg" },
            { nombre: "Chicha Morada", img: "chicha-morada.jpg" },
        ],
        postres: [
            { nombre: "Quesadillas", img: "quesadillas.jpg" },
            { nombre: "Suspiros", img: "suspiros.jpg" },
            { nombre: "Pristiños", img: "pristiños.jpg" },
        ],
    },
    "alemania": {
        nombre: "Alemania",
        platos: [
            { nombre: "Bratwurst", img: "bratwurst.jpg" },
            { nombre: "Schnitzel", img: "schnitzel.jpg" },
            { nombre: "Eisbein", img: "eisbein.jpg" },
            { nombre: "Kassler", img: "kassler.jpg" },
            { nombre: "Kohlrouladen", img: "kohlrouladen.jpg" },
        ],
        acompanamientos: [
            { nombre: "Spätzle", img: "spaetzle.jpg" },
            { nombre: "Kartoffelsalat", img: "kartoffelsalat.jpg" },
            { nombre: "Pretzel", img: "pretzel.jpg" },
        ],
        bebidas: [
            { nombre: "Cerveza Alemana", img: "cerveza-alemana.jpg" },
            { nombre: "Glühwein", img: "gluhwein.jpg" },
            { nombre: "Apfelschorle", img: "apfelschorle.jpg" },
        ],
        postres: [
            { nombre: "Strudel de Manzana", img: "strudel.jpg" },
            { nombre: "Tarta Selva Negra", img: "schwarzwalder.jpg" },
            { nombre: "Stollen", img: "stollen.jpg" },
        ],
    },
};

/** Títulos de cada categoría del menú, en el orden en que se muestran. */
const CATEGORIAS = {
    platos: "Platos",
    acompanamientos: "Acompañamientos",
    bebidas: "Bebidas",
    postres: "Postres",
};
