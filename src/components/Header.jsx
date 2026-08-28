import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from './Nav';
import logo from '../assets/brand/logo-little-lemon.png';
import './Header.css';

/**
 * Cabecera del sitio: logotipo, navegacion principal y acceso directo
 * a la reserva. En movil la navegacion se despliega con un boton accesible.
 */
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="header__logo" aria-label="Little Lemon, ir a la página de inicio">
          <img src={logo} alt="Little Lemon" width="220" height="60" />
        </Link>

        {/* aria-expanded y aria-controls comunican el estado del menu desplegable. */}
        <button
          type="button"
          className="header__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="navegacion-principal"
          aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="header__toggle-bar" aria-hidden="true" />
          <span className="header__toggle-bar" aria-hidden="true" />
          <span className="header__toggle-bar" aria-hidden="true" />
        </button>

        <div className={`header__collapse ${isMenuOpen ? 'header__collapse--open' : ''}`}>
          <Nav id="navegacion-principal" isOpen={isMenuOpen} onNavigate={closeMenu} />
          <Link to="/reservas" className="btn btn--primary header__cta" onClick={closeMenu}>
            Reservar mesa
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
