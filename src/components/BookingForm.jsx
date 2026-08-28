import { useMemo, useRef, useState } from 'react';
import { occasions, restaurant } from '../data/content';
import {
  validateField,
  validateForm,
  todayISO,
  maxDateISO,
  MIN_GUESTS,
  MAX_GUESTS,
} from '../utils/validation';
import './BookingForm.css';

/** Estado inicial del formulario. */
const emptyForm = {
  name: '',
  email: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  occasion: 'Ninguna',
};

/**
 * Formulario de reserva de mesa.
 *
 * Estrategia de validacion:
 *  1. Al salir de un campo (onBlur) se valida ese campo y se marca como "tocado".
 *  2. Un campo ya tocado se revalida en cada pulsacion, para que el error
 *     desaparezca en cuanto el usuario corrige el valor.
 *  3. Al enviar se valida todo el formulario y, si hay errores, el foco salta
 *     al resumen de errores para que un lector de pantalla los anuncie.
 *
 * @param {{availableTimes: string[], dispatchTimes: Function, onSubmit: Function}} props
 */
const BookingForm = ({ availableTimes = [], dispatchTimes, onSubmit }) => {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errorSummaryRef = useRef(null);

  // Validez global recalculada en cada cambio: gobierna el estado del boton.
  const { isValid } = useMemo(() => validateForm(formData), [formData]);

  /** Errores visibles: solo los de campos tocados o tras intentar enviar. */
  const visibleErrors = Object.entries(errors).filter(
    ([field, message]) => message && (submitAttempted || touched[field])
  );

  const showError = (field) => Boolean(errors[field]) && (submitAttempted || touched[field]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const next = { ...formData, [name]: value };

    // Al cambiar la fecha pedimos a la API los horarios de ese dia.
    if (name === 'date') {
      dispatchTimes({ type: 'UPDATE_TIMES', date: value });
      // La hora elegida puede no existir en el nuevo dia: se limpia.
      next.time = '';
    }

    setFormData(next);

    // Revalidacion en vivo solo si el campo ya fue tocado o se intento enviar.
    if (touched[name] || submitAttempted) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setSubmitError('');

    const { errors: allErrors, isValid: formIsValid } = validateForm(formData);
    setErrors(allErrors);

    if (!formIsValid) {
      // Lleva el foco al resumen para que el error se anuncie y sea visible.
      errorSummaryRef.current?.focus();
      return;
    }

    try {
      setIsSubmitting(true);
      const submitted = await onSubmit({ ...formData, guests: Number(formData.guests) });

      // Caso extremo: la API responde pero rechaza la reserva.
      if (!submitted) {
        setSubmitError(
          `No hemos podido confirmar tu reserva. Vuelve a intentarlo o llámanos al ${restaurant.phone}.`
        );
        errorSummaryRef.current?.focus();
      }
    } catch (error) {
      // Caso extremo: fallo de red o excepcion inesperada al enviar.
      setSubmitError(
        `Se ha producido un error inesperado al enviar la reserva. Comprueba tu conexión o llámanos al ${restaurant.phone}.`
      );
      errorSummaryRef.current?.focus();
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasSummary = (submitAttempted && visibleErrors.length > 0) || Boolean(submitError);

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="formulario-titulo"
    >
      <h2 id="formulario-titulo" className="booking-form__title">
        Datos de la reserva
      </h2>
      <p className="booking-form__hint">
        Los campos marcados con <span aria-hidden="true">*</span>
        <span className="visually-hidden">asterisco</span> son obligatorios.
      </p>

      {/*
        Resumen de errores: role="alert" lo anuncia en cuanto aparece y
        tabIndex={-1} permite moverle el foco por codigo tras un envio invalido.
      */}
      <div
        className={`booking-form__summary ${hasSummary ? 'booking-form__summary--visible' : ''}`}
        role="alert"
        tabIndex={-1}
        ref={errorSummaryRef}
      >
        {hasSummary && (
          <>
            <h3 className="booking-form__summary-title">
              {submitError ? 'No se pudo enviar la reserva' : 'Revisa los siguientes campos'}
            </h3>
            {submitError ? (
              <p>{submitError}</p>
            ) : (
              <ul>
                {visibleErrors.map(([field, message]) => (
                  <li key={field}>
                    <a href={`#${field}`}>{message}</a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <fieldset className="booking-form__fieldset">
        <legend>Tus datos de contacto</legend>

        <div className="field">
          <label htmlFor="name">
            Nombre completo <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={showError('name')}
            aria-describedby={showError('name') ? 'name-error' : undefined}
          />
          {showError('name') && (
            <p className="field__error" id="name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="email">
            Correo electrónico <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={showError('email')}
            aria-describedby={showError('email') ? 'email-error email-help' : 'email-help'}
          />
          <p className="field__help" id="email-help">
            Te enviaremos aquí la confirmación de la reserva.
          </p>
          {showError('email') && (
            <p className="field__error" id="email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="phone">Teléfono (opcional)</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('phone')}
            aria-describedby={showError('phone') ? 'phone-error phone-help' : 'phone-help'}
          />
          <p className="field__help" id="phone-help">
            Solo lo usamos si necesitamos avisarte de un cambio.
          </p>
          {showError('phone') && (
            <p className="field__error" id="phone-error">
              {errors.phone}
            </p>
          )}
        </div>
      </fieldset>

      <fieldset className="booking-form__fieldset">
        <legend>Detalles de la mesa</legend>

        <div className="field">
          <label htmlFor="date">
            Fecha de la reserva <span aria-hidden="true">*</span>
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            min={todayISO()}
            max={maxDateISO()}
            value={formData.date}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={showError('date')}
            aria-describedby={showError('date') ? 'date-error' : undefined}
          />
          {showError('date') && (
            <p className="field__error" id="date-error">
              {errors.date}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="time">
            Hora <span aria-hidden="true">*</span>
          </label>
          <select
            id="time"
            name="time"
            required
            value={formData.time}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={showError('time')}
            aria-describedby={showError('time') ? 'time-error time-help' : 'time-help'}
          >
            <option value="">Selecciona una hora</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          <p className="field__help" id="time-help">
            {formData.date
              ? `${availableTimes.length} horarios disponibles para el día seleccionado.`
              : 'Elige primero una fecha para ver los horarios de ese día.'}
          </p>
          {/* Region viva: anuncia el cambio de horarios sin robar el foco. */}
          <p className="visually-hidden" role="status" aria-live="polite">
            {formData.date ? `${availableTimes.length} horarios disponibles` : ''}
          </p>
          {showError('time') && (
            <p className="field__error" id="time-error">
              {errors.time}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="guests">
            Número de comensales <span aria-hidden="true">*</span>
          </label>
          <input
            id="guests"
            name="guests"
            type="number"
            required
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step="1"
            value={formData.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-required="true"
            aria-invalid={showError('guests')}
            aria-describedby={showError('guests') ? 'guests-error guests-help' : 'guests-help'}
          />
          <p className="field__help" id="guests-help">
            {`Entre ${MIN_GUESTS} y ${MAX_GUESTS} personas. Para grupos mayores, llámanos al ${restaurant.phone}.`}
          </p>
          {showError('guests') && (
            <p className="field__error" id="guests-error">
              {errors.guests}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="occasion">Ocasión</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('occasion')}
            aria-describedby={showError('occasion') ? 'occasion-error' : undefined}
          >
            {occasions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {showError('occasion') && (
            <p className="field__error" id="occasion-error">
              {errors.occasion}
            </p>
          )}
        </div>
      </fieldset>

      {/*
        Se usa aria-disabled en lugar de disabled: el boton sigue siendo
        alcanzable con el teclado y, al pulsarlo, el usuario recibe el resumen
        de errores en lugar de encontrarse un control mudo.
      */}
      <button
        type="submit"
        className="btn btn--primary btn--block booking-form__submit"
        aria-disabled={!isValid || isSubmitting}
        aria-label="Confirmar reserva en Little Lemon"
      >
        {isSubmitting ? 'Enviando…' : 'Confirmar reserva'}
      </button>
    </form>
  );
};

export default BookingForm;
