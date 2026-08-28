/**
 * Reglas de validacion del formulario de reserva.
 *
 * Se mantienen como funciones puras y fuera del componente para poder
 * probarlas de forma aislada y reutilizarlas (validacion en vivo al salir
 * de un campo y validacion completa antes de enviar).
 */

/** Numero maximo de comensales admitido por reserva online. */
export const MAX_GUESTS = 10;
/** Numero minimo de comensales. */
export const MIN_GUESTS = 1;
/** Antelacion maxima con la que se puede reservar (en dias). */
export const MAX_DAYS_AHEAD = 365;

/** Devuelve la fecha de hoy en formato YYYY-MM-DD (hora local, no UTC). */
export const todayISO = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
};

/** Devuelve la ultima fecha reservable en formato YYYY-MM-DD. */
export const maxDateISO = () => {
  const max = new Date();
  max.setDate(max.getDate() + MAX_DAYS_AHEAD);
  const offsetMs = max.getTimezoneOffset() * 60 * 1000;
  return new Date(max.getTime() - offsetMs).toISOString().split('T')[0];
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
// Acepta formatos internacionales: +34 600 123 456, (312) 555-0100, etc.
const PHONE_PATTERN = /^\+?[\d\s().-]{7,20}$/;

/**
 * Valida un unico campo y devuelve el mensaje de error, o una cadena vacia
 * si el valor es correcto.
 *
 * @param {string} name nombre del campo
 * @param {*} value valor introducido por el usuario
 * @returns {string} mensaje de error orientado al usuario
 */
export const validateField = (name, value) => {
  switch (name) {
    case 'name': {
      const trimmed = String(value).trim();
      if (!trimmed) return 'Introduce tu nombre completo.';
      if (trimmed.length < 2) return 'El nombre debe tener al menos 2 caracteres.';
      if (trimmed.length > 60) return 'El nombre no puede superar los 60 caracteres.';
      return '';
    }

    case 'email': {
      const trimmed = String(value).trim();
      if (!trimmed) return 'Introduce tu correo electrónico para enviarte la confirmación.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'El correo no es válido. Ejemplo: nombre@correo.com';
      return '';
    }

    case 'phone': {
      const trimmed = String(value).trim();
      // El telefono es opcional: solo se valida si el usuario escribe algo.
      if (!trimmed) return '';
      if (!PHONE_PATTERN.test(trimmed)) return 'El teléfono solo admite números, espacios y los signos + ( ) -';
      return '';
    }

    case 'date': {
      if (!value) return 'Selecciona la fecha de tu reserva.';
      if (value < todayISO()) return 'No es posible reservar en una fecha pasada.';
      if (value > maxDateISO()) return `Solo aceptamos reservas con ${MAX_DAYS_AHEAD} días de antelación.`;
      return '';
    }

    case 'time': {
      if (!value) return 'Selecciona una hora disponible.';
      return '';
    }

    case 'guests': {
      // Un campo numerico vacio llega como cadena vacia, no como NaN.
      if (value === '' || value === null || value === undefined) return 'Indica cuántas personas sois.';
      const guests = Number(value);
      if (Number.isNaN(guests)) return 'El número de comensales debe ser un número.';
      if (!Number.isInteger(guests)) return 'El número de comensales debe ser un número entero.';
      if (guests < MIN_GUESTS) return `La reserva debe ser para ${MIN_GUESTS} persona como mínimo.`;
      if (guests > MAX_GUESTS) return `Para grupos de más de ${MAX_GUESTS} personas, llámanos al (312) 555-0199.`;
      return '';
    }

    case 'occasion': {
      if (!value) return 'Elige una ocasión.';
      return '';
    }

    default:
      return '';
  }
};

/**
 * Valida el formulario completo.
 *
 * @param {object} formData estado actual del formulario
 * @returns {{errors: object, isValid: boolean}} errores por campo y validez global
 */
export const validateForm = (formData) => {
  const errors = {};

  Object.keys(formData).forEach((field) => {
    const message = validateField(field, formData[field]);
    if (message) errors[field] = message;
  });

  return { errors, isValid: Object.keys(errors).length === 0 };
};
