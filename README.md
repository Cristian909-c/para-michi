# Michi — nuestra magia de conectar ❤️

Sitio romántico interactivo para publicar con GitHub Pages.

## Incluye
- Video vertical a pantalla completa al abrir la página; intenta iniciar automáticamente y muestra Continuar al segundo 16.
- Botón para continuar al terminar o saltar.
- Tres recuerdos destacados y galería de seis fotos con ampliación.
- Cuatro preguntas interactivas.
- Reproductor de audio local para integrar el archivo de la canción que el usuario proporcionará (sin YouTube).
- Caricatura ilustrada que entra bailando desde una esquina al final.

## Publicar en GitHub Pages
1. Crea un repositorio público llamado `para-michi`.
2. Descomprime este ZIP y sube el contenido de la carpeta `michi-experiencia` (no la carpeta contenedora) a la raíz del repositorio.
3. Abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige `main` y `/ (root)`, guarda y espera a que se publique.
6. El enlace tendrá este formato: `https://TU-USUARIO.github.io/para-michi/`.

## Importante
- Prueba el enlace desde un celular antes de enviarlo.
- Los navegadores suelen bloquear el autoplay con sonido. El video inicial tiene un botón para iniciar y activar sonido; la canción se carga al llegar al final, tras la interacción de ella.
- La canción se reproduce desde el video oficial de YouTube; se requiere conexión a internet.
- Las fotos y el video se guardan localmente dentro de `assets`, por lo que se publican junto con el sitio.
- Los textos de los recuerdos son editables en `index.html`; revisa los títulos si quieres asignar con exactitud cuál foto corresponde a Puebla o a la primera salida.


## Autoplay del video
El video se inicia automáticamente en silencio porque Safari/iPhone y muchos navegadores bloquean el autoplay con sonido. Michi puede activar el sonido con el botón flotante. Al llegar al segundo 16 aparece **CONTINUAR**.

## Agregar la canción
Cuando tengas el archivo de audio, colócalo dentro de `assets` con el nombre `la-magia-de-conectar.mp3`. El reproductor local ya está preparado para ese nombre; no usa YouTube.

## Actualización: distancia y canción
- Se añadió una mini historia entre Estado de México y Morelos con la distancia corregida a **72 km**.
- Se agregaron luces cálidas y de colores en las cuatro esquinas y una escena de ruta nocturna festiva.
- La canción proporcionada por el usuario está integrada como `assets/la-magia-de-conectar.mp3` y se reproduce desde el sitio, sin YouTube.

## Cierre actualizado
- El reproductor visible fue eliminado; el audio se reproduce sin controles desde el archivo MP3 local.
- Al final aparece un carrusel automático con las nueve fotografías mientras suena la canción.
- Cuando termina el audio, la página pasa a un agradecimiento con fondo desvanecido y después muestra **Welcome 2027**.
- El botón Continuar del video aparece al llegar aproximadamente al segundo 16 (umbral 15.7 s para compensar el redondeo de algunos navegadores).
