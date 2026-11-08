# nana_tatt — Sitio web oficial

Sitio web estático para **nana_tatt**, el emprendimiento de tatuajes de **Natalia Marín** en Medellín.
Proyecto académico de **Juliana Villada Ruiz** (brief del 03/11/2026).

---

## Fase 1 · Diagnóstico

| Aspecto | Lo que dice el brief |
|---|---|
| Marca | nana_tatt · fundadora Natalia Marín |
| Historia | Ingeniera civil (EAFIT); ejerció algunos años; entra al tatuaje en 2018; formación constante en teoría del color, herramientas y pigmentos |
| Servicios | Tatuajes de gran formato · Tatuajes a color (especialidad) · Diseños personalizados |
| Misión | Servicio de alta calidad y confiable, para que los clientes admiren su piel y su trabajo cada vez que miren un diseño |
| Diferencial | Perspectiva única, mucho color, alto nivel de detalle; la competencia de Medellín casi no tiene página web |
| Público | 20–40 años principalmente; aman el arte permanente; antes de invertir quieren ver diseños, preguntan precios por tamaño y diseños personalizados; usan sobre todo el celular |
| Ubicación | Cerca a la estación Suramericana, Medellín · horario flexible |
| Contacto | WhatsApp 319 472 7357 · Instagram @nana_tatt · Facebook Natalia Marin Rico |
| Objetivo web | Informar y reservar. Acción principal: reservar o contactar. Lo primero que se ve son los diseños |
| Identidad | Logo en caligrafía Brittany Signature; marca divertida; paleta turquesa #79CFC4, rosa pastel #E9A3C5, rosa intenso #C66C9D, negro carbón #202124, blanco rosado #F7F2F5 |

## Fase 2 · Propuesta creativa

- **Concepto:** «La piel como lienzo». Fondos negro carbón donde los tatuajes resaltan, alternados con blanco rosado. Detalles tipo *sticker* (sellos que giran, badges inclinados, cinta en movimiento) para el lado divertido de la marca.
- **Tipografías (Google Fonts):** *Bricolage Grotesque* en títulos (tiene carácter y es un poco juguetona), *DM Sans* en textos y *Yellowtail* en palabras de acento con trazo de pincel, que acompaña la caligrafía del logo. El logo se usa tal cual, como imagen, sin redibujarlo.
- **Elementos gráficos:** degradado turquesa → rosa con la paleta oficial, subrayado de pincel animado como el trazo del logo e íconos SVG propios.
- **Mobile first:** la mayoría de los clientes entra desde el celular, así que hay botón flotante de WhatsApp, botones grandes y un menú a pantalla completa.

## Fase 3 · Mapa del sitio

```
index.html        Inicio: hero con collage de trabajos, trabajos destacados, servicios,
                  diferenciadores, proceso de reserva (4 pasos), resumen "sobre mí" con
                  contador, testimonios (carrusel), llamado a la acción
sobre-mi.html     Historia completa, trayectoria (línea de tiempo), misión y valores
disenos.html      Galería con filtros (tatuajes / diseños digitales) y visor ampliado
contacto.html     Formulario de reserva → WhatsApp, contacto directo, mapa, preguntas frecuentes
```

## Fases 4 y 5 · Desarrollo y verificación

```
nana_tatt/
├── index.html · sobre-mi.html · disenos.html · contacto.html
├── css/styles.css        Variables CSS, Grid/Flexbox, responsive, prefers-reduced-motion
├── js/main.js            JavaScript ES6+ sin librerías
├── assets/
│   ├── images/tatuajes/  6 fotos de tatuajes (WebP optimizado, recortadas de Instagram)
│   ├── images/disenos/   4 diseños digitales (WebP)
│   ├── logos/            Logo oficial con fondo transparente (blanco y negro)
│   └── icons/favicon.png
├── robots.txt · sitemap.xml · README.md
```

**Funciones:** menú hamburguesa accesible (Esc, foco atrapado), cabecera fija, animaciones al desplazarse, contador animado (años desde 2018, se calcula solo), filtros de galería, visor de imágenes con teclado y gesto de deslizar, carrusel de testimonios, acordeón de preguntas frecuentes, validación del formulario, botón flotante de WhatsApp y botón para volver arriba.

**SEO y accesibilidad:** title y meta description propios en cada página, Open Graph, Schema.org (`TattooParlor` y `FAQPage`), jerarquía H1–H3, textos alternativos descriptivos, carga diferida de imágenes, enlace "Saltar al contenido", estados de foco visibles y contraste AA en los textos.

**Verificado:** sin errores de JavaScript, sin imágenes rotas y enlaces internos correctos. Se probó en escritorio (1366 px) y celular (390 px). Además se probaron el menú, los filtros, el visor, las preguntas frecuentes y la validación y apertura de WhatsApp.

---

## Cómo funciona el formulario

El sitio no tiene servidor, así que **el formulario no envía correos**. Valida los datos y abre WhatsApp (`wa.me/573194727357`) con el mensaje ya redactado. La solicitud solo llega a Natalia cuando el cliente presiona "enviar" en WhatsApp, y la página lo explica así, sin mostrar un falso "enviado".
Si más adelante se quiere recibir el formulario por correo, se puede conectar un servicio como Formspree o Netlify Forms (requiere crear una cuenta).

## ⚠️ Pendientes de confirmar con la clienta

1. **Testimonios:** los 4 textos del inicio son **de ejemplo** y están marcados como tal. Reemplázalos por reseñas reales, con nombre y autorización (`index.html`, sección `#testimonios`).
2. **Foto de Natalia:** en `sobre-mi.html` hay un espacio reservado. Guarda la foto como `assets/images/natalia-marin-tatuadora.webp` (proporción 4:5) y cambia el bloque `.portrait-placeholder` por un `<img>`.
3. **Dirección exacta** del estudio (hoy solo dice "cerca a la estación Suramericana").
4. **Abono / cancelaciones:** respuesta pendiente en las preguntas frecuentes de `contacto.html`.
5. **URL exacta de Facebook:** hoy el enlace lleva a una búsqueda de "Natalia Marin Rico". Cambia la variable `FB` por la URL del perfil.
6. **Dominio:** reemplaza `https://www.TU-DOMINIO.com` en el `<head>` de cada página, en `sitemap.xml` y en `robots.txt`.
7. **Proceso de reserva (4 pasos)** y **valores** (calidad, confianza, creatividad, diversión): salen del brief, pero conviene que Natalia los apruebe.
8. **Visión:** el brief no la incluye, por eso no se creó esa sección.

## Cómo abrirlo

Descomprime el ZIP y abre `index.html` con doble clic en cualquier navegador. Funciona sin instalar nada. El mapa y las fuentes de Google necesitan internet.

## Cómo personalizarlo

- **Colores, fuentes y espaciados:** variables al inicio de `css/styles.css` (`:root`).
- **Número de WhatsApp:** búscalo en los HTML (`573194727357`) y en `js/main.js` (`WHATSAPP_NUMBER`).
- **Agregar un trabajo a la galería:** duplica un `<li class="gallery__item">` en `disenos.html` y cambia la imagen, el `alt`, el título y `data-category` (`tatuaje` o `diseno`). Exporta las imágenes en WebP de unos 800 px de ancho.

## Cómo publicarlo (hosting estático gratuito)

- **Netlify:** entra a app.netlify.com/drop y arrastra la carpeta `nana_tatt`.
- **GitHub Pages:** sube los archivos a un repositorio → Settings → Pages → rama `main`.
- **Vercel / Cloudflare Pages:** importa la carpeta como proyecto estático, sin comando de build.

Después conecta el dominio propio y actualiza las URLs del punto 6.
