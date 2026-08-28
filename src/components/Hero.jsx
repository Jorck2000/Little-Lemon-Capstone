import { Link } from 'react-router-dom';
import heroImage from '../assets/illustrations/hero-food.svg';
import './Hero.css';

/**
 * Bloque principal de la pagina de inicio: propuesta de valor
 * y llamada a la accion hacia el formulario de reserva.
 */
const Hero = () => (
  <section className="hero" aria-labelledby="hero-titulo">
    <div className="container hero__inner">
      <div className="hero__content">
        <h1 id="hero-titulo" className="hero__title">
          Little Lemon
        </h1>
        <p className="hero__subtitle">Chicago</p>
        <p className="hero__text">
          Somos un restaurante familiar mediterráneo centrado en recetas tradicionales servidas con
          un toque moderno. Reserva tu mesa en menos de un minuto.
        </p>
        <Link to="/reservas" className="btn btn--primary hero__cta">
          Reservar mesa
        </Link>
      </div>

      <div className="hero__media">
        {/* Imagen decorativa: el texto adyacente ya describe la propuesta. */}
        <img src={heroImage} alt="" className="hero__image" width="480" height="460" />
      </div>
    </div>
  </section>
);

export default Hero;
