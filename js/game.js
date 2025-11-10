// importar funciones de storage
import * as storage from './storage.js';

// variables del juego
let tablero = ['', '', '', '', '', '', '', '', ''];
let turnoActual = 'X';
let nombreJugador1 = '';
let nombreJugador2 = '';
let contadorMovimientos = 0;
let juegoEnCurso = false;
let tiempoInicio = null;
let temporizador = null;
let segundosTotales = 0;

// combinaciones para ganar
const COMBINACIONES_GANADORAS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // filas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columnas
    [0, 4, 8], [2, 4, 6]             // diagonales
];

// elementos del HTML
const seccionConfig = document.getElementById('config');
const seccionJuego = document.getElementById('game');
const formularioConfig = document.getElementById('configForm');
const celdas = document.querySelectorAll('.cell');
const mensajeJuego = document.getElementById('gameMessage');
const textoTurno = document.getElementById('currentTurn');
const textoMovimientos = document.getElementById('moveCount');
const textoCronometro = document.getElementById('timer');
const textoNombreJ1 = document.getElementById('player1Name');
const textoNombreJ2 = document.getElementById('player2Name');
const botonRevancha = document.getElementById('btnRematch');
const botonNuevoJuego = document.getElementById('btnNewGame');

// elementos del historial
const listaHistorial = document.getElementById('historyList');
const filtroGanador = document.getElementById('filterWinner');
const filtroFechaDesde = document.getElementById('filterDateFrom');
const filtroFechaHasta = document.getElementById('filterDateTo');
const botonAplicarFiltros = document.getElementById('btnApplyFilters');
const botonExportar = document.getElementById('btnExport');
const botonLimpiarHistorial = document.getElementById('btnClearHistory');

// cuando carga la página
document.addEventListener('DOMContentLoaded', inicializar);

function inicializar() {
    // eventos del formulario
    formularioConfig.addEventListener('submit', empezarJuego);
    
    // eventos del tablero
    celdas.forEach(celda => {
        celda.addEventListener('click', clickEnCelda);
        celda.addEventListener('keydown', teclaEnCelda);
    });
    
    // eventos de botones
    botonRevancha.addEventListener('click', iniciarRevancha);
    botonNuevoJuego.addEventListener('click', volverAlInicio);
    
    // eventos del historial
    botonAplicarFiltros.addEventListener('click', aplicarFiltros);
    botonExportar.addEventListener('click', exportarHistorial);
    botonLimpiarHistorial.addEventListener('click', confirmarLimpiar);
    
    // mostrar historial al cargar
    mostrarHistorial();
}

function empezarJuego(evento) {
    evento.preventDefault();
    
    const inputJ1 = document.getElementById('player1');
    const inputJ2 = document.getElementById('player2');
    const selectInicio = document.getElementById('firstPlayer');
    
    nombreJugador1 = inputJ1.value.trim();
    nombreJugador2 = inputJ2.value.trim();
    
    if (!nombreJugador1 || !nombreJugador2) {
        alert('Por favor ingresa ambos nombres');
        return;
    }
    
    // quien empieza
    turnoActual = selectInicio.value === '1' ? 'X' : 'O';
    
    // mostrar nombres
    textoNombreJ1.textContent = nombreJugador1;
    textoNombreJ2.textContent = nombreJugador2;
    
    // cambiar de pantalla
    seccionConfig.hidden = true;
    seccionJuego.hidden = false;
    
    iniciarPartida();
}

function iniciarPartida() {
    // limpiar tablero
    tablero = ['', '', '', '', '', '', '', '', ''];
    contadorMovimientos = 0;
    juegoEnCurso = true;
    segundosTotales = 0;
    tiempoInicio = Date.now();
    
    // actualizar textos
    textoMovimientos.textContent = '0';
    textoCronometro.textContent = '00:00';
    mensajeJuego.textContent = '';
    mensajeJuego.className = 'game-message';
    mostrarTurno();
    
    // limpiar celdas
    celdas.forEach(celda => {
        celda.textContent = '';
        celda.disabled = false;
        celda.classList.remove('x', 'o', 'winner');
    });
    
    botonRevancha.disabled = true;
    
    // empezar cronometro
    empezarCronometro();
}

function empezarCronometro() {
    if (temporizador) {
        clearInterval(temporizador);
    }
    
    temporizador = setInterval(() => {
        segundosTotales = Math.floor((Date.now() - tiempoInicio) / 1000);
        const minutos = Math.floor(segundosTotales / 60);
        const segundos = segundosTotales % 60;
        textoCronometro.textContent = 
            `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    }, 1000);
}

function detenerCronometro() {
    if (temporizador) {
        clearInterval(temporizador);
        temporizador = null;
    }
}

function mostrarTurno() {
    const nombreTurno = turnoActual === 'X' ? nombreJugador1 : nombreJugador2;
    textoTurno.textContent = `${nombreTurno} (${turnoActual})`;
}

function clickEnCelda(evento) {
    const celda = evento.target;
    const indice = parseInt(celda.dataset.index);
    
    hacerMovimiento(indice, celda);
}

function teclaEnCelda(evento) {
    if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        const celda = evento.target;
        const indice = parseInt(celda.dataset.index);
        hacerMovimiento(indice, celda);
    }
}

function hacerMovimiento(indice, celda) {
    // validar si se puede jugar
    if (!juegoEnCurso || tablero[indice] !== '') {
        return;
    }
    
    // marcar celda
    tablero[indice] = turnoActual;
    celda.textContent = turnoActual;
    celda.classList.add(turnoActual.toLowerCase());
    celda.disabled = true;
    
    contadorMovimientos++;
    textoMovimientos.textContent = contadorMovimientos;
    
    // revisar si gano
    const gano = revisarVictoria();
    if (gano) {
        terminarPartida(gano);
        return;
    }
    
    // revisar empate
    if (contadorMovimientos === 9) {
        terminarPartida('empate');
        return;
    }
    
    // cambiar turno
    turnoActual = turnoActual === 'X' ? 'O' : 'X';
    mostrarTurno();
}

function revisarVictoria() {
    for (const combinacion of COMBINACIONES_GANADORAS) {
        const [a, b, c] = combinacion;
        if (tablero[a] && tablero[a] === tablero[b] && tablero[a] === tablero[c]) {
            return { ganador: turnoActual, celdas: combinacion };
        }
    }
    return null;
}

function terminarPartida(resultado) {
    juegoEnCurso = false;
    detenerCronometro();
    
    let ganador;
    let mensaje;
    
    if (resultado === 'empate') {
        ganador = 'Empate';
        mensaje = '¡Empate! Nadie ganó esta vez.';
        mensajeJuego.className = 'game-message empate';
    } else {
        ganador = resultado.ganador === 'X' ? nombreJugador1 : nombreJugador2;
        mensaje = `¡${ganador} ha ganado la partida!`;
        mensajeJuego.className = 'game-message victoria';
        
        // resaltar celdas ganadoras
        resultado.celdas.forEach(indice => {
            celdas[indice].classList.add('winner');
        });
    }
    
    mensajeJuego.textContent = mensaje;
    
    // deshabilitar todas las celdas
    celdas.forEach(celda => celda.disabled = true);
    
    // activar boton de revancha
    botonRevancha.disabled = false;
    
    // guardar en el historial
    guardarEnHistorial(ganador);
}

function guardarEnHistorial(ganador) {
    const duracion = formatearTiempo(segundosTotales);
    
    const partidaNueva = {
        jugador1: nombreJugador1,
        jugador2: nombreJugador2,
        ganador: ganador,
        duracion: duracion,
        movimientos: contadorMovimientos,
        fecha: new Date().toISOString()
    };
    
    const guardado = storage.guardarPartida(partidaNueva);
    if (guardado) {
        mostrarHistorial();
    }
}

function formatearTiempo(segundos) {
    const mins = Math.floor(segundos / 60);
    const secs = segundos % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function iniciarRevancha() {
    iniciarPartida();
}

function volverAlInicio() {
    seccionJuego.hidden = true;
    seccionConfig.hidden = false;
    detenerCronometro();
    formularioConfig.reset();
}

// funciones para el historial
function mostrarHistorial(partidasFiltradas = null) {
    const partidas = partidasFiltradas || storage.obtenerPartidas();
    
    if (partidas.length === 0) {
        listaHistorial.innerHTML = '<p class="no-data">No hay partidas registradas aún.</p>';
        return;
    }
    
    // ordenar por fecha (mas recientes primero)
    partidas.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    
    let html = '<table class="history-table"><thead><tr>' +
        '<th>Fecha</th><th>Jugador 1</th><th>Jugador 2</th>' +
        '<th>Ganador</th><th>Duración</th><th>Movimientos</th>' +
        '</tr></thead><tbody>';
    
    partidas.forEach(partida => {
        const fecha = new Date(partida.fecha);
        const fechaTexto = `${fecha.toLocaleDateString('es-ES')} ${fecha.toLocaleTimeString('es-ES', {hour: '2-digit', minute: '2-digit'})}`;
        
        html += '<tr>' +
            `<td data-label="Fecha">${fechaTexto}</td>` +
            `<td data-label="J1">${partida.jugador1}</td>` +
            `<td data-label="J2">${partida.jugador2}</td>` +
            `<td data-label="Ganador"><strong>${partida.ganador}</strong></td>` +
            `<td data-label="Duración">${partida.duracion}</td>` +
            `<td data-label="Movs">${partida.movimientos}</td>` +
            '</tr>';
    });
    
    html += '</tbody></table>';
    listaHistorial.innerHTML = html;
}

function aplicarFiltros() {
    const filtros = {
        ganador: filtroGanador.value,
        fechaDesde: filtroFechaDesde.value,
        fechaHasta: filtroFechaHasta.value
    };
    
    const partidasFiltradas = storage.filtrarPartidas(filtros);
    mostrarHistorial(partidasFiltradas);
}

function exportarHistorial() {
    const json = storage.exportarJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.download = `tresenraya-historial-${Date.now()}.json`;
    enlace.click();
    
    URL.revokeObjectURL(url);
}

function confirmarLimpiar() {
    const confirmacion = confirm('¿Estás seguro de que quieres eliminar todo el historial? Esta acción no se puede deshacer.');
    
    if (confirmacion) {
        const limpiado = storage.limpiarHistorial();
        if (limpiado) {
            mostrarHistorial();
            alert('Historial limpiado correctamente');
        } else {
            alert('Error al limpiar el historial');
        }
    }
}
