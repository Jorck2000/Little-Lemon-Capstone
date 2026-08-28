import { describe, expect, test, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm';

const availableTimes = ['17:00', '18:00', '19:00', '20:00'];

/** Fecha futura en formato ISO, valida para el campo de tipo date. */
const futureDate = (days = 5) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

/** Monta el formulario con espias en sus dos props de comportamiento. */
const setup = (props = {}) => {
  const onSubmit = vi.fn(() => true);
  const dispatchTimes = vi.fn();

  render(
    <BookingForm
      availableTimes={availableTimes}
      dispatchTimes={dispatchTimes}
      onSubmit={onSubmit}
      {...props}
    />
  );

  return { onSubmit, dispatchTimes, user: userEvent.setup() };
};

/** Rellena el formulario con datos validos. */
const fillValidForm = async (user) => {
  await user.type(screen.getByLabelText(/nombre completo/i), 'Ana García');
  await user.type(screen.getByLabelText(/correo electrónico/i), 'ana@correo.com');
  await user.type(screen.getByLabelText(/fecha de la reserva/i), futureDate());
  await user.selectOptions(screen.getByLabelText(/^hora/i), '19:00');
  await user.clear(screen.getByLabelText(/número de comensales/i));
  await user.type(screen.getByLabelText(/número de comensales/i), '4');
  await user.selectOptions(screen.getByLabelText(/ocasión/i), 'Cumpleaños');
};

describe('BookingForm - estructura y accesibilidad', () => {
  test('muestra el encabezado del formulario', () => {
    setup();

    expect(screen.getByRole('heading', { name: /datos de la reserva/i })).toBeInTheDocument();
  });

  test('todos los campos tienen una etiqueta asociada', () => {
    setup();

    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/teléfono/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha de la reserva/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^hora/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/número de comensales/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/ocasión/i)).toBeInTheDocument();
  });

  test('los campos obligatorios se anuncian con aria-required', () => {
    setup();

    ['nombre completo', 'correo electrónico', 'fecha de la reserva', 'número de comensales'].forEach(
      (label) => {
        expect(screen.getByLabelText(new RegExp(label, 'i'))).toHaveAttribute(
          'aria-required',
          'true'
        );
      }
    );
  });

  test('los campos agrupados usan fieldset con su leyenda', () => {
    setup();

    expect(screen.getByRole('group', { name: /tus datos de contacto/i })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /detalles de la mesa/i })).toBeInTheDocument();
  });

  test('el botón de envío tiene una etiqueta accesible descriptiva', () => {
    setup();

    expect(
      screen.getByRole('button', { name: /confirmar reserva en little lemon/i })
    ).toBeInTheDocument();
  });

  test('muestra las horas disponibles que recibe por props', async () => {
    setup();

    availableTimes.forEach((time) => {
      expect(screen.getByRole('option', { name: time })).toBeInTheDocument();
    });
  });
});

describe('BookingForm - validación', () => {
  test('el botón está deshabilitado mientras el formulario es inválido', () => {
    setup();

    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toHaveAttribute(
      'aria-disabled',
      'true'
    );
  });

  test('se habilita cuando todos los campos son válidos', async () => {
    const { user } = setup();
    await fillValidForm(user);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: /confirmar reserva/i })).toHaveAttribute(
        'aria-disabled',
        'false'
      );
    });
  });

  test('muestra un error al salir del campo nombre vacío', async () => {
    const { user } = setup();
    const nombre = screen.getByLabelText(/nombre completo/i);

    await user.click(nombre);
    await user.tab();

    expect(await screen.findByText(/introduce tu nombre completo/i)).toBeInTheDocument();
    expect(nombre).toHaveAttribute('aria-invalid', 'true');
  });

  test('muestra un error con un correo mal formado', async () => {
    const { user } = setup();
    const email = screen.getByLabelText(/correo electrónico/i);

    await user.type(email, 'correo-invalido');
    await user.tab();

    expect(await screen.findByText(/el correo no es válido/i)).toBeInTheDocument();
  });

  test('el error desaparece en cuanto el usuario corrige el valor', async () => {
    const { user } = setup();
    const email = screen.getByLabelText(/correo electrónico/i);

    await user.type(email, 'roto');
    await user.tab();
    expect(await screen.findByText(/el correo no es válido/i)).toBeInTheDocument();

    await user.clear(email);
    await user.type(email, 'ana@correo.com');

    await waitFor(() => {
      expect(screen.queryByText(/el correo no es válido/i)).not.toBeInTheDocument();
    });
  });

  test('rechaza un grupo mayor al máximo permitido y sugiere llamar por teléfono', async () => {
    const { user } = setup();
    const comensales = screen.getByLabelText(/número de comensales/i);

    await user.clear(comensales);
    await user.type(comensales, '25');
    await user.tab();

    expect(await screen.findByText(/grupos de más de 10 personas/i)).toBeInTheDocument();
  });

  test('rechaza cero comensales', async () => {
    const { user } = setup();
    const comensales = screen.getByLabelText(/número de comensales/i);

    await user.clear(comensales);
    await user.type(comensales, '0');
    await user.tab();

    expect(await screen.findByText(/1 persona como mínimo/i)).toBeInTheDocument();
  });

  test('no envía el formulario si hay campos inválidos y muestra el resumen de errores', async () => {
    const { user, onSubmit } = setup();

    await user.click(screen.getByRole('button', { name: /confirmar reserva/i }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(await screen.findByRole('alert')).toHaveTextContent(/revisa los siguientes campos/i);
  });
});

describe('BookingForm - comportamiento', () => {
  test('al elegir una fecha se piden los horarios de ese día', async () => {
    const { user, dispatchTimes } = setup();
    const fecha = futureDate();

    await user.type(screen.getByLabelText(/fecha de la reserva/i), fecha);

    expect(dispatchTimes).toHaveBeenCalledWith({ type: 'UPDATE_TIMES', date: fecha });
  });

  test('envía los datos completos cuando el formulario es válido', async () => {
    const { user, onSubmit } = setup();
    const fecha = futureDate();

    await user.type(screen.getByLabelText(/nombre completo/i), 'Ana García');
    await user.type(screen.getByLabelText(/correo electrónico/i), 'ana@correo.com');
    await user.type(screen.getByLabelText(/fecha de la reserva/i), fecha);
    await user.selectOptions(screen.getByLabelText(/^hora/i), '19:00');
    await user.clear(screen.getByLabelText(/número de comensales/i));
    await user.type(screen.getByLabelText(/número de comensales/i), '4');
    await user.selectOptions(screen.getByLabelText(/ocasión/i), 'Cumpleaños');

    await user.click(screen.getByRole('button', { name: /confirmar reserva/i }));

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Ana García',
        email: 'ana@correo.com',
        date: fecha,
        time: '19:00',
        guests: 4,
        occasion: 'Cumpleaños',
      })
    );
  });

  test('avisa al usuario si la API rechaza la reserva', async () => {
    const { user } = setup({ onSubmit: vi.fn(() => false) });
    await fillValidForm(user);

    await user.click(screen.getByRole('button', { name: /confirmar reserva/i }));

    expect(await screen.findByText(/no hemos podido confirmar tu reserva/i)).toBeInTheDocument();
  });

  test('avisa al usuario si el envío lanza un error inesperado', async () => {
    const onSubmit = vi.fn(() => {
      throw new Error('fallo de red');
    });
    const { user } = setup({ onSubmit });
    await fillValidForm(user);

    await user.click(screen.getByRole('button', { name: /confirmar reserva/i }));

    expect(await screen.findByText(/error inesperado/i)).toBeInTheDocument();
  });
});
