
// ==========================================
// TU LUZ INTERIOR
// SIMULADOR DE SERVICIOS Y SESIONES
// ==========================================


// ==========================================
// 1. DATOS GENERALES
// ==========================================

const añoActual = new Date().getFullYear();

const precioPorSesion = 15000;

const horasPorSesion = 1;

const descuento = 0.10;


// ==========================================
// 2. CLASE SERVICIO
// ==========================================

class Servicio {

    constructor(id, nombre, categoria, precio, duracion) {

        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.duracion = duracion;

    }

    aplicarDescuento(porcentaje) {

        this.precio = this.precio -
            (this.precio * porcentaje / 100);

    }

}


// ==========================================
// 3. ARRAY DE SERVICIOS
// ==========================================

const servicios = [

    new Servicio(
        1,
        "Limpieza energética",
        "Limpieza y armonización",
        15000,
        1
    ),

    new Servicio(
        2,
        "Reiki",
        "Terapia energética",
        15000,
        1
    ),

    new Servicio(
        3,
        "Meditación guiada",
        "Bienestar espiritual",
        12000,
        1
    ),

    new Servicio(
        4,
        "Armonización de chakras",
        "Equilibrio energético",
        18000,
        1
    ),

    new Servicio(
        5,
        "Lectura de tarot",
        "Orientación espiritual",
        10000,
        1
    )

];


// ==========================================
// 4. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================


// CATÁLOGO

const contenedorItems =
    document.getElementById("services-grid");

const mensajeServicios =
    document.getElementById("mensaje-servicios");


// BUSCADOR

const buscadorServicios =
    document.getElementById("buscador-servicios");


// FORMULARIO PARA AGREGAR SERVICIOS

const formularioServicio =
    document.getElementById("form-servicio");

const nombreServicio =
    document.getElementById("nombre-servicio");

const categoriaServicio =
    document.getElementById("categoria-servicio");

const precioServicio =
    document.getElementById("precio-servicio");

const duracionServicio =
    document.getElementById("duracion-servicio");

const mensajeFormulario =
    document.getElementById("mensaje-formulario");


// SIMULADOR

const formularioSimulador =
    document.getElementById("form-simulador");

const nombreCliente =
    document.getElementById("nombre-cliente");

const anioNacimiento =
    document.getElementById("anio-nacimiento");

const cantidadSesiones =
    document.getElementById("cantidad-sesiones");

const resultadoSimulador =
    document.getElementById("resultado-simulador");


// CARRITO

const botonCarrito =
    document.getElementById("cart-toggle");

const panelCarrito =
    document.getElementById("cart-panel");

const fondoCarrito =
    document.getElementById("cart-backdrop");

const botonCerrarCarrito =
    document.getElementById("cart-close");

const contenedorCarrito =
    document.getElementById("cart-items");

const totalCarrito =
    document.getElementById("cart-total");

const contadorCarrito =
    document.getElementById("cart-count");

const botonCheckout =
    document.getElementById("checkout-button");


// CONTACTO

const formularioContacto =
    document.getElementById("contact-form");

const mensajeContacto =
    document.getElementById("form-message");

const campoMensaje =
    document.getElementById("mensaje");


// MENÚ

const botonMenu =
    document.getElementById("menu-toggle");

const enlacesMenu =
    document.getElementById("nav-links");


// FOOTER

const anioFooter =
    document.getElementById("current-year");


// ==========================================
// 5. ARRAY DEL CARRITO
// ==========================================

let carrito = [];


// ==========================================
// 6. FUNCIONES GENERALES
// ==========================================


// FORMATO DE PRECIOS

function formatearPrecio(precio) {

    return precio.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });

}


// PROTECCIÓN DE TEXTOS INGRESADOS

function escaparHTML(texto) {

    return String(texto).replace(/[&<>"']/g, (caracter) => {

        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caracter];

    });

}


// ==========================================
// 7. RENDERIZADO DINÁMICO DE SERVICIOS
// ==========================================

function mostrarServicios(lista = servicios) {

    contenedorItems.innerHTML = "";

    if (lista.length === 0) {

        mensajeServicios.textContent =
            "No se encontraron servicios.";

        return;

    }

    mensajeServicios.textContent = "";

    lista.forEach((servicio) => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("service-card");

        tarjeta.innerHTML = `

            <span class="service-card__category">
                ${escaparHTML(servicio.categoria)}
            </span>

            <h3>${escaparHTML(servicio.nombre)}</h3>

            <p class="service-card__duration">
                Duración: ${servicio.duracion} hora(s)
            </p>

            <p class="service-card__price">
                ${formatearPrecio(servicio.precio)}
            </p>

            <button
                type="button"
                class="button button--dark agregar-carrito"
                data-id="${servicio.id}">

                Agregar al carrito →

            </button>

        `;

        contenedorItems.appendChild(tarjeta);

    });

}


// ==========================================
// 8. AGREGAR NUEVOS SERVICIOS
// ==========================================

formularioServicio.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre = nombreServicio.value.trim();

    const categoria = categoriaServicio.value.trim();

    const precio = Number(precioServicio.value);

    const duracion = Number(duracionServicio.value);


    if (
        !nombre ||
        !categoria ||
        !Number.isFinite(precio) ||
        precio <= 0 ||
        !Number.isFinite(duracion) ||
        duracion <= 0
    ) {

        mensajeFormulario.textContent =
            "Completá todos los campos correctamente.";

        return;

    }


    const nuevoServicio = new Servicio(
        Date.now(),
        nombre,
        categoria,
        precio,
        duracion
    );


    servicios.push(nuevoServicio);

    formularioServicio.reset();

    mostrarServicios();

    mensajeFormulario.textContent =
        "¡El servicio se agregó correctamente!";

});


// ==========================================
// 9. BUSCADOR DE SERVICIOS
// ==========================================

buscadorServicios.addEventListener("input", () => {

    const busqueda = buscadorServicios.value
        .trim()
        .toLowerCase();

    const serviciosFiltrados = servicios.filter(
        (servicio) =>
            servicio.nombre.toLowerCase().includes(busqueda) ||
            servicio.categoria.toLowerCase().includes(busqueda)
    );

    mostrarServicios(serviciosFiltrados);

});


// ==========================================
// 10. EVENTO DE TECLADO
// ==========================================

buscadorServicios.addEventListener("keydown", (evento) => {

    if (evento.key === "Enter") {

        evento.preventDefault();

        const primerBoton =
            contenedorItems.querySelector(".agregar-carrito");

        if (primerBoton) {

            primerBoton.focus();

        }

    }

});


// ==========================================
// 11. AGREGAR SERVICIOS AL CARRITO
// ==========================================

contenedorItems.addEventListener("click", (evento) => {

    const boton = evento.target.closest(".agregar-carrito");

    if (!boton) return;

    const id = Number(boton.dataset.id);

    const servicioEncontrado = servicios.find(
        (servicio) => servicio.id === id
    );

    if (servicioEncontrado) {

        carrito.push(servicioEncontrado);

        mostrarCarrito();

        abrirCarrito();

    }

});


// ==========================================
// 12. RENDERIZADO DEL CARRITO
// ==========================================

function mostrarCarrito() {

    contenedorCarrito.innerHTML = "";

    if (carrito.length === 0) {

        contenedorCarrito.innerHTML = `
            <p class="cart-empty">
                Todavía no agregaste servicios.
            </p>
        `;

        totalCarrito.textContent = "$0";

        contadorCarrito.textContent = "0";

        return;

    }


    carrito.forEach((servicio, indice) => {

        const elemento = document.createElement("div");

        elemento.classList.add("cart-item");

        elemento.innerHTML = `

            <div class="cart-item__info">

                <h3>${escaparHTML(servicio.nombre)}</h3>

                <p>
                    ${formatearPrecio(servicio.precio)}
                </p>

            </div>

            <button
                type="button"
                class="icon-button eliminar-servicio"
                data-indice="${indice}"
                aria-label="Eliminar ${escaparHTML(servicio.nombre)}">

                ×

            </button>

        `;

        contenedorCarrito.appendChild(elemento);

    });


    const total = carrito.reduce(
        (acumulador, servicio) =>
            acumulador + servicio.precio,
        0
    );


    totalCarrito.textContent =
        formatearPrecio(total);


    contadorCarrito.textContent =
        carrito.length;

}


// ==========================================
// 13. ELIMINAR SERVICIOS DEL CARRITO
// ==========================================

contenedorCarrito.addEventListener("click", (evento) => {

    const boton = evento.target.closest(".eliminar-servicio");

    if (!boton) return;

    const indice = Number(boton.dataset.indice);

    if (
        Number.isInteger(indice) &&
        indice >= 0 &&
        indice < carrito.length
    ) {

        carrito.splice(indice, 1);

        mostrarCarrito();

    }

});


// ==========================================
// 14. ABRIR Y CERRAR CARRITO
// ==========================================

function abrirCarrito() {

    panelCarrito.classList.add("is-open");

    fondoCarrito.classList.add("is-visible");

    panelCarrito.setAttribute("aria-hidden", "false");

    document.body.classList.add("cart-is-open");

}


function cerrarCarrito() {

    panelCarrito.classList.remove("is-open");

    fondoCarrito.classList.remove("is-visible");

    panelCarrito.setAttribute("aria-hidden", "true");

    document.body.classList.remove("cart-is-open");

}


botonCarrito.addEventListener("click", abrirCarrito);

botonCerrarCarrito.addEventListener("click", cerrarCarrito);

fondoCarrito.addEventListener("click", cerrarCarrito);


// CERRAR CON LA TECLA ESCAPE

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        cerrarCarrito();

    }

});


// ==========================================
// 15. CONTINUAR CONSULTA DESDE EL CARRITO
// ==========================================

botonCheckout.addEventListener("click", () => {

    if (carrito.length === 0) {

        cerrarCarrito();

        return;

    }

    const resumen = carrito.map(
        (servicio) => servicio.nombre
    ).join(", ");

    const total = carrito.reduce(
        (acumulador, servicio) =>
            acumulador + servicio.precio,
        0
    );


    campoMensaje.value =
        `Hola, quisiera consultar por los siguientes servicios: ${resumen}. Total estimado: ${formatearPrecio(total)}.`;


    cerrarCarrito();

    document.getElementById("contacto").scrollIntoView({
        behavior: "smooth"
    });

    campoMensaje.focus();

});


// ==========================================
// 16. SIMULADOR DE SESIONES
// ==========================================

formularioSimulador.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre = nombreCliente.value.trim();

    const nacimiento = Number(anioNacimiento.value);

    const sesiones = Number(cantidadSesiones.value);


    // VALIDACIONES

    if (!nombre) {

        resultadoSimulador.textContent =
            "Ingresá tu nombre.";

        return;

    }


    if (
        !Number.isInteger(nacimiento) ||
        nacimiento < 1900 ||
        nacimiento > añoActual
    ) {

        resultadoSimulador.textContent =
            "Ingresá un año de nacimiento válido.";

        return;

    }


    if (
        !Number.isInteger(sesiones) ||
        sesiones <= 0
    ) {

        resultadoSimulador.textContent =
            "Ingresá una cantidad válida de sesiones.";

        return;

    }


    // CÁLCULOS

    const edad = añoActual - nacimiento;

    const horasTotales = sesiones * horasPorSesion;

    const precioSinDescuento =
        sesiones * precioPorSesion;

    let descuentoAplicado = 0;

    let precioTotal = precioSinDescuento;


    // DESCUENTO DEL 10% A PARTIR DE 3 SESIONES

    if (sesiones >= 3) {

        descuentoAplicado =
            precioSinDescuento * descuento;

        precioTotal -= descuentoAplicado;

    }


    // RESULTADO DINÁMICO EN EL DOM

    resultadoSimulador.innerHTML = `

        <h3>Resultado de tu simulación</h3>

        <p>
            Nombre: ${escaparHTML(nombre)}
        </p>

        <p>
            Edad aproximada: ${edad} años
        </p>

        <p>
            Cantidad de sesiones: ${sesiones}
        </p>

        <p>
            Duración total: ${horasTotales} horas
        </p>

        <p>
            Precio sin descuento:
            ${formatearPrecio(precioSinDescuento)}
        </p>

        <p>
            Descuento aplicado:
            ${formatearPrecio(descuentoAplicado)}
        </p>

        <h3>
            Total a pagar:
            ${formatearPrecio(precioTotal)}
        </h3>

    `;

});


// ==========================================
// 17. FORMULARIO DE CONTACTO
// ==========================================

formularioContacto.addEventListener("submit", (evento) => {

    evento.preventDefault();

    const nombre = formularioContacto
        .querySelector("#nombre")
        .value.trim();

    const email = formularioContacto
        .querySelector("#email")
        .value.trim();


    if (!nombre || !email || !campoMensaje.value.trim()) {

        mensajeContacto.textContent =
            "Completá todos los campos.";

        return;

    }


    mensajeContacto.textContent =
        `¡Gracias, ${escaparHTML(nombre)}! Tu consulta fue completada correctamente.`;

    formularioContacto.reset();

});


// ==========================================
// 18. MENÚ RESPONSIVE
// ==========================================

botonMenu.addEventListener("click", () => {

    const menuAbierto =
        enlacesMenu.classList.toggle("is-open");

    botonMenu.classList.toggle("navbar__toggle--active");

    botonMenu.setAttribute(
        "aria-expanded",
        menuAbierto
    );

});


enlacesMenu.querySelectorAll("a").forEach((enlace) => {

    enlace.addEventListener("click", () => {

        enlacesMenu.classList.remove("is-open");

        botonMenu.classList.remove("navbar__toggle--active");

        botonMenu.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// 19. AÑO AUTOMÁTICO DEL FOOTER
// ==========================================

anioFooter.textContent = añoActual;


// ==========================================
// 20. INICIALIZACIÓN DEL PROYECTO
// ==========================================

mostrarServicios();

mostrarCarrito();
