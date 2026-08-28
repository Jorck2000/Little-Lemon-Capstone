/**
 * Reductor de horarios disponibles.
 *
 * Se mantiene fuera del componente para poder probarlo de forma aislada:
 * son funciones puras que reciben un estado y devuelven uno nuevo.
 */
import { fetchAPI } from '../api/bookingApi';

/** Horarios de reserva por defecto si la API no devuelve nada. */
export const DEFAULT_TIMES = ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

/**
 * Estado inicial del reductor: horarios disponibles para el dia de hoy.
 * @returns {string[]} horarios disponibles
 */
export const initializeTimes = () => {
  const times = fetchAPI(new Date());
  // Caso extremo: si la API falla o devuelve una lista vacia usamos los
  // horarios por defecto, para que el formulario nunca quede sin opciones.
  return times && times.length > 0 ? times : DEFAULT_TIMES;
};

/**
 * Recalcula los horarios disponibles cuando cambia la fecha seleccionada.
 *
 * @param {string[]} state horarios actuales
 * @param {{type: string, date?: string}} action accion despachada
 * @returns {string[]} nuevos horarios disponibles
 */
export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES': {
      // Sin una fecha valida no hay nada que recalcular: conservamos el estado.
      if (!action.date) return state;

      const selectedDate = new Date(`${action.date}T00:00:00`);
      if (Number.isNaN(selectedDate.getTime())) return state;

      const times = fetchAPI(selectedDate);
      return times && times.length > 0 ? times : DEFAULT_TIMES;
    }

    case 'RESET_TIMES':
      return initializeTimes();

    default:
      return state;
  }
};
