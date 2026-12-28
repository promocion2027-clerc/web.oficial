# CLERC Recuerdos

Aplicación web estática de la promoción CLERC 2027. Reúne una galería de
recursos visuales oficiales y un calendario con las fechas escolares
confirmadas.

## Abrir la aplicación

- En GitHub Pages: <https://promocion2027-clerc.github.io/web.oficial/release/>.
- En una copia local del repositorio, abre `release/index.html` en un navegador
  moderno.
- Para usar el ZIP publicado en **Releases**, extrae todas las carpetas y abre
  `release/index.html`. El paquete incluye los gráficos oficiales que necesita.

No necesita instalación, servidor, cuenta de usuario ni conexión a un servicio
de terceros. Los recursos de CLERC se cargan desde `../assets/images/`.

## Contenido y actualización

- `index.html`: estructura y contenido de la aplicación.
- `styles.css`: diseño adaptable, superficies tipo cristal y efectos visuales.
- `app.js`: galería filtrable y calendario.

La galería inicial muestra gráficos oficiales, no fotografías de actividades.
Para agregar recuerdos fotográficos, utiliza imágenes autorizadas, colócalas en
`assets/images/` y añade sus datos al arreglo `memories` de `app.js`.

El arreglo `events` de `app.js` contiene únicamente las fechas confirmadas:
inicio de clases el 8 de marzo y último día de clases el 17 de diciembre de
2027. Verifica cualquier fecha nueva con la promoción antes de publicarla.

Esta versión no recibe ni publica subidas de usuarios; el contenido se agrega
manualmente al repositorio para poder revisarlo antes de hacerlo público.
