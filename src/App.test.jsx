import { describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

/** Monta la aplicacion completa en la ruta indicada. */
const renderApp = (route = '/') =>
  render(
    <MemoryRouter initialEntries={[route]}>
      <App />
    </MemoryRouter>
  );

describe('App - estructura semántica', () => {
  test('usa las regiones principales de la página', () => {
    renderApp();

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /navegación principal/i })).toBeInTheDocument();
  });

  test('ofrece un enlace para saltar al contenido principal', () => {
    renderApp();

    expect(screen.getByRole('link', { name: /saltar al contenido principal/i })).toHaveAttribute(
      'href',
      '#contenido-principal'
    );
  });

  test('la página de inicio muestra un único encabezado de nivel 1', () => {
    renderApp();

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});

describe('App - página de inicio', () => {
  test('muestra el bloque principal con la llamada a la acción', () => {
    renderApp();

    expect(screen.getByRole('heading', { level: 1, name: /little lemon/i })).toBeInTheDocument();
  });

  test('muestra las tres especialidades de la semana', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: /ensalada griega/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /bruschetta/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /tarta de limón/i })).toBeInTheDocument();
  });

  test('muestra los testimonios de clientes', () => {
    renderApp();

    expect(screen.getByRole('heading', { name: /lo que dicen nuestros clientes/i })).toBeInTheDocument();
    expect(screen.getByText(/sofía r\./i)).toBeInTheDocument();
  });

  test('cada imagen tiene atributo alt', () => {
    renderApp();

    document.querySelectorAll('img').forEach((image) => {
      expect(image).toHaveAttribute('alt');
    });
  });
});

describe('App - navegación', () => {
  test('el enlace de reservas lleva al formulario', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(screen.getAllByRole('link', { name: /reservar mesa/i })[0]);

    expect(await screen.findByRole('heading', { name: /reserva tu mesa/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
  });

  test('la página de reservas ofrece horarios disponibles', () => {
    renderApp('/reservas');

    const selectHora = screen.getByRole('combobox', { name: /^hora/i });
    // Una opcion de marcador de posicion mas, al menos, un horario real.
    expect(selectHora.options.length).toBeGreaterThan(1);
  });

  test('una ruta desconocida muestra la página 404', () => {
    renderApp('/ruta-que-no-existe');

    expect(screen.getByRole('heading', { name: /esta página no existe/i })).toBeInTheDocument();
  });
});
