import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { restaurant } from '../data/content';
import logo from '../assets/brand/logo-little-lemon-stacked.png';
import './ConfirmedBooking.css';

/** Recupera la ultima reserva guardada si el usuario recarga la pagina. */
const readStoredBooking = () => {
  try {
    const stored = window.localStorage.getItem('littleLemonBooking');
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    // JSON corrupto o almacenamiento no disponible: se trata como "sin reserva".
    return null;
  }
};

/** Da formato legible a una fecha ISO (YYYY-MM-DD). */
const formatDate = (isoDate) => {
  if (!isoDate) return '';
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;

  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

/**
 * Pagina de confirmacion de la reserva.
 *
 * Los datos llegan por el estado de la ruta; si el usuario entra directamente
 * por URL se intenta recuperar la ultima reserva del almacenamiento local y,
 * si tampoco existe, se muestra un mensaje util en lugar de una pagina vacia.
 */
const ConfirmedBooking = () => {
  const location = useLocation();
  const headingRef = useRef(null);
  const booking = location.state?.booking ?? readStoredBooking();

  // Al llegar a la pagina movemos el foco al titulo: asi los lectores de
  // pantalla anuncian la confirmacion en lugar de quedarse en el enlace previo.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  if (!booking) {
    return (
      <section className="section confirmed" aria-labelledby="sin-reserva-titulo">
        <div className="container confirmed__card">
          <h1 id="sin-reserva-titulo" ref={headingRef} tabIndex={-1}>
            No encontramos ninguna reserva
          </h1>
          <p>
            Es posible que hayas abierto esta página directamente o que se haya borrado el
            historial del navegador. Puedes crear una reserva nueva en un minuto.
          </p>
          <Link to="/reservas" className="btn btn--primary">
            Reservar mesa
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section confirmed" aria-labelledby="confirmada-titulo">
      <div className="container confirmed__card">
        <img src={logo} alt="Little Lemon" className="confirmed__logo" width="110" height="194" />

        <p className="confirmed__badge" aria-hidden="true">
          ✓
        </p>
        <h1 id="confirmada-titulo" ref={headingRef} tabIndex={-1}>
          ¡Reserva confirmada!
        </h1>
        <p className="confirmed__lead">
          Gracias, {booking.name}. Hemos enviado los detalles a <strong>{booking.email}</strong>.
        </p>

        {/* Los datos se presentan como lista de definiciones: cada valor queda
            asociado semanticamente a su etiqueta. */}
        <dl className="confirmed__details">
          <div>
            <dt>Fecha</dt>
            <dd>{formatDate(booking.date)}</dd>
          </div>
          <div>
            <dt>Hora</dt>
            <dd>{booking.time}</dd>
          </div>
          <div>
            <dt>Comensales</dt>
            <dd>{booking.guests}</dd>
          </div>
          <div>
            <dt>Ocasión</dt>
            <dd>{booking.occasion}</dd>
          </div>
          {booking.phone && (
            <div>
              <dt>Teléfono</dt>
              <dd>{booking.phone}</dd>
            </div>
          )}
        </dl>

        <p className="confirmed__note">
          Te esperamos en {restaurant.address}. Si necesitas cambiar algo, llámanos al{' '}
          <a href={`tel:${restaurant.phoneHref}`}>{restaurant.phone}</a>.
        </p>

        <div className="confirmed__actions">
          <Link to="/" className="btn btn--secondary">
            Volver al inicio
          </Link>
          <Link to="/reservas" className="btn btn--primary">
            Hacer otra reserva
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ConfirmedBooking;
