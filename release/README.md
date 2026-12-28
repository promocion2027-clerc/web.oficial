# CLERC Recuerdos

Aplicación web estática de la promoción CLERC 2027. Reúne una galería de
recursos visuales oficiales y un calendario con las fechas escolares
confirmadas. La versión 1.1.0 también puede instalarse como aplicación web
progresiva (PWA) en Android y escritorio.

## Abrir la aplicación

- En GitHub Pages: <https://promocion2027-clerc.github.io/web.oficial/release/>.
- En una copia local del repositorio, abre `release/index.html` en un navegador
  moderno.
- Para usar el ZIP publicado en **Releases**, extrae todas las carpetas y abre
  `release/index.html`. El paquete incluye los gráficos oficiales que necesita.

No requiere instalar nada para usarla en línea. La instalación como PWA y el
modo sin conexión están disponibles desde GitHub Pages mediante HTTPS; abrir
el HTML localmente sirve como vista previa, pero no instala el service worker.
No requiere cuenta de usuario. Los recursos de CLERC se cargan desde
`../assets/images/`.

## Instalar en Android, escritorio o iPhone

- **Android:** abre la aplicación en Chrome y pulsa **Instalar app**, o abre el
  menú del navegador y elige **Instalar aplicación** / **Añadir a pantalla de
  inicio**.
- **Escritorio:** en un navegador compatible, pulsa **Instalar app** o el icono
  de instalación junto a la barra de direcciones.
- **iPhone o iPad:** abre la página en Safari, pulsa **Compartir** y elige
  **Añadir a pantalla de inicio**.

Después de cargarla una vez con conexión, la galería, el calendario y los
gráficos oficiales quedan disponibles sin conexión. Cuando se publique una
nueva versión, el navegador actualizará los archivos de la PWA al volver a
conectarse.

## Contenido y actualización

- `index.html`: estructura y contenido de la aplicación.
- `styles.css`: diseño adaptable, superficies tipo cristal y efectos visuales.
- `app.js`: galería filtrable y calendario.
- `manifest.webmanifest`: nombre, ruta e iconos para instalar la aplicación.
- `pwa.js`: botón de instalación y registro del modo sin conexión.
- `sw.js`: caché local de la aplicación y sus gráficos oficiales.
- `icons/`: iconos de instalación de 192 y 512 píxeles.

La galería inicial muestra gráficos oficiales, no fotografías de actividades.
Para agregar recuerdos fotográficos, utiliza imágenes autorizadas, colócalas en
`assets/images/` y añade sus datos al arreglo `memories` de `app.js`.

El arreglo `events` de `app.js` contiene únicamente las fechas confirmadas:
inicio de clases el 8 de marzo y último día de clases el 17 de diciembre de
2027. Verifica cualquier fecha nueva con la promoción antes de publicarla.

Esta versión no recibe ni publica subidas de usuarios; el contenido se agrega
manualmente al repositorio para poder revisarlo antes de hacerlo público.
Las versiones descargables se publican en la
[sección Releases de GitHub](https://github.com/promocion2027-clerc/web.oficial/releases).
