import { Link } from 'react-router-dom';
import { restaurant } from '../data/content';
import logo from '../assets/brand/logo-little-lemon-stacked.png';
import './Footer.css';

/**
 * Pie de pagina con navegacion secundaria, datos de contacto y horarios.
 * Cada bloque de enlaces es un <nav> con su propia etiqueta accesible.
 */
const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__brand">
        <img src={logo} alt="Little Lemon" width="150" height="264" />
      </div>

      <nav className="footer__column" aria-label="Enlaces del sitio">
        <h2 className="footer__title">Navegación</h2>
        <ul className="footer__list">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/#sobre-nosotros">Sobre nosotros</Link></li>
          <li><Link to="/#menu">Menú</Link></li>
          <li><Link to="/reservas">Reservas</Link></li>
          <li><Link to="/#testimonios">Opiniones</Link></li>
        </ul>
      </nav>

      <section className="footer__column" aria-labelledby="footer-contacto">
        <h2 className="footer__title" id="footer-contacto">Contacto</h2>
        <address className="footer__address">
          <p>{restaurant.address}</p>
          <p>
            <a href={`tel:${restaurant.phoneHref}`}>{restaurant.phone}</a>
          </p>
          <p>
            <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
          </p>
        </address>
      </section>

      <section className="footer__column" aria-labelledby="footer-horario">
        <h2 className="footer__title" id="footer-horario">Horario</h2>
        <ul className="footer__list">
          {restaurant.hours.map((slot) => (
            <li key={slot.days}>
              {slot.days}: <span className="footer__hours">{slot.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <p className="footer__legal">
      © {new Date().getFullYear()} {restaurant.name}. Proyecto académico del Meta Front-End
      Developer Certificate.
    </p>
  </footer>
);

export default Footer;
