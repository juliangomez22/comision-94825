<<<<<<< HEAD
# ✨ Tu Luz Interior

**Sitio web de bienestar, energía y armonización espiritual.**

## 📌 Descripción del proyecto

Tu Luz Interior es un sitio web desarrollado como proyecto final de aprendizaje de desarrollo web. Su objetivo es ofrecer un espacio digital dedicado al bienestar integral y al equilibrio energético, donde los usuarios puedan conocer diferentes servicios y realizar simulaciones de sesiones.

La propuesta combina una estética visual relacionada con la espiritualidad y el bienestar, utilizando una paleta de colores lilas, violetas, negros y blancos, junto con imágenes vinculadas a la energía y la armonización.

El sitio está diseñado para ofrecer una navegación sencilla, intuitiva y adaptable a distintos dispositivos.

## 🎯 Objetivos

- Crear un sitio web responsive utilizando HTML y CSS.
- Aplicar estilos y organización mediante CSS.
- Incorporar funcionalidades e interactividad con JavaScript.
- Manipular elementos del DOM.
- Trabajar con arrays, objetos, clases y métodos.
- Implementar eventos para capturar las acciones del usuario.
- Desarrollar un simulador de sesiones y un carrito de compras.

## 🛠️ Tecnologías utilizadas

El proyecto fue desarrollado utilizando las siguientes tecnologías:

- **HTML5:** estructura y contenido de las páginas.
- **CSS3:** diseño visual, estilos, animaciones y adaptación responsive.
- **SCSS/Sass:** organización modular de estilos y utilización de variables, mixins y parciales.
- **JavaScript:** programación de funcionalidades, manipulación del DOM y eventos.
- **Git y GitHub:** control de versiones y almacenamiento del proyecto.

## 📂 Estructura del proyecto

La organización general de los archivos es la siguiente:

```text
TU-LUZ-INTERIOR/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
├── scss/
│   ├── main.scss
│   ├── _variables.scss
│   ├── _mixins.scss
│   ├── _reset.scss
│   ├── _tipografia.scss
│   ├── _buttons.scss
│   ├── _cards.scss
│   ├── _carrito.scss
│   ├── _footer.scss
│   ├── _header.scss
│   ├── _navbar.scss
│   └── _home.scss
│
└── assets/
    └── img/
        ├── tuluz.logo.png
        ├── arcangel.jpg
        ├── limpieza.jpg
        └── reikisanador.jpg
```

## 🌿 Secciones del sitio web

### Inicio
Presentación de Tu Luz Interior, con una introducción al concepto del espacio y su propuesta de bienestar energético.

### Nosotros
Sección destinada a presentar la identidad del proyecto y su filosofía.

### Servicios
Catálogo dinámico de servicios disponibles:
=======
# Tu Luz Interior

Simulador interactivo de sesiones y servicios de bienestar energético. El proyecto permite consultar un catálogo de servicios, agregar, eliminar, buscar y actualizar servicios, calcular el costo de sesiones y gestionar un carrito de compras.

Está desarrollado con **HTML, CSS y JavaScript**, aplicando los contenidos trabajados durante el curso, incluyendo programación orientada a objetos, arrays, funciones, estructuras de control y métodos de orden superior.

## Archivos del proyecto

- `index.html`: estructura principal del sitio web.
- `main.js`: lógica del simulador, administración de servicios, cálculo de sesiones y carrito de compras.
- `css/styles.css`: estilos visuales del sitio.

## Funcionalidades del simulador

El simulador permite realizar las siguientes operaciones:

1. **Ver servicios:** muestra el catálogo disponible con su ID, nombre, categoría, precio y duración.
2. **Agregar servicios:** permite incorporar nuevos servicios al catálogo, al principio o al final del array.
3. **Eliminar servicios:** permite eliminar el último servicio del catálogo.
4. **Buscar servicios:** busca un servicio por su nombre.
5. **Actualizar servicios:** permite modificar el nombre de un servicio existente mediante su ID.
6. **Calcular sesiones:** solicita los datos del usuario, permite seleccionar un servicio y calcular el costo según la cantidad de sesiones.
7. **Filtrar servicios:** muestra los servicios disponibles según el presupuesto indicado.
8. **Consultar carrito:** muestra las compras realizadas y calcula el importe total acumulado.
9. **Salir:** finaliza el simulador.

## Programación orientada a objetos

Se incorporó la clase `Servicio`, que cuenta con un constructor de cinco parámetros:

- `id`: identificador del servicio.
- `nombre`: nombre del servicio.
- `categoria`: categoría a la que pertenece.
- `precio`: precio del servicio.
- `duracion`: duración estimada en horas.

También incluye el método `aplicarDescuento(porcentaje)`, que permite modificar el precio de un servicio aplicando un porcentaje de descuento.

Se crearon tres objetos iniciales mediante la clase `Servicio`:
>>>>>>> 8e6ea4845793e7522071189a8e9361bd132ee8cd

- Limpieza energética.
- Reiki.
- Meditación guiada.
<<<<<<< HEAD
- Armonización de chakras.
- Lectura de tarot.

Incluye un buscador para filtrar los servicios y un formulario que permite incorporar nuevos servicios al catálogo.

### Simulador de sesiones
Permite ingresar los datos del cliente y calcular el costo de las sesiones.

El simulador solicita:
- Nombre del cliente.
- Año de nacimiento.
- Cantidad de sesiones.

A partir de estos datos, calcula la edad aproximada, la duración total y el importe correspondiente.

Además, aplica un **10 % de descuento a partir de la contratación de tres sesiones**.

### Carrito de compras
Permite agregar servicios, visualizar los productos seleccionados, eliminar elementos y consultar el importe total.

También incorpora la posibilidad de continuar con la consulta a través de la sección de contacto.

### Contacto
Incluye un formulario para que los usuarios ingresen sus datos y dejen un mensaje o consulta.

## ⚙️ Funcionalidades implementadas con JavaScript

El archivo `main.js` contiene la lógica y las funcionalidades interactivas del proyecto.

Entre los principales contenidos trabajados se encuentran:

- Declaración de constantes y variables.
- Creación de una clase `Servicio`.
- Uso de constructor con parámetros.
- Creación de instancias mediante `new`.
- Implementación de métodos para modificar propiedades de los objetos.
- Trabajo con arrays de objetos.
- Métodos de arrays para agregar, recorrer y filtrar información.
- Selección de elementos HTML mediante el DOM.
- Manipulación dinámica del contenido HTML.
- Captura de datos ingresados en formularios.
- Eventos `click`, `submit`, `input` y `keydown`.
- Validación de datos ingresados por el usuario.
- Renderizado dinámico de tarjetas de servicios.
- Actualización del carrito de compras.
- Cálculo de importes y descuentos.
- Actualización automática del año en el footer.

La interacción se realiza directamente desde la página mediante formularios, botones y mensajes dinámicos, sin utilizar ventanas emergentes de `prompt()` o `alert()`.

## 🛒 Funcionamiento del carrito

El carrito permite:

1. Seleccionar un servicio del catálogo.
2. Agregarlo al carrito.
3. Visualizar los servicios seleccionados.
4. Eliminar servicios.
5. Actualizar automáticamente la cantidad de elementos.
6. Calcular el total de la compra.
7. Continuar hacia la sección de contacto con la información de los servicios seleccionados.

## 📱 Diseño responsive

El sitio incorpora estilos adaptables para diferentes tamaños de pantalla:

- Computadoras de escritorio.
- Tablets.
- Teléfonos celulares.

Se utilizan media queries para reorganizar los elementos, adaptar las tarjetas y facilitar la navegación desde dispositivos móviles.

## 🚀 Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Verificar que se mantenga la estructura de carpetas.
4. Abrir el archivo `index.html` utilizando la extensión Live Server o un servidor local.

### Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### Vinculación de archivos

Dentro del archivo HTML se incorporan las siguientes referencias:

```html
<link rel="stylesheet" href="./css/styles.css">
<script src="./js/main.js" defer></script>
```

De esta manera, el navegador carga correctamente los estilos y las funcionalidades de JavaScript.

## 📚 Contenidos de aprendizaje aplicados

Durante el desarrollo del proyecto se integraron diferentes conceptos de programación y desarrollo web:

- Estructura semántica HTML.
- Diseño y maquetación con CSS.
- Organización modular con SCSS.
- Variables y mixins.
- Diseño responsive.
- Programación orientada a objetos.
- Clases, constructores, objetos y métodos.
- Arrays y métodos de recorrido.
- Funciones y estructuras condicionales.
- Manipulación del DOM.
- Eventos y formularios.
- Validaciones y renderizado dinámico.

## 🔮 Posibles mejoras futuras

- Incorporar una pasarela de pagos.
- Conectar los formularios con un servicio de envío de mensajes.
- Implementar almacenamiento de datos mediante `localStorage`.
- Agregar un sistema de reservas de turnos.
- Incorporar una base de datos para administrar los servicios.

## 👩‍💻 Autor

**Julián Agustín Gómez**

Proyecto desarrollado con fines educativos, como parte del proceso de aprendizaje de desarrollo web.

---

✨ **Tu Luz Interior – Un espacio para conectar con tu energía y bienestar.**
=======

A estos objetos se les aplicaron diferentes descuentos. Además, se incorporaron otros dos servicios al catálogo: Ar
>>>>>>> 8e6ea4845793e7522071189a8e9361bd132ee8cd
