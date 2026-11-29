# ✨ Tu Luz Interior

**Tu Luz Interior** es un proyecto de desarrollo web realizado como parte de una práctica de programación. Se trata de una página web dedicada a ofrecer servicios de bienestar espiritual, terapias energéticas y crecimiento personal.

El sitio busca transmitir tranquilidad, armonía y espiritualidad mediante una estética visual basada en tonos violetas, lilas, blancos y negros, acompañada de imágenes relacionadas con la energía y los arcángeles.

---

## 🌟 Características del proyecto

El sitio cuenta con una interfaz responsive y diferentes funcionalidades desarrolladas con HTML, CSS y JavaScript.

### 🏠 Página principal
- Presentación de Tu Luz Interior.
- Diseño visual relacionado con el bienestar espiritual.
- Imágenes ilustrativas de los servicios.
- Navegación intuitiva.
- Diseño adaptable a computadoras, tablets y celulares.

### 🔮 Catálogo de servicios

El proyecto incluye un catálogo interactivo con los siguientes servicios:

- Limpieza energética.
- Reiki.
- Meditación guiada.
- Armonización de chakras.
- Lectura de tarot.

Cada servicio cuenta con su descripción y precio correspondiente.

### 🛒 Carrito de compras

Se desarrolló un carrito de compras interactivo mediante JavaScript que permite:

- Agregar servicios al carrito.
- Visualizar los servicios seleccionados.
- Identificar la cantidad de sesiones de cada servicio.
- Agrupar servicios iguales en un mismo elemento.
- Sumar automáticamente las cantidades de servicios repetidos.
- Calcular el subtotal de cada servicio.
- Actualizar el importe total de la compra.
- Visualizar la cantidad total de servicios agregados.
- Eliminar servicios del carrito.
- Actualizar dinámicamente la información sin recargar la página.

**Ejemplo de funcionamiento:**

Si el usuario agrega dos sesiones de Reiki a $15.000 cada una, el carrito muestra:

| Servicio | Cantidad | Subtotal |
|---|---:|---:|
| Reiki | 2 | $30.000 |

De esta manera, los servicios iguales se agrupan y sus importes se acumulan automáticamente.

### 💻 Funcionalidades JavaScript

El proyecto incorpora conceptos fundamentales de JavaScript:

- Declaración de variables mediante `let` y `const`.
- Funciones y funciones flecha.
- Objetos y arrays.
- Programación orientada a objetos.
- Uso de clases y métodos.
- Manipulación del DOM.
- Eventos de interacción del usuario.
- Métodos de orden superior.
- Métodos `forEach()`, `map()`, `filter()` y `find()`.
- Renderizado dinámico de elementos HTML.
- Gestión de cantidades y cálculos automáticos.
- Actualización dinámica del contenido de la página.

### 🔍 Búsqueda y administración de servicios

- Búsqueda de servicios por nombre o categoría.
- Filtrado dinámico del catálogo.
- Incorporación de servicios mediante formularios.
- Validación de los datos ingresados.
- Actualización del catálogo sin necesidad de recargar la página.

### 🧮 Simulador de sesiones

El proyecto también incorpora un simulador de sesiones que permite calcular el importe de los servicios según la cantidad seleccionada.

Características:

- Precio de referencia por sesión: $15.000.
- Duración estimada: 1 hora por sesión.
- Descuento del 10% a partir de 3 sesiones.
- Validación de datos ingresados.
- Cálculo de edad según el año de nacimiento.
- Cálculo de horas totales.
- Cálculo de subtotales y total final.

### 📩 Formulario de contacto

- Formulario interactivo.
- Validación de campos obligatorios.
- Confirmación visual al completar el formulario.

### 📱 Diseño responsive

La página está preparada para adaptarse a diferentes dispositivos:

- Computadoras de escritorio.
- Tablets.
- Teléfonos celulares.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura y contenido de la página. |
| CSS3 | Diseño, estilos y distribución visual. |
| SCSS / SASS | Organización y compilación de estilos. |
| JavaScript | Funcionalidades e interactividad. |
| DOM | Manipulación dinámica del contenido. |
| Git | Control de versiones. |
| GitHub | Almacenamiento y publicación del código. |

---

## 📂 Estructura del proyecto

```text
TU-LUZ-INTERIOR/
│
├── index.html
│
├── css/
│   └── styles.css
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
│   ├── _home.scss
│   └── _animaciones.scss
│
├── js/
│   └── main.js
│
├── assets/
│   └── img/
│       ├── tuluz.logo.png
│       ├── arcangel.jpg
│       ├── limpieza.jpg
│       └── reikisanador.jpg
│
└── README.md
```

---

## 🎨 Identidad visual

La identidad visual de Tu Luz Interior está basada en:

- **Violeta:** espiritualidad y transformación.
- **Lila:** tranquilidad y armonía.
- **Blanco:** pureza y luminosidad.
- **Negro:** contraste y elegancia.

Se utilizan tipografías modernas y elementos visuales que acompañan la temática espiritual del proyecto.

---

## ⚙️ Instalación y ejecución

Para visualizar el proyecto localmente:

1. Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

2. Ingresar a la carpeta del proyecto.

3. Abrir el archivo `index.html` en el navegador o utilizar la extensión Live Server de Visual Studio Code.

Para trabajar con los estilos SCSS y generar el CSS:

```bash
sass --watch scss/main.scss css/styles.css
```

---

## 📚 Objetivos de aprendizaje

Este proyecto tiene como objetivo aplicar los conocimientos adquiridos durante el curso de desarrollo web, especialmente:

- Estructuración de páginas mediante HTML.
- Diseño y estilos mediante CSS y SCSS.
- Programación con JavaScript.
- Creación y manipulación de objetos.
- Trabajo con arrays y métodos de orden superior.
- Manipulación del DOM.
- Implementación de eventos.
- Desarrollo de funcionalidades interactivas.
- Validación de formularios.
- Organización de archivos y carpetas.
- Uso de Git y GitHub para el control de versiones.

---

## 👨‍💻 Autor

**Julián Agustín Gómez**

Proyecto académico: **Tu Luz Interior**.

Desarrollado como práctica de aprendizaje y aplicación de tecnologías de desarrollo web.

---

✨ *Tu Luz Interior — Un espacio para conectar con tu energía, encontrar armonía y descubrir tu luz interior.*