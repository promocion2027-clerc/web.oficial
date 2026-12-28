# CLERC — Sitio web de la promoción 2027

Este repositorio contiene el sitio oficial de la promoción escolar CLERC 2027.
La página reúne la identidad visual de la promoción, una breve presentación,
el escudo de la institución y un acceso a la cuenta de TikTok.

**Sitio publicado:** [https://promocion2027-clerc.github.io/web.oficial/](https://promocion2027-clerc.github.io/web.oficial/)

## ¿Por qué existe este sitio?

Una promoción escolar comparte recuerdos, actividades e información durante
una etapa importante. El sitio ofrece un punto de referencia sencillo para
presentar a CLERC 2027 y enlazar sus canales públicos desde una página propia.

La página se mantiene deliberadamente ligera y directa:

- Se abre desde un enlace público, sin instalar una aplicación.
- Se adapta a teléfonos y computadoras.
- Presenta la promoción y sus elementos de identidad sin depender de un
  servidor o de una base de datos.
- Permite actualizar textos e imágenes desde este repositorio y volver a
  publicar automáticamente los cambios.

La portada es un punto de partida. Se pueden añadir novedades y contenido
confirmado de la promoción a medida que esté disponible, manteniendo el sitio
claro y fácil de navegar.

## Qué encontrarás en la página

- **Presentación:** identifica a CLERC como la promoción escolar de 2027.
- **Temporizador en tiempo real:** antes de iniciar las clases, cuenta hasta el
  lunes 8 de marzo de 2027; durante el año escolar, muestra el tiempo restante
  hasta el viernes 17 de diciembre de 2027. Usa la hora de Perú (UTC−5) y se
  actualiza cada segundo.
- **Gráfico de 5.º de secundaria:** ilustración vectorial con los colores de la
  promoción y efectos que respetan la preferencia de movimiento reducido.
- **Estilo visual:** superficies translúcidas con desenfoque y reflejos suaves,
  bordes redondeados y acentos de luz inspirados en Material You y el cristal
  líquido, conservando la paleta original de CLERC.
- **CLERC Recuerdos:** aplicación independiente con galería filtrable de
  gráficos oficiales y calendario de fechas escolares confirmadas. También se
  puede instalar como aplicación web progresiva (PWA) en Android y escritorio,
  con recursos disponibles sin conexión después de la primera carga. La versión
  1.2.0 añade un APK Android descargable desde
  [GitHub Releases](https://github.com/promocion2027-clerc/web.oficial/releases/tag/v1.2.0).
- **Emblema de la promoción:** muestra el logo con la pantera y detalles
  dorados.
- **Identidad institucional:** presenta el escudo de la institución.
- **TikTok:** incluye el código QR y un enlace directo a
  [@clerc4toa](https://www.tiktok.com/@clerc4toa).
- **Ilustración de graduación:** gráfico vectorial creado para acompañar el
  título de la página.

## Identidad visual

La paleta sigue los colores solicitados para el sitio:

| Uso | Color |
| --- | --- |
| Fondo principal | Negro `#11100f` |
| Acento principal | Amarillo dorado `#f3c64e` |
| Detalles dorados | Dorado `#d7a928` |
| Acentos cálidos | Naranja `#ef7f2d` |
| Texto secundario | Plata `#c7c9cc` |

El contraste oscuro con acentos cálidos busca que los títulos, emblemas y
enlaces importantes destaquen sin recargar la página.

El diseño combina superficies oscuras y tonales, esquinas amplias y capas de
cristal translúcido con desenfoque, brillo y elevación sutil. Los efectos
animados son decorativos y respetan la preferencia del sistema por reducir el
movimiento; no requieren librerías externas.

## Estructura del repositorio

```text
.
├── index.html
├── README.md
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   └── images/
│       ├── .gitkeep
│       ├── cuenta-tiktok.webp
│       ├── logo-blanco.jpeg
│       ├── logo-ilustrativo.webp
│       ├── logo-institucional.especial.webp
│       ├── logo-institucional.webp
│       ├── logo-negro.jpeg
│       ├── promocion-2027.svg
│       └── quinto-secundaria.svg
└── release/
    ├── index.html
    ├── styles.css
    ├── app.js
    ├── pwa.js
    ├── manifest.webmanifest
    ├── sw.js
    ├── build-apk.bat
    ├── android/
    ├── icons/
    │   ├── icon-192.png
    │   └── icon-512.png
    └── README.md
```

`index.html` contiene la estructura, los estilos y el contenido de la página.
Los archivos de `assets/images/` son los recursos visuales utilizados o
disponibles para futuras actualizaciones. `quinto-secundaria.svg` es el gráfico
vectorial de la promoción. Las variantes de logo que no se muestran actualmente
se conservan para poder elegirlas si el diseño cambia.

## Aplicación CLERC Recuerdos

La aplicación está separada del sitio principal en `release/` y se publica en
[la ruta de GitHub Pages](https://promocion2027-clerc.github.io/web.oficial/release/).
Su galería inicial usa gráficos oficiales y permite filtrarlos por categoría.
El calendario contiene solamente el inicio de clases del 8 de marzo y el último
día del 17 de diciembre de 2027; no se inventan actividades.

La app es estática y no recibe fotos ni datos personales de visitantes. Para
añadir contenido, revisa `release/README.md`: allí se explica cómo incorporar
imágenes autorizadas y fechas confirmadas. Las versiones listas para descargar
se publican en la [sección Releases de GitHub](https://github.com/promocion2027-clerc/web.oficial/releases).

### Instalar CLERC Recuerdos

Abre la [aplicación](https://promocion2027-clerc.github.io/web.oficial/release/)
en Chrome para Android y pulsa **Instalar app**; también puedes usar el menú del
navegador y elegir **Instalar aplicación** o **Añadir a pantalla de inicio**.
En computadoras compatibles, utiliza el icono de instalación de la barra de
direcciones. En iPhone y iPad, abre el enlace en Safari y usa **Compartir →
Añadir a pantalla de inicio**.

La PWA guarda en caché la interfaz y los gráficos oficiales para poder abrirlos
sin conexión después de visitar la aplicación una vez. No almacena los cambios
de visitantes ni solicita permisos de publicación. La versión actual y sus
paquetes se anuncian en Releases.

## Cómo actualizar las imágenes

1. Añade el archivo a `assets/images/`.
2. Usa un nombre corto y descriptivo, sin espacios; por ejemplo,
   `actividad-deportiva.webp`.
3. En `index.html`, referencia la ruta relativa, como
   `assets/images/actividad-deportiva.webp`.
4. Incluye un texto alternativo descriptivo (`alt`) en las imágenes con
   contenido. Para un adorno visual que no añade información, usa `alt=""`.
5. Antes de publicar, comprueba que la ruta y el nombre coincidan exactamente.

Se pueden usar formatos como WebP, JPEG, PNG y SVG. Conviene optimizar las
fotografías para que la página cargue rápido y conservar los logos en la mejor
calidad disponible.

## Publicación con GitHub Pages

El sitio es HTML estático: no necesita instalar dependencias ni ejecutar un
comando de compilación. GitHub Pages está configurado para usar **GitHub
Actions**. El workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml)
publica el contenido de la raíz del repositorio.

- Un `push` a la rama `main` inicia la publicación automáticamente.
- También se puede iniciar manualmente desde la pestaña **Actions** de GitHub.
- El estado y los registros de cada publicación aparecen en esa misma pestaña.
- La URL publicada es
  [promocion2027-clerc.github.io/web.oficial](https://promocion2027-clerc.github.io/web.oficial/).

Después de un cambio, espera a que el workflow termine correctamente y abre el
sitio publicado para revisar el resultado. La publicación puede tardar un poco
en reflejarse.

## Mantenimiento

Al editar la página, conserva su diseño adaptable, los enlaces accesibles por
teclado y los textos alternativos de las imágenes. Verifica los enlaces
externos y el contenido antes de subir cambios. No guardes contraseñas,
tokens ni otros datos privados en este repositorio.

Cada vez que se añada una función, sección, recurso o cambio visual al
repositorio, actualiza este README en el mismo cambio para que la documentación
describa el contenido y los archivos vigentes.
