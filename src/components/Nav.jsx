import { NavLink } from 'react-router-dom';

/** Enlaces principales del sitio. Los anclas (#) apuntan a secciones del inicio. */
const links = [
  { to: '/', label: 'Inicio', end: true },
  { to: '/#sobre-nosotros', label: 'Sobre nosotros' },
  { to: '/#menu', label: 'Menú' },
  { to: '/reservas', label: 'Reservas' },
  { to: '/#testimonios', label: 'Opiniones' },
];

/**
 * Lista de navegacion principal.
 *
 * @param {{id: string, isOpen: boolean, onNavigate: () => void}} props
 */
const Nav = ({ id, isOpen, onNavigate }) => (
  <nav id={id} className={`nav ${isOpen ? 'nav--open' : ''}`} aria-label="Navegación principal">
    <ul className="nav__list">
      {links.map(({ to, label, end }) => (
        <li key={label} className="nav__item">
          {/* NavLink marca el enlace activo con aria-current para lectores de pantalla. */}
          <NavLink
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
          >
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default Nav;
