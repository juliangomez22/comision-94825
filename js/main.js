// ==========================================
// TU LUZ INTERIOR
// SIMULADOR DE SERVICIOS Y SESIONES
// SINCRONIZACIÓN DE ESTADO CON LOCALSTORAGE
// ASINCRONISMO Y PROMESAS
// ==========================================


// ==========================================
// 1. DATOS GENERALES
// ==========================================

const añoActual = new Date().getFullYear();
const precioPorSesion = 15000;
const horasPorSesion = 1;
const descuento = 0.10;

const CLAVE_SIMULACIONES = "tuLuzInterior_simulaciones";
const CLAVE_CARRITO = "tuLuzInterior_carrito";
const CLAVE_SERVICIOS = "tuLuzInterior_servicios";


// ==========================================
// 2. FUNCIONES DE LOCALSTORAGE
// ==========================================

function recuperarDatos(clave, valorInicial = []) {

    try {

        return JSON.parse(
            localStorage.getItem(clave) ?? JSON.stringify(valorInicial)
        );

    } catch (error) {

        return valorInicial;

    }

}


function guardarDatos(clave, datos) {

    localStorage.setItem(clave, JSON.stringify(datos));

}


// ==========================================
// 3. CLASE SERVICIO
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

        this.precio -= this.precio * porcentaje / 100;

    }

}


// ==========================================
// 4. ARRAY DE SERVICIOS
// ==========================================

const serviciosBase = [

    new Servicio(1, "Limpieza energética", "Limpieza y armonización", 15000, 1),

    new Servicio(2, "Reiki", "Terapia energética", 15000, 1),

    new Servicio(3, "Meditación guiada", "Bienestar espiritual", 12000, 1),

    new Servicio(4, "Armonización de chakras", "Equilibrio energético", 18000, 1),

    new Servicio(5, "Lectura de tarot", "Orientación espiritual", 10000, 1)

];


// Recuperar servicios personalizados

const serviciosGuardados = recuperarDatos(CLAVE_SERVICIOS);

const serviciosPersonalizados = serviciosGuardados.map(
    (servicio) => new Servicio(
        servicio.id,
        servicio.nombre,
        servicio.categoria,
        servicio.precio,
        servicio.duracion
    )
);


const servicios = [
    ...serviciosBase,
    ...serviciosPersonalizados
];


// ==========================================
// 5. SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================

// CATÁLOGO

const contenedorItems = document.getElementById("services-grid");
const mensajeServicios = document.getElementById("mensaje-servicios");
const mensajeBeneficio = document.getElementById("mensaje-beneficio");
const mensajeCarrito = document.getElementById("mensaje-carrito");


// BUSCADOR

const buscadorServicios = document.getElementById("buscador-servicios");


// FORMULARIO PARA AGREGAR SERVICIOS

const formularioServicio = document.getElementById("form-servicio");
const nombreServicio = document.getElementById("nombre-servicio");
const categoriaServicio = document.getElementById("categoria-servicio");
const precioServicio = document.getElementById("precio-servicio");
const duracionServicio = document.getElementById("duracion-servicio");
const mensajeFormulario = document.getElementById("mensaje-formulario");


// SIMULADOR

const formularioSimulador = document.getElementById("form-simulador");
const nombreCliente = document.getElementById("nombre-cliente");
const anioNacimiento = document.getElementById("anio-nacimiento");
const cantidadSesiones = document.getElementById("cantidad-sesiones");
const resultadoSimulador = document.getElementById("resultado-simulador");
const botonResetSimulador = document.getElementById("reset-simulador");
const mensajeSimulador = document.getElementById("mensaje-simulador");


// ==========================================
// 5.1. TEMPORIZADOR: BENEFICIO PARA EL USUARIO
// ==========================================

let beneficioMostrado = false;

formularioSimulador.addEventListener("focusin", () => {

    if (beneficioMostrado || !mensajeBeneficio) return;

    beneficioMostrado = true;

    setTimeout(() => {

        mensajeBeneficio.textContent =
            "✨ ¡Un beneficio para vos! Contratando 3 o más sesiones obtenés un 10% de descuento.";

    }, 3000);

});


// CARRITO

const botonCarrito = document.getElementById("cart-toggle");
const panelCarrito = document.getElementById("cart-panel");
const fondoCarrito = document.getElementById("cart-backdrop");
const botonCerrarCarrito = document.getElementById("cart-close");
const contenedorCarrito = document.getElementById("cart-items");
const totalCarrito = document.getElementById("cart-total");
const contadorCarrito = document.getElementById("cart-count");
const botonCheckout = document.getElementById("checkout-button");
const botonVaciarCarrito = document.getElementById("cart-clear");


// CONTACTO

const formularioContacto = document.getElementById("contact-form");
const mensajeContacto = document.getElementById("form-message");
const campoMensaje = document.getElementById("mensaje");


// MENÚ

const botonMenu = document.getElementById("menu-toggle");
const enlacesMenu = document.getElementById("nav-links");


// FOOTER

const anioFooter = document.getElementById("current-year");


// ==========================================
// 6. ESTADOS DEL PROYECTO
// ==========================================


// Recuperar carrito y agrupar servicios iguales

let carrito = recuperarDatos(CLAVE_CARRITO).reduce(
    (acumulador, servicio) => {

        const servicioExistente = acumulador.find(
            (item) => item.id === servicio.id
        );

        const cantidadGuardada = servicio.cantidad ?? 1;

        if (servicioExistente) {

            servicioExistente.cantidad += cantidadGuardada;

        } else {

            acumulador.push({
                ...servicio,
                cantidad: cantidadGuardada
            });

        }

        return acumulador;

    },
    []
);


// Recuperar simulaciones

let simulaciones = recuperarDatos(CLAVE_SIMULACIONES);


// Identificar simulación en edición

let simulacionEditandoId = null;


// ==========================================
// 7. FUNCIONES GENERALES
// ==========================================

function formatearPrecio(precio) {

    return precio.toLocaleString("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    });

}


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


function guardarServiciosPersonalizados() {

    const personalizados = servicios.filter(
        (servicio) => !serviciosBase.some(
            (servicioBase) => servicioBase.id === servicio.id
        )
    );

    guardarDatos(CLAVE_SERVICIOS, personalizados);

}


function guardarCarrito() {

    guardarDatos(CLAVE_CARRITO, carrito);

}


function guardarSimulaciones() {

    guardarDatos(CLAVE_SIMULACIONES, simulaciones);

}


// ==========================================
// 8. MOSTRAR SERVICIOS
// ==========================================

function mostrarServicios(lista = servicios) {

    contenedorItems.innerHTML = "";

    if (lista.length === 0) {

        mensajeServicios.textContent = "No se encontraron servicios.";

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
// 8.1. PROMESA: CARGA ASINCRÓNICA DE SERVICIOS
// ==========================================

function obtenerServicios() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (!Array.isArray(servicios) || servicios.length === 0) {

                reject(new Error("No se pudieron obtener los servicios."));

            } else {

                resolve(servicios);

            }

        }, 1500);

    });

}


// ==========================================
// 8.2. ASYNC/AWAIT Y MANEJO DE ERRORES
// ==========================================

async function cargarServicios() {

    mensajeServicios.textContent = "⏳ Cargando servicios...";

    contenedorItems.setAttribute("aria-busy", "true");

    try {

        const serviciosCargados = await obtenerServicios();

        mostrarServicios(serviciosCargados);

        mensajeServicios.textContent =
            `✔️ ${serviciosCargados.length} servicios cargados correctamente.`;

    } catch (error) {

        mensajeServicios.textContent =
            "⚠️ No se pudieron cargar los servicios. Intentá nuevamente.";

    } finally {

        contenedorItems.removeAttribute("aria-busy");

    }

}


// ==========================================
// 9. AGREGAR NUEVOS SERVICIOS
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

    guardarServiciosPersonalizados();

    formularioServicio.reset();

    mostrarServicios();

    mensajeFormulario.textContent =
        "¡El servicio se agregó correctamente!";

});


// ==========================================
// 10. BUSCADOR DE SERVICIOS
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

        const servicioEnCarrito = carrito.find(
            (item) => item.id === id
        );


        if (servicioEnCarrito) {

            // Si ya existe, aumentar la cantidad

            servicioEnCarrito.cantidad++;

        } else {

            // Desestructurar el objeto del servicio

            const {
                id,
                nombre,
                categoria,
                precio,
                duracion
            } = servicioEncontrado;

            carrito.push({
                id,
                nombre,
                categoria,
                precio,
                duracion,
                cantidad: 1
            });

        }


        guardarCarrito();

        mostrarCarrito();

        abrirCarrito();

    }

});


// ==========================================
// 12. MOSTRAR CARRITO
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

        const subtotal = servicio.precio * servicio.cantidad;


        elemento.innerHTML = `

            <div class="cart-item__info">

                <h3>
                    ${escaparHTML(servicio.nombre)}
                    x ${servicio.cantidad}
                </h3>

                <p>
                    ${formatearPrecio(servicio.precio)} por sesión
                </p>

                <p class="cart-item__subtotal">
                    Subtotal: ${formatearPrecio(subtotal)}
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
            acumulador + (servicio.precio * servicio.cantidad),
        0
    );


    const cantidadTotal = carrito.reduce(
        (acumulador, servicio) =>
            acumulador + servicio.cantidad,
        0
    );


    totalCarrito.textContent = formatearPrecio(total);

    contadorCarrito.textContent = cantidadTotal;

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

        guardarCarrito();

        mostrarCarrito();

    }

});


// Vaciar carrito

if (botonVaciarCarrito) {

    botonVaciarCarrito.addEventListener("click", () => {

        carrito = [];

        guardarCarrito();

        mostrarCarrito();

    });

}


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


document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape") {

        cerrarCarrito();

    }

});



// ==========================================
// 15. COMPRAR AHORA DESDE EL CARRITO
// ==========================================

botonCheckout.addEventListener("click", () => {

    if (carrito.length === 0) {

        mensajeCarrito.textContent =
            "Tu carrito está vacío. Agregá un servicio antes de continuar.";

        return;

    }

    const resumen = carrito.map(
        (servicio) =>
            `${servicio.nombre} x ${servicio.cantidad}`
    ).join(", ");

    const total = carrito.reduce(
        (acumulador, servicio) =>
            acumulador + (servicio.precio * servicio.cantidad),
        0
    );

    // Mostrar confirmación dentro del carrito

    mensajeCarrito.textContent =
        `¡Solicitud registrada! Seleccionaste: ${resumen}. Total estimado: ${formatearPrecio(total)}. Nos pondremos en contacto para coordinar la compra.`;

    // Vaciar el carrito después de registrar la solicitud

    carrito = [];

    guardarCarrito();

    mostrarCarrito();

});



// ==========================================
// 16. MOSTRAR SIMULACIONES GUARDADAS
// ==========================================

function mostrarSimulaciones() {

    resultadoSimulador.innerHTML = "";

    if (simulaciones.length === 0) {

        resultadoSimulador.innerHTML = `
            <p>
                Todavía no tenés simulaciones guardadas.
            </p>
        `;

        return;

    }


    const titulo = document.createElement("h3");

    titulo.textContent = "Historial de simulaciones";

    resultadoSimulador.appendChild(titulo);


    simulaciones.forEach((simulacion) => {

        const {
            id,
            nombre,
            edad,
            sesiones,
            horasTotales,
            precioSinDescuento,
            descuentoAplicado,
            precioTotal
        } = simulacion;


        const tarjeta = document.createElement("article");

        tarjeta.classList.add("simulacion-guardada");


        tarjeta.innerHTML = `

            <h3>Simulación de ${escaparHTML(nombre)}</h3>

            <p>Edad aproximada: ${edad} años</p>

            <p>Cantidad de sesiones: ${sesiones}</p>

            <p>Duración total: ${horasTotales} horas</p>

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

            <div class="simulacion-acciones">

                <button
                    type="button"
                    class="button button--dark editar-simulacion"
                    data-id="${id}">

                    Modificar

                </button>

                <button
                    type="button"
                    class="button button--light eliminar-simulacion"
                    data-id="${id}">

                    Eliminar

                </button>

            </div>

        `;

        resultadoSimulador.appendChild(tarjeta);

    });

}


// ==========================================
// 17. SIMULADOR DE SESIONES
// ==========================================

formularioSimulador.addEventListener("submit", (evento) => {

    evento.preventDefault();


    const nombre = nombreCliente.value.trim();

    const nacimiento = Number(anioNacimiento.value);

    const sesiones = Number(cantidadSesiones.value);


    if (!nombre) {

        mensajeSimulador.textContent = "Ingresá tu nombre.";

        return;

    }


    if (
        !Number.isInteger(nacimiento) ||
        nacimiento < 1900 ||
        nacimiento > añoActual
    ) {

        mensajeSimulador.textContent =
            "Ingresá un año de nacimiento válido.";

        return;

    }


    if (
        !Number.isInteger(sesiones) ||
        sesiones <= 0
    ) {

        mensajeSimulador.textContent =
            "Ingresá una cantidad válida de sesiones.";

        return;

    }


    const edad = añoActual - nacimiento;

    const horasTotales = sesiones * horasPorSesion;

    const precioSinDescuento = sesiones * precioPorSesion;


    // Operador ternario para calcular el descuento

    const descuentoAplicado = sesiones >= 3
        ? precioSinDescuento * descuento
        : 0;


    const precioTotal = precioSinDescuento - descuentoAplicado;


    const nuevaSimulacion = {

        id: simulacionEditandoId ?? Date.now(),

        nombre,

        nacimiento,

        edad,

        sesiones,

        horasTotales,

        precioSinDescuento,

        descuentoAplicado,

        precioTotal,

        fecha: new Date().toLocaleDateString("es-AR")

    };


    // Modificar o agregar simulación

    if (simulacionEditandoId !== null) {

        simulaciones = simulaciones.map(
            (simulacion) =>
                simulacion.id === simulacionEditandoId
                    ? nuevaSimulacion
                    : simulacion
        );

        mensajeSimulador.textContent =
            "¡La simulación se modificó correctamente!";

        simulacionEditandoId = null;

    } else {

        simulaciones.push(nuevaSimulacion);

        mensajeSimulador.textContent =
            "¡La simulación se guardó correctamente!";

    }


    guardarSimulaciones();

    mostrarSimulaciones();

    formularioSimulador.reset();

});


// ==========================================
// 18. MODIFICAR SIMULACIONES
// ==========================================

resultadoSimulador.addEventListener("click", (evento) => {

    const botonEditar = evento.target.closest(".editar-simulacion");

    if (!botonEditar) return;


    const id = Number(botonEditar.dataset.id);

    const simulacionEncontrada = simulaciones.find(
        (simulacion) => simulacion.id === id
    );

    if (!simulacionEncontrada) return;


    const {
        nombre,
        nacimiento,
        sesiones
    } = simulacionEncontrada;


    nombreCliente.value = nombre;

    anioNacimiento.value = nacimiento;

    cantidadSesiones.value = sesiones;


    simulacionEditandoId = id;


    mensajeSimulador.textContent =
        "Modificá los datos y presioná calcular para guardar los cambios.";


    formularioSimulador.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// ==========================================
// 19. ELIMINAR SIMULACIONES
// ==========================================

resultadoSimulador.addEventListener("click", (evento) => {

    const botonEliminar =
        evento.target.closest(".eliminar-simulacion");

    if (!botonEliminar) return;


    const id = Number(botonEliminar.dataset.id);


    simulaciones = simulaciones.filter(
        (simulacion) => simulacion.id !== id
    );


    guardarSimulaciones();

    mostrarSimulaciones();


    if (simulacionEditandoId === id) {

        simulacionEditandoId = null;

        formularioSimulador.reset();

    }


    mensajeSimulador.textContent =
        "La simulación se eliminó correctamente.";

});


// ==========================================
// 20. LIMPIAR FORMULARIO DEL SIMULADOR
// ==========================================

if (botonResetSimulador) {

    botonResetSimulador.addEventListener("click", () => {

        formularioSimulador.reset();

        simulacionEditandoId = null;

        mensajeSimulador.textContent =
            "Formulario limpio. Las simulaciones guardadas se mantienen.";

    });

}


// ==========================================
// 21. FORMULARIO DE CONTACTO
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
        `¡Gracias, ${nombre}! Tu consulta fue completada correctamente.`;


    formularioContacto.reset();

});


// ==========================================
// 22. MENÚ RESPONSIVE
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
// 23. AÑO AUTOMÁTICO DEL FOOTER
// ==========================================

anioFooter.textContent = añoActual;


// ==========================================
// 24. INICIALIZACIÓN DEL PROYECTO
// ==========================================

cargarServicios();

mostrarCarrito();

mostrarSimulaciones();