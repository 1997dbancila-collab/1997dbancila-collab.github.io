# Portfolio de Dennis Bancila

Web personal publicada con GitHub Pages.

## Archivos

- `index.html`: la página (presentación, experiencia, formación y contacto).
- `proyectos.js`: **la lista de proyectos**. Es el único archivo que hay que tocar para añadir uno nuevo.
- `styles.css`: el diseño (colores, tipografías, animaciones).
- `app.js`: las animaciones (red de nodos, textos que se escriben, LEDs) y el pintado de los proyectos. No hace falta tocarlo.
- `cv/`: los tres CV en PDF (sistemas, ciberseguridad, datos e IA).
- `fonts/`: tipografías Space Grotesk y Barlow (licencia OFL).

## Añadir un proyecto

1. Abre `proyectos.js` (en GitHub: el lápiz de "Edit this file").
2. Copia un bloque `{ ... },` entero y pégalo justo debajo de `const PROYECTOS = [`.
3. Cambia título, año, contexto, resumen, detalles y tecnologías.
4. `estado`: `"terminado"` (LED verde) o `"en-curso"` (LED ámbar).
5. Si hay repositorio o demo, añádelo en `enlaces`:
   `{ texto: "Código en GitHub", url: "https://github.com/..." }`
6. "Commit changes". En uno o dos minutos se actualiza la web.

## Cambiar los CV

Sustituye los PDF de la carpeta `cv/` manteniendo el mismo nombre de archivo.

## Al actualizar

Si cambias `styles.css`, `app.js` o `proyectos.js`, sube también `index.html` con el número de `?v=` aumentado en 1, para que los visitantes no vean la versión vieja guardada en su navegador.
