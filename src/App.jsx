import { useReducer } from 'react';
import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BookingPage from './pages/BookingPage';
import ConfirmedBooking from './pages/ConfirmedBooking';
import NotFound from './pages/NotFound';
import { initializeTimes, updateTimes } from './reducers/timesReducer';

/**
 * Componente raiz.
 *
 * Mantiene el estado de horarios disponibles con useReducer y lo comparte con
 * la pagina de reservas. Se eleva hasta aqui para que el estado sobreviva a la
 * navegacion entre paginas.
 */
const App = () => {
  const [availableTimes, dispatchTimes] = useReducer(updateTimes, [], initializeTimes);

  return (
    <div className="app-shell">
      {/* Primer elemento enfocable: permite saltar la cabecera con el teclado. */}
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <Header />

      <main id="contenido-principal" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/reservas"
            element={<BookingPage availableTimes={availableTimes} dispatchTimes={dispatchTimes} />}
          />
          <Route path="/reservas/confirmada" element={<ConfirmedBooking />} />
          {/* Ruta comodin: evita pantallas en blanco ante una URL erronea. */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
