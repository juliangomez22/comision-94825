# ✨ Tu Luz Interior

**Tu Luz Interior** es un proyecto académico de desarrollo web dedicado a ofrecer servicios de bienestar espiritual, terapias energéticas y crecimiento personal.

El sitio busca transmitir tranquilidad, armonía y espiritualidad mediante una estética visual basada en tonos violetas, lilas, blancos y negros, acompañada de imágenes relacionadas con la energía y los arcángeles.

---

## 🌟 Características del proyecto

### 🏠 Página principal

- Presentación de Tu Luz Interior.
- Diseño visual relacionado con el bienestar espiritual.
- Imágenes ilustrativas de los servicios.
- Navegación intuitiva.
- Diseño adaptable a computadoras, tablets y celulares.

### 🔮 Catálogo de servicios

El catálogo incluye:

- Limpieza energética.
- Reiki.
- Meditación guiada.
- Armonización de chakras.
- Lectura de tarot.

También permite buscar servicios por nombre o categoría y agregar servicios personalizados mediante un formulario.

### 🛒 Carrito de compras

El carrito permite:

- Agregar servicios.
- Agrupar servicios iguales.
- Acumular las cantidades de servicios repetidos.
- Calcular subtotales y el importe total.
- Visualizar la cantidad total de unidades.
- Eliminar servicios.
- Vaciar el carrito.
- Conservar la información al actualizar la página mediante `localStorage`.

**Ejemplo:** si se agregan dos sesiones de Reiki de $15.000 cada una, se muestra una sola línea con cantidad 2 y subtotal de $30.000.

### 🧮 Simulador de sesiones

El simulador permite calcular el importe de las sesiones según los datos ingresados.

Características:

- Precio de referencia: $15.000 por sesión.
- Duración estimada: 1 hora por sesión.
- Descuento del 10% a partir de 3 sesiones.
- Validación de los datos.
- Cálculo de edad aproximada.
- Cálculo de horas totales.
- Cálculo del precio sin descuento, descuento aplicado y total final.
- Guardado del historial de simulaciones.
- Modificación de simulaciones existentes.
- Eliminación de simulaciones guardadas.
- Recuperación del historial al volver a ingresar al sitio.

### 📩 Formulario de contacto

- Validación de campos obligatorios.
- Confirmación visual al completar el formulario.

---

## 💾 Tarea de sincronización de estado con localStorage

Se implementó la persistencia de información utilizando `localStorage`, para conservar los datos del proyecto incluso después de actualizar o cerrar la página.

### 1. Almacenamiento de información

Se utilizan tres claves para organizar los datos:

| Clave | Información almacenada |
|---|---|
| `tuLuzInterior_simulaciones` | Historial de simulaciones. |
| `tuLuzInterior_carrito` | Servicios agregados al carrito. |
| `tuLuzInterior_servicios` | Servicios personalizados. |

### 2. JSON.parse() y JSON.stringify()

Se implementaron dos funciones para recuperar y guardar información:

- `recuperarDatos()`: recupera los datos de `localStorage` y utiliza `JSON.parse()` para convertir el texto almacenado nuevamente en datos JavaScript.
- `guardarDatos()`: utiliza `JSON.stringify()` para convertir los datos en texto y almacenarlos en `localStorage`.

También se contempla un valor inicial cuando todavía no existen datos guardados y se maneja la recuperación de información ante posibles errores de lectura.

### 3. Operaciones sobre las simulaciones

El historial de simulaciones permite realizar las operaciones solicitadas:

- **Crear:** al completar el formulario, se genera un nuevo objeto de simulación.
- **Leer:** las simulaciones guardadas se recuperan y se muestran dinámicamente en el DOM.
- **Modificar:** el botón «Modificar» recupera los datos de una simulación y permite actualizarla desde el formulario.
- **Eliminar:** el botón «Eliminar» quita la simulación seleccionada y sincroniza los cambios con `localStorage`.

Cada simulación contiene información como identificador, nombre, año de nacimiento, edad, cantidad de sesiones, horas totales, importes y fecha.

### 4. Conceptos de JavaScript aplicados

La implementación incorpora los siguientes recursos:

| Recurso | Aplicación |
|---|---|
| `localStorage.setItem()` | Guardar información. |
| `localStorage.getItem()` | Recuperar información. |
| `JSON.parse()` | Convertir texto JSON en datos JavaScript. |
| `JSON.stringify()` | Convertir datos JavaScript en texto JSON. |
| Operador ternario `? :` | Calcular si corresponde aplicar el descuento. |
| Operador `??` | Asignar un valor alternativo cuando no existe un identificador o cantidad. |
| Destructuring | Extraer propiedades de los objetos de simulación y servicios. |
| `map()` | Modificar una simulación existente. |
| `filter()` | Eliminar una simulación del historial. |
| `find()` | Buscar servicios y simulaciones. |
| Eventos del DOM | Gestionar formularios, botones e interacciones. |

La aplicación utiliza manipulación del DOM y eventos para gestionar las interacciones, sin recurrir a `prompt()`, `alert()` ni `console` en el código entregado.

### 5. Pruebas realizadas y resultados

Se realizaron pruebas funcionales para verificar el almacenamiento, la recuperación, la modificación y la eliminación de información mediante `localStorage`.

| Prueba | Procedimiento | Resultado obtenido |
|---|---|---|
| Crear simulación | Se completó el simulador con los datos de Julian Gomez y 3 sesiones. | Se guardó correctamente en el historial, con un total de $40.500 y un descuento de $4.500. |
| Recuperar simulación | Se actualizó la página. | La simulación continuó visible en el historial. |
| Modificar simulación | Se modificó la cantidad de 3 a 5 sesiones. | Se actualizó el registro existente, sin duplicarlo. El nuevo total fue de $67.500. |
| Eliminar simulación | Se seleccionó «Eliminar» en el historial. | La simulación desapareció y el historial quedó vacío después de actualizar la página. |
| Agrupar servicios | Se agregó Reiki dos veces al carrito. | Se mostró una sola línea como `Reiki x 2`, con un subtotal de $30.000. |
| Persistencia del carrito | Se actualizó la página con Reiki agregado dos veces. | El carrito recuperó correctamente las dos unidades. |
| Servicio personalizado | Se agregó Aromaterapia, de la categoría Bienestar energético, por $12.000 y una hora de duración. | El servicio permaneció en el catálogo después de actualizar la página. |

### 6. Verificación desde el navegador

También se puede comprobar directamente el almacenamiento:

1. Ejecutar el proyecto utilizando Live Server.
2. Abrir las herramientas de desarrollador del navegador con `F12`.
3. Ingresar en la pestaña **Application** (en algunos navegadores puede aparecer como **Almacenamiento**).
4. Seleccionar **Local Storage** y el origen correspondiente al proyecto.
5. Comprobar la existencia de las claves:
   - `tuLuzInterior_simulaciones`
   - `tuLuzInterior_carrito`
   - `tuLuzInterior_servicios`
6. Realizar operaciones desde la página y observar cómo se actualizan los datos almacenados.

### 7. Evidencias de funcionamiento

Se recomienda incorporar capturas de pantalla que permitan verificar visualmente las funcionalidades implementadas.

Las evidencias pueden incluir:

- **Simulador:** cálculo de sesiones y resultado obtenido.
- **Historial:** simulación guardada y visible después de actualizar la página.
- **Modificación:** registro actualizado sin generar duplicados.
- **Eliminación:** historial vacío después de borrar una simulación.
- **Carrito:** Reiki x 2 con subtotal de $30.000.
- **Servicios personalizados:** Aromaterapia incorporada al catálogo.
- **Local Storage:** visualización de las tres claves utilizadas para persistir los datos.

Estas capturas complementan la documentación y permiten comprobar el funcionamiento de los principales requisitos de la consigna.

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura y contenido. |
| CSS3 | Diseño y estilos. |
| SCSS / SASS | Organización y compilación de estilos. |
| JavaScript | Funcionalidades e interactividad. |
| DOM | Manipulación dinámica del contenido. |
| localStorage | Persistencia de datos en el navegador. |
| JSON | Conversión y almacenamiento de datos. |
| Git | Control de versiones. |
| GitHub | Repositorio del proyecto. |

---

## 📂 Estructura del proyecto

```text
TU-LUZ-INTERIOR/
│
├── index.html
├── README.md
│
├── assets/
│   └── img/
│       ├── arcangel.jpg
│       ├── limpieza.jpg
│       ├── reikisanador.jpg
│       └── tuluz.logo.png
│
├── css/
│   ├── styles.css
│   └── styles.css.map
│
├── js/
│   └── main.js
│
└── scss/
    ├── main.scss
    ├── base/
    │   ├── _reset.scss
    │   └── _tipografia.scss
    ├── components/
    │   ├── _buttons.scss
    │   ├── _cards.scss
    │   └── _carrito.scss
    ├── layout/
    │   ├── _footer.scss
    │   ├── _header.scss
    │   └── _navbar.scss
    ├── pages/
    │   └── _home.scss
    └── utilities/
        ├── _mixins.scss
        └── _variables.scss
```

---

## ⚙️ Instalación y ejecución

### Requisitos

- Tener instalado Git.
- Contar con Visual Studio Code o un editor de código equivalente.
- Tener un navegador web actualizado.
- Para compilar SCSS, contar con Sass instalado.
- Para realizar la verificación de sintaxis de JavaScript, contar con Node.js instalado.

### Clonar el repositorio

```bash
git clone https://github.com/juliangomez22/comision-94825.git
```

Ingresar a la carpeta del proyecto:

```bash
cd comision-94825
```

### Ejecutar el proyecto

Abrir la carpeta en Visual Studio Code y ejecutar `index.html` utilizando la extensión **Live Server**.

Se recomienda utilizar Live Server para ejecutar el proyecto desde un servidor local.

### Compilar SCSS

Para observar y compilar los cambios de los estilos automáticamente:

```bash
sass --watch scss/main.scss css/styles.css
```

### Verificar la sintaxis de JavaScript

Desde la terminal, ubicada en la carpeta raíz del proyecto, ejecutar:

```powershell
node --check .\js\main.js
```

Si el comando no devuelve errores, la comprobación de sintaxis de JavaScript se realizó correctamente.

---

## 🎨 Identidad visual

La identidad visual está basada en:

- **Violeta:** espiritualidad y transformación.
- **Lila:** tranquilidad y armonía.
- **Blanco:** pureza y luminosidad.
- **Negro:** contraste y elegancia.

---

## 📚 Objetivos de aprendizaje

Este proyecto permite aplicar los conocimientos adquiridos durante el curso:

- Estructuración de páginas mediante HTML.
- Diseño y estilos mediante CSS y SCSS.
- Programación con JavaScript.
- Creación y manipulación de objetos.
- Trabajo con arrays y métodos de orden superior.
- Manipulación del DOM.
- Implementación de eventos.
- Validación de formularios.
- Persistencia de datos con `localStorage`.
- Conversión de información con JSON.
- Sincronización del estado de la aplicación.
- Organización de archivos y carpetas.
- Uso de Git y GitHub.

---

## 👨‍💻 Autor

**Julián Agustín Gómez**

Proyecto académico: **Tu Luz Interior**.

Desarrollado como práctica de aprendizaje y aplicación de tecnologías de desarrollo web.

---

✨ *Tu Luz Interior — Un espacio para conectar con tu energía, encontrar armonía y descubrir tu luz interior.*
