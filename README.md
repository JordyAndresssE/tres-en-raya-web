# Tres en Raya

Proyecto final de la asignatura Fundamentos de Programación Web. Juego de tres en raya para dos personas desarrollado con HTML5, CSS3 y JavaScript sin librerías externas. Los jugadores ingresan sus nombres y cada partida se guarda en el navegador para consultar el historial.

**Estudiante:** Jordy Andres Espinoza
**Fecha:** noviembre de 2025

## Funcionalidades

- Partidas entre dos jugadores con nombre.
- Cronómetro y conteo de movimientos.
- Detección de victoria y empate.
- Historial de partidas guardado en `localStorage`.

## Tecnologías

- HTML5
- CSS3 con diseño responsive mediante media queries
- JavaScript con módulos ES (`import` y `export`)
- Web Storage API (`localStorage`)

## Estructura

```text
index.html        Página principal del juego
css/styles.css    Estilos
js/game.js        Lógica del juego: turnos, victorias, cronómetro e interfaz
js/storage.js     Lectura y escritura del historial en localStorage
```

## Ejecución

Como el proyecto usa módulos de JavaScript, no puede abrirse directamente desde el archivo HTML. Hay que servirlo con un servidor local desde la carpeta del proyecto:

```bash
python -m http.server 8000
```

Luego abre `http://localhost:8000`. También funcionan la extensión Live Server de Visual Studio Code o `npx http-server -p 8000`.

## Decisiones técnicas

### Persistencia con localStorage

Se eligió `localStorage` en lugar de IndexedDB porque el historial es pequeño, la API es sencilla (`setItem` y `getItem`) y todos los navegadores modernos la soportan. IndexedDB sería más adecuado si hubiera que guardar miles de partidas o hacer búsquedas complejas.

Cada partida se guarda como un objeto JSON bajo la clave `ppw-tresenraya:partidas`:

```json
{
  "jugador1": "Andrés",
  "jugador2": "María",
  "ganador": "Andrés",
  "duracion": "01:23",
  "movimientos": 7,
  "fecha": "2025-11-09T14:30:15.234Z"
}
```

- `jugador1` y `jugador2`: jugadores con X y con O.
- `ganador`: nombre del ganador o `Empate`.
- `duracion`: duración en formato mm:ss.
- `movimientos`: jugadas realizadas, entre 5 y 9.
- `fecha`: fecha y hora en formato ISO 8601.

### Separación en módulos

La lógica del juego (`game.js`) está separada del almacenamiento (`storage.js`) para que el código sea más fácil de entender y mantener.

## Aprendizajes

- Manipulación del DOM con JavaScript puro.
- Almacenamiento local en el navegador.
- Diseño responsive con media queries.
- Accesibilidad web.
- Organización del código en módulos.
