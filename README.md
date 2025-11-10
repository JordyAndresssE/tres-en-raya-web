# Tres en Raya - Proyecto Final

**Asignatura:** Fundamentos de Programación Web  
**Estudiante:** Jordy Andres Espinoza  
**Fecha:** Noviembre 2025

## Descripción del Juego

Desarrolle un juego clásico de tres en raya (también conocido como tic-tac-toe) usando completamente HTML5, CSS3 y JavaScript sin usar ninguna librería externa. El juego permite que dos personas jueguen entre sí ingresando sus nombres, y guarda todas las partidas en el navegador para poder ver un historial completo.

## ¿Cómo ejecutar el proyecto?

Como use modulos de JavaScript (import/export), no se puede abrir directamente haciendo doble clic en el archivo HTML. Se necesita usar un servidor local.

### Opción 1: Usando Python (recomendado)

Con Python instalado en la computadora:

1. Abre la terminal o PowerShell
2. Ve a la carpeta del proyecto:
   ```
   cd C:\Users\jordy\Desktop\tresenraya
   ```
3. Ejecuta este comando:
   ```
   python -m http.server 8000
   ```
4. Abre tu navegador y ve a: `http://localhost:8000`

### Opción 2: Usando Live Server en VS Code

1. Instalando la extensión "Live Server" en Visual Studio Code
2. Se abre la carpeta del proyecto en VS Code
3. Haz clic derecho en el archivo index.html
4. Selecciona "Open with Live Server"
5. El navegador se abrirá automáticamente

### Opción 3: Usando Node.js

Con Node.js instalado:
```
npx http-server -p 8000
```

## Decisiones Técnicas

### ¿Por qué localStorage y no IndexedDB?

Decidi usar **localStorage** por las siguientes razones:

1. **Simplicidad:** localStorage es mucho más fácil de usar que IndexedDB. Solo necesité usar `setItem()` y `getItem()` para guardar y leer datos.

2. **Suficiente para el proyecto:** El historial de partidas no va a ser tan grande (probablemente menos de 100 partidas), entonces no necesité una base de datos compleja.

3. **Aprendizaje:** Como es un proyecto de fundamentos, localStorage fue más apropiado para demostrar que entiendo el concepto de persistencia sin complicarme con APIs asíncronas.

4. **Compatibilidad:** Todos los navegadores modernos soportan localStorage sin problemas.

**Nota:** Si el proyecto necesitara guardar miles de partidas o hacer busquedas muy complejas, entonces si hubiera usado IndexedDB.

### Estructura de los datos guardados

Guarde cada partida como un objeto JSON con esta estructura:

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

**Explicación de cada campo:**
- jugador1: nombre del jugador que usa X
- jugador2: nombre del jugador que usa O
- ganador: nombre del ganador o "Empate" si nadie ganó
- duracion: tiempo que duró la partida en formato mm:ss
- movimientos: cuántas jugadas se hicieron (mínimo 5, máximo 9)
- fecha: fecha y hora exacta en formato ISO 8601

Guardé todo en localStorage con la clave `ppw-tresenraya:partidas` para no chocar con otros datos que puedan estar guardados en el navegador.

### Separación en módulos

Dividí el código JavaScript en dos archivos:

- **game.js:** Toda la lógica del juego (turnos, victorias, cronómetro, interfaz)
- **storage.js:** Solo las funciones para guardar y leer del localStorage

Separar el código de esta forma hizo que fuera más fácil de entender y mantener.

## Estructura de Archivos

tresenraya/
│
├── index.html              # Página principal del juego
├── README.md              # Este archivo
│
├── css/
│   └── styles.css         # Todos los estilos del proyecto
│
├── js/
│   ├── game.js           # Lógica principal del juego
│   └── storage.js        # Funciones para localStorage
│
└── assets/
    ├── 


## Conclusiones

Este proyecto me ayudó a entender mejor cómo funcionan:
- La manipulación del DOM con JavaScript puro
- El almacenamiento local en el navegador
- El diseño responsive con media queries
- La importancia de la accesibilidad web
- La organización de código en módulos
