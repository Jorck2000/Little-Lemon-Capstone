import { Link } from 'react-router-dom';
import { specials } from '../data/content';
import './Specials.css';

/**
 * Carta destacada de la semana. Cada plato se renderiza como un <article>
 * independiente para que los lectores de pantalla puedan recorrerlos uno a uno.
 */
const Specials = () => (
  <section className="section specials" id="menu" aria-labelledby="especiales-titulo">
    <div className="container">
      <div className="specials__header">
        <h2 id="especiales-titulo">Especialidades de la semana</h2>
        <Link to="/reservas" className="btn btn--secondary">
          Reservar mesa
        </Link>
      </div>

      <ul className="specials__grid">
        {specials.map((dish) => (
          <li key={dish.id}>
            <article className="card" aria-labelledby={`plato-${dish.id}`}>
              <img className="card__image" src={dish.image} alt={dish.alt} width="400" height="300" />
              <div className="card__body">
                <div className="card__heading">
                  <h3 id={`plato-${dish.id}`}>{dish.name}</h3>
                  {/* El precio se anuncia con contexto en lugar de leerse suelto. */}
                  <p className="card__price">
                    <span className="visually-hidden">Precio: </span>
                    {dish.price}
                  </p>
                </div>
                <p className="card__text">{dish.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Specials;
