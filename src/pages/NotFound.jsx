import { Link } from 'react-router-dom';
import lemon from '../assets/brand/lemon-icon.png';

/**
 * Pagina 404: cualquier ruta desconocida aterriza aqui con una salida clara
 * en lugar de una pantalla en blanco.
 */
const NotFound = () => (
  <section className="section" aria-labelledby="404-titulo">
    <div className="container" style={{ textAlign: 'center', maxWidth: '640px' }}>
      <img src={lemon} alt="" width="90" height="146" style={{ margin: '0 auto' }} />
      <h1 id="404-titulo">Esta página no existe</h1>
      <p>
        El enlace que has seguido no lleva a ninguna parte de nuestra carta. Vuelve al inicio o
        reserva tu mesa directamente.
      </p>
      <p>
        <Link to="/" className="btn btn--secondary">
          Ir al inicio
        </Link>{' '}
        <Link to="/reservas" className="btn btn--primary">
          Reservar mesa
        </Link>
      </p>
    </div>
  </section>
);

export default NotFound;
