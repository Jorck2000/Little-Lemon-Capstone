import { testimonials } from '../data/content';
import './Testimonials.css';

/**
 * Opiniones de clientes.
 *
 * La puntuacion se dibuja con estrellas decorativas (aria-hidden) acompanadas
 * de un texto equivalente para lectores de pantalla.
 */
const Testimonials = () => (
  <section className="section testimonials" id="testimonios" aria-labelledby="testimonios-titulo">
    <div className="container">
      <h2 id="testimonios-titulo" className="testimonials__title">
        Lo que dicen nuestros clientes
      </h2>

      <ul className="testimonials__grid">
        {testimonials.map((review) => (
          <li key={review.id}>
            <figure className="testimonial">
              <p className="testimonial__rating">
                <span aria-hidden="true">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                <span className="visually-hidden">{`Valoración: ${review.rating} de 5 estrellas`}</span>
              </p>
              <blockquote className="testimonial__quote">
                <p>{review.quote}</p>
              </blockquote>
              <figcaption className="testimonial__author">
                <img src={review.avatar} alt="" width="56" height="56" className="testimonial__avatar" />
                <span>
                  <strong>{review.name}</strong>
                  <span className="testimonial__role">{review.role}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Testimonials;
