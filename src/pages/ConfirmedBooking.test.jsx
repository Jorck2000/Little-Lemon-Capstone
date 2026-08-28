import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ConfirmedBooking from './ConfirmedBooking';

const booking = {
  name: 'Ana García',
  email: 'ana@correo.com',
  phone: '+34 600 123 456',
  date: '2026-09-15',
  time: '19:00',
  guests: 4,
  occasion: 'Cumpleaños',
};

/** Monta la pagina simulando la navegacion desde el formulario. */
const renderWithState = (state) =>
  render(
    <MemoryRouter initialEntries={[{ pathname: '/reservas/confirmada', state }]}>
      <Routes>
        <Route path="/reservas/confirmada" element={<ConfirmedBooking />} />
      </Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  window.localStorage.clear();
});

describe('ConfirmedBooking', () => {
  test('confirma la reserva y muestra sus datos', () => {
    renderWithState({ booking });

    expect(screen.getByRole('heading', { name: /reserva confirmada/i })).toBeInTheDocument();
    expect(screen.getByText(/ana@correo\.com/)).toBeInTheDocument();
    expect(screen.getByText('19:00')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('Cumpleaños')).toBeInTheDocument();
  });

  test('da formato legible a la fecha', () => {
    renderWithState({ booking });

    expect(screen.getByText(/15 de septiembre de 2026/i)).toBeInTheDocument();
  });

  test('omite el teléfono cuando el usuario no lo indicó', () => {
    renderWithState({ booking: { ...booking, phone: '' } });

    expect(screen.queryByText(/^teléfono$/i)).not.toBeInTheDocument();
  });

  test('lleva el foco al encabezado al abrir la página', () => {
    renderWithState({ booking });

    expect(screen.getByRole('heading', { name: /reserva confirmada/i })).toHaveFocus();
  });

  test('recupera la reserva del almacenamiento local si se recarga la página', () => {
    window.localStorage.setItem('littleLemonBooking', JSON.stringify(booking));

    renderWithState(undefined);

    expect(screen.getByRole('heading', { name: /reserva confirmada/i })).toBeInTheDocument();
  });

  test('muestra un mensaje útil si no hay ninguna reserva', () => {
    renderWithState(undefined);

    expect(screen.getByRole('heading', { name: /no encontramos ninguna reserva/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /reservar mesa/i })).toBeInTheDocument();
  });

  test('no falla si el dato guardado está corrupto', () => {
    window.localStorage.setItem('littleLemonBooking', '{json roto');

    renderWithState(undefined);

    expect(screen.getByRole('heading', { name: /no encontramos ninguna reserva/i })).toBeInTheDocument();
  });
});
