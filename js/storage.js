// Funciones para guardar y cargar partidas en localStorage
const CLAVE_STORAGE = 'ppw-tresenraya:partidas';

// obtener todas las partidas guardadas
export function obtenerPartidas() {
    try {
        const datos = localStorage.getItem(CLAVE_STORAGE);
        if (datos) {
            return JSON.parse(datos);
        } else {
            return [];
        }
    } catch (error) {
        console.error('Error al leer partidas:', error);
        return [];
    }
}

// guardar una partida nueva
export function guardarPartida(partida) {
    try {
        const partidas = obtenerPartidas();
        partidas.push(partida);
        localStorage.setItem(CLAVE_STORAGE, JSON.stringify(partidas));
        return true;
    } catch (error) {
        console.error('Error al guardar partida:', error);
        return false;
    }
}

// filtrar partidas
export function filtrarPartidas(filtros) {
    let partidas = obtenerPartidas();

    // filtrar por ganador
    if (filtros.ganador && filtros.ganador !== 'all') {
        partidas = partidas.filter(p => {
            if (filtros.ganador === 'empate') {
                return p.ganador === 'Empate';
            } else if (filtros.ganador === 'player1') {
                return p.ganador === p.jugador1;
            } else if (filtros.ganador === 'player2') {
                return p.ganador === p.jugador2;
            }
            return true;
        });
    }

    // filtrar por fecha desde
    if (filtros.fechaDesde) {
        const fechaInicio = new Date(filtros.fechaDesde + 'T00:00:00');
        partidas = partidas.filter(p => new Date(p.fecha) >= fechaInicio);
    }

    // filtrar por fecha hasta
    if (filtros.fechaHasta) {
        const fechaFin = new Date(filtros.fechaHasta + 'T23:59:59');
        partidas = partidas.filter(p => new Date(p.fecha) <= fechaFin);
    }

    return partidas;
}

// exportar partidas a JSON
export function exportarJSON() {
    const partidas = obtenerPartidas();
    return JSON.stringify(partidas, null, 2);
}

// limpiar todo el historial
export function limpiarHistorial() {
    try {
        localStorage.removeItem(CLAVE_STORAGE);
        return true;
    } catch (error) {
        console.error('Error al limpiar historial:', error);
        return false;
    }
}
