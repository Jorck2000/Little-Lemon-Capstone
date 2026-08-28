import { describe, expect, test } from 'vitest';
import { validateField, validateForm, todayISO, MAX_GUESTS } from './validation';

/** Devuelve una fecha futura en formato ISO, util para varias pruebas. */
const futureDate = (days = 7) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
};

const validForm = {
  name: 'Ana García',
  email: 'ana@correo.com',
  phone: '+34 600 123 456',
  date: futureDate(),
  time: '19:00',
  guests: 4,
  occasion: 'Cumpleaños',
};

describe('validateField - nombre', () => {
  test('rechaza un nombre vacío', () => {
    expect(validateField('name', '')).not.toBe('');
  });

  test('rechaza un nombre de un solo carácter', () => {
    expect(validateField('name', 'A')).toMatch(/2 caracteres/);
  });

  test('rechaza un nombre formado solo por espacios', () => {
    expect(validateField('name', '     ')).not.toBe('');
  });

  test('acepta un nombre válido', () => {
    expect(validateField('name', 'Ana García')).toBe('');
  });
});

describe('validateField - correo', () => {
  test.each(['sin-arroba.com', 'falta@dominio', 'espacio @correo.com', ''])(
    'rechaza el correo inválido "%s"',
    (email) => {
      expect(validateField('email', email)).not.toBe('');
    }
  );

  test('acepta un correo válido', () => {
    expect(validateField('email', 'ana@correo.com')).toBe('');
  });
});

describe('validateField - teléfono', () => {
  test('es opcional: acepta el campo vacío', () => {
    expect(validateField('phone', '')).toBe('');
  });

  test('rechaza letras', () => {
    expect(validateField('phone', '600 ABC 123')).not.toBe('');
  });

  test('acepta formatos internacionales', () => {
    expect(validateField('phone', '+34 600 123 456')).toBe('');
    expect(validateField('phone', '(312) 555-0100')).toBe('');
  });
});

describe('validateField - fecha', () => {
  test('rechaza una fecha vacía', () => {
    expect(validateField('date', '')).not.toBe('');
  });

  test('rechaza una fecha pasada', () => {
    expect(validateField('date', '2020-01-01')).toMatch(/pasada/);
  });

  test('acepta la fecha de hoy', () => {
    expect(validateField('date', todayISO())).toBe('');
  });

  test('rechaza una fecha con más de un año de antelación', () => {
    expect(validateField('date', futureDate(400))).not.toBe('');
  });
});

describe('validateField - comensales', () => {
  test('rechaza el campo vacío', () => {
    expect(validateField('guests', '')).not.toBe('');
  });

  test('rechaza cero o números negativos', () => {
    expect(validateField('guests', 0)).not.toBe('');
    expect(validateField('guests', -3)).not.toBe('');
  });

  test('rechaza más comensales de los permitidos', () => {
    expect(validateField('guests', MAX_GUESTS + 1)).toMatch(/555-0199/);
  });

  test('rechaza decimales', () => {
    expect(validateField('guests', 2.5)).toMatch(/entero/);
  });

  test('acepta los extremos del rango permitido', () => {
    expect(validateField('guests', 1)).toBe('');
    expect(validateField('guests', MAX_GUESTS)).toBe('');
  });
});

describe('validateField - hora y ocasión', () => {
  test('la hora es obligatoria', () => {
    expect(validateField('time', '')).not.toBe('');
    expect(validateField('time', '19:00')).toBe('');
  });

  test('la ocasión es obligatoria', () => {
    expect(validateField('occasion', '')).not.toBe('');
    expect(validateField('occasion', 'Aniversario')).toBe('');
  });
});

describe('validateForm', () => {
  test('marca como válido un formulario completo y correcto', () => {
    const { errors, isValid } = validateForm(validForm);

    expect(isValid).toBe(true);
    expect(errors).toEqual({});
  });

  test('reúne todos los errores de un formulario vacío', () => {
    const { errors, isValid } = validateForm({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '',
      occasion: '',
    });

    expect(isValid).toBe(false);
    // El teléfono es opcional, por eso no aparece entre los errores.
    expect(Object.keys(errors).sort()).toEqual(['date', 'email', 'guests', 'name', 'occasion', 'time']);
  });

  test('detecta un único campo incorrecto', () => {
    const { errors, isValid } = validateForm({ ...validForm, email: 'roto' });

    expect(isValid).toBe(false);
    expect(Object.keys(errors)).toEqual(['email']);
  });
});
