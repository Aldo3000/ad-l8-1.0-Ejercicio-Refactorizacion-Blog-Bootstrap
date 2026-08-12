# 📝 Sitio Web de Blog con Bootstrap

## 📖 Descripción

Este proyecto consiste en un sitio web de blog creado como parte de un proyecto de desarrollo web.

El sitio fue desarrollado utilizando **HTML, CSS, JavaScript y Bootstrap**, siguiendo el diseño proporcionado en el wireframe.

El sitio web contiene tres páginas principales:

* 🏠 **Página de Inicio**
* 👥 **Página "Sobre Nosotros"**
* 📧 **Página de Contacto**

Las tres páginas están conectadas mediante una barra de navegación y utilizan una estructura común con una sección para publicidad, contenido principal, noticias y un pie de página.

---

## 🎯 Objetivos del proyecto

Los principales objetivos de este proyecto son:

* Practicar HTML.
* Practicar CSS.
* Aprender a utilizar Bootstrap.
* Utilizar el sistema de columnas de Bootstrap.
* Crear una barra de navegación utilizando Bootstrap.
* Crear formularios utilizando componentes de Bootstrap.
* Utilizar alertas de Bootstrap.
* Crear botones utilizando Bootstrap.
* Conectar varias páginas HTML.
* Seguir el diseño proporcionado en el wireframe.
* Trabajar con GitHub y Replit.
* Utilizar una paleta de colores consistente.

---

## 🎨 Paleta de colores

El sitio web utiliza **cinco colores principales o menos**.

| Color  | Código HEX | Uso                         |
| ------ | ---------- | --------------------------- |
| Oscuro | `#212529`  | Fondo principal             |
| Claro  | `#f8f9fa`  | Contenido, Navbar y Footer  |
| Negro  | `#000000`  | Texto y bordes              |
| Blanco | `#ffffff`  | Texto sobre fondos oscuros  |
| Rojo   | `#dc3545`  | Elementos activos y botones |

Los colores utilizados están basados principalmente en los colores predeterminados de Bootstrap.

---

## 📁 Estructura del proyecto

```text
bootstrap-blog/
│
├── index.html
├── about.html
├── contact.html
├── style.css
├── script.js
└── README.md
```

### Archivos del proyecto

### `index.html`

Es la página principal del sitio web.

Contiene:

* Barra de navegación de Bootstrap.
* Sección para publicidad.
* Contenido principal del blog.
* Sección para noticias.
* Footer.
* Enlaces a las otras páginas.

---

### `about.html`

Es la página **Sobre Nosotros**.

Contiene información acerca de:

* Nuestro equipo.
* El propósito del proyecto.
* Por qué existe el sitio web.
* Las tecnologías utilizadas.

También mantiene la misma estructura principal del wireframe.

---

### `contact.html`

Es la página **Contacto**.

Contiene un formulario creado utilizando componentes de Bootstrap.

El formulario incluye:

* Campo para correo electrónico.
* Campo para mensaje.
* Botón para enviar.
* Alerta de confirmación.

---

### `style.css`

Es la única hoja de estilos CSS utilizada para las tres páginas.

Contiene los estilos personalizados del sitio, como:

* Colores.
* Fondos.
* Tamaños de texto.
* Espaciado.
* Diseño de las secciones.
* Estilos para dispositivos pequeños.

---

### `script.js`

Contiene la funcionalidad de JavaScript utilizada en el formulario de contacto.

Cuando el usuario envía el formulario, se muestra una alerta indicando que el mensaje fue enviado.

---

# 🧩 Componentes de Bootstrap utilizados

El proyecto utiliza diferentes componentes y características de Bootstrap.

## Barra de navegación

La barra de navegación permite moverse entre las tres páginas:

```text
Home | About Us | Contact Us
```

Cada página contiene enlaces hacia las otras páginas.

---

## Sistema Grid

El diseño utiliza el sistema de 12 columnas de Bootstrap.

La estructura principal es:

```text
┌──────────┬──────────────────────────┬──────────┐
│    AD    │         CONTENT          │   NEWS   │
│          │                          │          │
│ col-md-2 │        col-md-8          │ col-md-2 │
│          │                          │          │
└──────────┴──────────────────────────┴──────────┘
```

Se utilizan:

```html
<div class="row">

    <div class="col-md-2">
        AD
    </div>

    <main class="col-md-8">
        Contenido
    </main>

    <div class="col-md-2">
        Noticias
    </div>

</div>
```

De esta manera:

```text
2 + 8 + 2 = 12 columnas
```

Esto permite seguir la estructura del wireframe proporcionado.

---

## 🃏 Cards

Se utilizan componentes `card` de Bootstrap para organizar algunos contenidos del blog.

Ejemplo:

```html
<div class="card">

    <div class="card-body">

        <h3 class="card-title">
            Título del artículo
        </h3>

        <p class="card-text">
            Contenido del artículo.
        </p>

    </div>

</div>
```

---

## 🔘 Botones

Se utilizan botones de Bootstrap para realizar acciones.

Ejemplo:

```html
<button class="btn btn-danger">
    Enviar mensaje
</button>
```

---

## 📋 Formulario

La página de Contacto utiliza componentes de formulario de Bootstrap.

El formulario contiene:

* Email.
* Mensaje.
* Botón de envío.

Ejemplo:

```html
<input
    type="email"
    class="form-control"
    placeholder="correo@example.com"
>
```

---

## 🚨 Alerta

Después de enviar el formulario aparece una alerta de Bootstrap.

El mensaje mostrado es:

```text
Message sent!
Your message has been sent successfully.
```

La alerta también incluye un botón para cerrarla.

---

# 📄 Páginas del sitio

## 🏠 Página de Inicio

La página de Inicio funciona como la página principal del blog.

Contiene:

* Título del sitio.
* Navbar.
* Espacio para publicidad.
* Contenido principal.
* Espacio para noticias.
* Footer.

La sección central puede contener:

* Artículos.
* Imágenes.
* Videos.
* Texto.
* Cards.
* Otros componentes de Bootstrap.

---

## 👥 Página Sobre Nosotros

La página Sobre Nosotros proporciona información acerca del equipo y del proyecto.

Explica por qué se creó el sitio web y cuál es su propósito.

Por ejemplo:

> Nuestro sitio web fue creado como parte de un proyecto de desarrollo web. El objetivo es practicar HTML, CSS y Bootstrap mientras construimos un blog sencillo y organizado.

La página mantiene la estructura:

```text
Navbar
   ↓
AD | Contenido | Noticias
   ↓
Footer
```

---

# 📧 Página de Contacto

La página de Contacto permite al usuario enviar un mensaje.

El formulario contiene:

```text
Correo electrónico
[________________________]

Mensaje
[________________________]
[________________________]
[________________________]

[ Enviar mensaje ]
```

Cuando el usuario presiona el botón, aparece una alerta:

```text
Message sent!
Your message has been sent successfully.
```

El usuario puede cerrar la alerta utilizando el botón de cerrar.

> **Nota:** El formulario es únicamente demostrativo. No envía realmente un correo electrónico a un servidor.

---

# 💻 Tecnologías utilizadas

Este proyecto utiliza:

* **HTML5**
* **CSS3**
* **JavaScript**
* **Bootstrap 5**
* **GitHub**
* **Replit**

Bootstrap se incluye utilizando un enlace CDN.

---

# 🚀 Cómo ejecutar el proyecto

## Opción 1 — Replit

1. Abrir el proyecto en Replit.
2. Verificar que todos los archivos estén en el proyecto.
3. Ejecutar el proyecto.
4. Abrir `index.html`.
5. Probar los enlaces de navegación.
6. Probar el formulario de contacto.

---

## Opción 2 — Computadora local

Clonar el repositorio:

```bash
git clone URL_DE_TU_REPOSITORIO
```

Entrar a la carpeta del proyecto:

```bash
cd bootstrap-blog
```

Después abrir:

```text
index.html
```

en un navegador.

No es necesario instalar Bootstrap porque se utiliza un CDN.

---

# 🔗 Navegación entre páginas

Las tres páginas están conectadas mediante enlaces HTML.

Ejemplo:

```html
<a href="index.html">Home</a>

<a href="about.html">About Us</a>

<a href="contact.html">Contact Us</a>
```

Esto permite que el usuario pueda navegar fácilmente por todo el sitio.

---

# 📱 Diseño Responsive

El proyecto utiliza el sistema Grid de Bootstrap para que el sitio pueda adaptarse a diferentes tamaños de pantalla.

Por ejemplo:

```html
<div class="col-md-2">
```

```html
<div class="col-md-8">
```

```html
<div class="col-md-2">
```

En pantallas más pequeñas, Bootstrap reorganiza las columnas para mejorar la visualización del contenido.

---

# 📬 Funcionamiento del formulario

El formulario de Contacto utiliza JavaScript para detectar cuando el usuario lo envía.

Ejemplo:

```javascript
const form = document.getElementById("contactForm");
const alert = document.getElementById("successAlert");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert.classList.remove("d-none");

    form.reset();

});
```

El código:

1. Detecta el envío del formulario.
2. Evita que la página se recargue.
3. Muestra la alerta de éxito.
4. Limpia los campos del formulario.

---

# 👥 Integrantes del equipo

* **Nombre del integrante 1** — `integrante1@example.com`
* **Nombre del integrante 2** — `integrante2@example.com`
* **Nombre del integrante 3** — `integrante3@example.com`

> Reemplazar estos nombres y correos por los nombres de los integrantes reales del equipo y correos ficticios.

---

# 📐 Diseño basado en el Wireframe

El sitio sigue la estructura indicada en el wireframe:

```text
                 TÍTULO DEL SITIO

        ┌──────────────────────────────┐
        │ Home | About Us | Contact Us │
        └──────────────────────────────┘

┌────────────┬────────────────────┬────────────┐
│            │                    │            │
│     AD     │      CONTENT       │    NEWS    │
│            │                    │            │
│            │                    │            │
└────────────┴────────────────────┴────────────┘

                    FOOTER
```

Esta estructura se mantiene en las tres páginas.

---

# ✅ Requisitos completados

* [x] HTML utilizado.
* [x] CSS utilizado.
* [x] Bootstrap utilizado.
* [x] Bootstrap conectado mediante CDN.
* [x] Tres páginas creadas.
* [x] Página Home creada.
* [x] Página About Us creada.
* [x] Página Contact Us creada.
* [x] Las tres páginas están conectadas.
* [x] Navbar de Bootstrap utilizado.
* [x] Sistema Grid de Bootstrap utilizado.
* [x] Formulario de Bootstrap utilizado.
* [x] Campo de email incluido.
* [x] Campo de mensaje incluido.
* [x] Botón de envío incluido.
* [x] Alert de Bootstrap utilizado.
* [x] Botón para cerrar el Alert incluido.
* [x] Sección de publicidad incluida.
* [x] Sección de noticias incluida.
* [x] Footer incluido.
* [x] Información de los integrantes incluida.
* [x] Cinco colores o menos utilizados.
* [x] Una sola hoja CSS utilizada.
* [x] Diseño responsive.
* [x] Navegación entre las páginas funcionando.

---

# 📚 Recursos

* [Bootstrap](https://getbootstrap.com/)
* [Documentación de Bootstrap](https://getbootstrap.com/docs/5.3/)
* [Componentes de Bootstrap](https://getbootstrap.com/docs/5.3/components/)
* [Sistema Grid de Bootstrap](https://getbootstrap.com/docs/5.3/layout/grid/)
* [HTML - MDN](https://developer.mozilla.org/es/docs/Web/HTML)
* [CSS - MDN](https://developer.mozilla.org/es/docs/Web/CSS)

---

# 🔮 Mejoras futuras

En el futuro se podrían agregar:

* Artículos reales al blog.
* Imágenes y videos.
* Una sección de noticias funcional.
* Publicidad real.
* Un sistema de búsqueda.
* Categorías para los artículos.
* Un backend para procesar el formulario.
* Envío real de correos electrónicos.
* Más componentes de Bootstrap.
* Mejoras de accesibilidad.
* Base de datos para almacenar publicaciones.

---

# 📄 Licencia

Este proyecto fue creado con fines educativos como parte de una actividad de desarrollo web.

