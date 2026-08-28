/**
 * API simulada de reservas.
 *
 * Reproduce el script `random-booking-api.js` que proporciona el curso:
 * genera de forma pseudoaleatoria (pero determinista para una misma fecha)
 * los horarios disponibles y confirma el envio de una reserva.
 *
 * Al ser determinista, las pruebas unitarias pueden comprobar los resultados
 * sin depender del azar.
 */

const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

/**
 * Devuelve los horarios disponibles para una fecha dada.
 * @param {Date} date fecha seleccionada por el usuario
 * @returns {string[]} lista de horarios en formato HH:MM
 */
export const fetchAPI = function (date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(i + ':00');
    }
    if (random() < 0.5) {
      result.push(i + ':30');
    }
  }
  return result;
};

/**
 * Envia la reserva al backend simulado.
 * @param {object} formData datos del formulario de reserva
 * @returns {boolean} true si la reserva se registro correctamente
 */
export const submitAPI = function (formData) {
  // El backend real validaria los datos; aqui basta con confirmar que llegan.
  return Boolean(formData);
};
