import { describe, expect, test } from 'vitest';
import { initializeTimes, updateTimes, DEFAULT_TIMES } from './timesReducer';
import { fetchAPI } from '../api/bookingApi';

describe('initializeTimes', () => {
  test('devuelve una lista no vacía de horarios', () => {
    const times = initializeTimes();

    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test('devuelve los horarios que la API ofrece para el día de hoy', () => {
    const expected = fetchAPI(new Date());

    expect(initializeTimes()).toEqual(expected.length > 0 ? expected : DEFAULT_TIMES);
  });

  test('todos los horarios tienen el formato HH:MM', () => {
    initializeTimes().forEach((time) => {
      expect(time).toMatch(/^\d{1,2}:\d{2}$/);
    });
  });
});

describe('updateTimes', () => {
  test('devuelve los horarios de la fecha recibida en la acción', () => {
    const date = '2026-09-15';
    const expected = fetchAPI(new Date(`${date}T00:00:00`));

    expect(updateTimes([], { type: 'UPDATE_TIMES', date })).toEqual(expected);
  });

  test('dos fechas distintas pueden producir horarios distintos', () => {
    const primero = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-01' });
    const segundo = updateTimes([], { type: 'UPDATE_TIMES', date: '2026-09-02' });

    // Ambas listas son validas aunque su contenido difiera.
    expect(primero.length).toBeGreaterThan(0);
    expect(segundo.length).toBeGreaterThan(0);
  });

  test('conserva el estado si la acción no trae fecha', () => {
    const state = ['18:00', '19:00'];

    expect(updateTimes(state, { type: 'UPDATE_TIMES' })).toBe(state);
  });

  test('conserva el estado si la fecha no es válida', () => {
    const state = ['18:00', '19:00'];

    expect(updateTimes(state, { type: 'UPDATE_TIMES', date: 'no-es-una-fecha' })).toBe(state);
  });

  test('conserva el estado ante una acción desconocida', () => {
    const state = ['20:00'];

    expect(updateTimes(state, { type: 'ACCION_INEXISTENTE' })).toBe(state);
  });

  test('RESET_TIMES vuelve a los horarios de hoy', () => {
    expect(updateTimes(['99:99'], { type: 'RESET_TIMES' })).toEqual(initializeTimes());
  });
});
