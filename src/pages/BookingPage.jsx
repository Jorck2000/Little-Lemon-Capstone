import { useNavigate } from 'react-router-dom';
import BookingForm from '../components/BookingForm';
import { submitAPI } from '../api/bookingApi';
import { restaurant } from '../data/content';
import lemon from '../assets/brand/lemon-icon.png';
import './BookingPage.css';

/**
 * Pagina de reservas.
 *
 * Recibe del componente App el estado de horarios y su despachador, envia la
 * reserva a la API simulada y, si se confirma, navega a la pagina de
 * confirmacion pasando los datos por el estado de la ruta.
 *
 * @param {{availableTimes: string[], dispatchTimes: Function}} props
 */
const BookingPage = ({ availableTimes, dispatchTimes }) => {
  const navigate = useNavigate();

  /**
   * Envia la reserva. Devuelve false si la API la rechaza, para que el
   * formulario muestre un mensaje de error en lugar de navegar.
   *
   * @param {object} formData datos ya validados del formulario
   * @returns {boolean} true si la reserva se confirmo
   */
  const handleSubmit = (formData) => {
    const isConfirmed = submitAPI(formData);

    if (isConfirmed) {
      // Persistimos la reserva para poder recuperarla si se recarga la pagina.
      try {
        window.localStorage.setItem('littleLemonBooking', JSON.stringify(formData));
      } catch (error) {
        // Si el navegador bloquea el almacenamiento seguimos adelante:
        // la reserva viaja igualmente en el estado de la ruta.
      }

      navigate('/reservas/confirmada', { state: { booking: formData } });
    }

    return isConfirmed;
  };

  return (
    <section className="section booking-page" aria-labelledby="reservas-titulo">
      <div className="container booking-page__inner">
        <header className="booking-page__intro">
          <img src={lemon} alt="" className="booking-page__lemon" width="80" height="130" />
          <h1 id="reservas-titulo">Reserva tu mesa</h1>
          <p>
            Rellena el formulario y te confirmaremos la mesa al instante. Si prefieres hablar con
            nosotros, llámanos al <a href={`tel:${restaurant.phoneHref}`}>{restaurant.phone}</a>.
          </p>

          <div className="booking-page__info">
            <h2 className="booking-page__info-title">Antes de reservar</h2>
            <ul>
              <li>Guardamos la mesa durante 15 minutos desde la hora reservada.</li>
              <li>Para grupos de más de 10 personas, contáctanos por teléfono.</li>
              <li>Puedes cancelar sin coste respondiendo al correo de confirmación.</li>
            </ul>
          </div>
        </header>

        <div className="booking-page__form">
          <BookingForm
            availableTimes={availableTimes}
            dispatchTimes={dispatchTimes}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </section>
  );
};

export default BookingPage;
