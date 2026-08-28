// Configuracion global para las pruebas unitarias (Vitest + Testing Library).
// Anade los matchers de jest-dom, p. ej. toBeInTheDocument() o toBeInvalid().
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Desmonta el arbol de React despues de cada prueba para evitar fugas de estado.
afterEach(() => {
  cleanup();
});
