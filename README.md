# Little Lemon — Reserva de mesa

Proyecto final (*capstone*) del **Meta Front-End Developer Professional Certificate** (Coursera).

Sitio web del restaurante mediterráneo **Little Lemon** (Chicago) con un flujo completo de
**reserva de mesa** construido en React: página de inicio, formulario validado y página de
confirmación.

---

## Índice

- [Demo local en 3 pasos](#demo-local-en-3-pasos)
- [Scripts disponibles](#scripts-disponibles)
- [Stack técnico](#stack-técnico)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Diseño de UX/UI](#diseño-de-uxui)
- [Accesibilidad](#accesibilidad)
- [Formulario de reserva y validación](#formulario-de-reserva-y-validación)
- [Casos extremos y mensajes de error](#casos-extremos-y-mensajes-de-error)
- [Pruebas unitarias](#pruebas-unitarias)
- [Diseño responsivo](#diseño-responsivo)
- [Cómo se evalúa este proyecto](#cómo-se-evalúa-este-proyecto)

---

## Demo local en 3 pasos

Requisitos: **Node.js 18 o superior** y npm (incluido con Node).

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd "proyecto capstone"

# 2. Instalar las dependencias
npm install

# 3. Arrancar el servidor de desarrollo
npm start
```

La aplicación se abre en **http://localhost:3000**.

Para ejecutar las pruebas:

```bash
npm test
```

## Scripts disponibles

| Comando            | Qué hace                                                        |
| ------------------ | --------------------------------------------------------------- |
| `npm start`        | Servidor de desarrollo con recarga en caliente (puerto 3000).    |
| `npm run dev`      | Alias de `npm start`.                                            |
| `npm run build`    | Genera la versión de producción optimizada en `dist/`.           |
| `npm run preview`  | Sirve localmente la carpeta `dist/` ya compilada.                |
| `npm test`         | Ejecuta la batería de pruebas unitarias una vez.                 |
| `npm run test:watch` | Ejecuta las pruebas en modo vigilancia.                        |
| `npm run test:coverage` | Ejecuta las pruebas y genera el informe de cobertura.       |

## Stack técnico

| Herramienta                | Uso                                                       |
| -------------------------- | --------------------------------------------------------- |
| **React 18**               | Interfaz por componentes, `useState` y `useReducer`.       |
| **React Router 6**         | Navegación entre inicio, reservas y confirmación.          |
| **Vite 5**                 | Servidor de desarrollo y empaquetado de producción.        |
| **Vitest**                 | Ejecutor de pruebas unitarias.                             |
| **React Testing Library**  | Pruebas centradas en lo que percibe la persona usuaria.    |
| **CSS puro con variables** | Sistema de diseño propio, sin dependencias de UI externas. |

> El proyecto usa Vite en lugar de Create React App (obsoleto), pero conserva el script
> `npm start` para que la experiencia sea idéntica a la del curso.

## Estructura del proyecto

```
src/
├── api/
│   └── bookingApi.js          # API simulada: fetchAPI() y submitAPI()
├── assets/
│   ├── brand/                 # Logotipos oficiales de Little Lemon (PNG)
│   └── illustrations/         # Ilustraciones SVG propias (platos, local, avatares)
├── components/
│   ├── About.jsx / .css       # Sección "Sobre nosotros"
│   ├── BookingForm.jsx / .css # Formulario de reserva con validación
│   ├── Footer.jsx / .css      # Pie de página
│   ├── Header.jsx / .css      # Cabecera con navegación responsiva
│   ├── Hero.jsx / .css        # Bloque principal con la llamada a la acción
│   ├── Nav.jsx                # Lista de navegación
│   ├── Specials.jsx / .css    # Especialidades de la semana
│   └── Testimonials.jsx / .css# Opiniones de clientes
├── data/
│   └── content.js             # Contenido estático (carta, opiniones, contacto)
├── pages/
│   ├── BookingPage.jsx        # Página /reservas
│   ├── ConfirmedBooking.jsx   # Página /reservas/confirmada
│   ├── HomePage.jsx           # Página /
│   └── NotFound.jsx           # Página 404
├── reducers/
│   └── timesReducer.js        # initializeTimes() y updateTimes()
├── styles/
│   └── index.css              # Variables de diseño, reset y utilidades
├── utils/
│   └── validation.js          # Reglas de validación puras y reutilizables
├── App.jsx                    # Layout, rutas y estado de horarios
└── main.jsx                   # Punto de entrada
```

**Criterio de organización:** cada componente vive junto a su hoja de estilos y junto a su
archivo de pruebas (`*.test.jsx`). La lógica que no depende de React (validación, reductor,
API) está aislada en módulos propios, lo que la hace fácil de probar y de reutilizar.

## Diseño de UX/UI

La implementación sigue el prototipo del curso y su guía de estilo:

- **Paleta de marca** definida como variables CSS en `src/styles/index.css`:
  verde `#495E57`, amarillo `#F4CE14`, salmón `#EE9972`, durazno `#FBDABB` y gris `#EDEFEE`.
- **Tipografías oficiales**: *Markazi Text* para los titulares y *Karla* para el texto e interfaz.
- **Estructura de la página de inicio**: cabecera → bloque principal → especialidades →
  testimonios → sobre nosotros → pie de página.
- **Escala de espaciado de 8 px** y radios de esquina consistentes en tarjetas y botones.
- **Recorrido de reserva en tres pasos**: la llamada a la acción aparece en la cabecera, en el
  bloque principal y en la sección de la carta; el formulario ocupa una página propia y termina
  en una confirmación explícita con todos los datos.

Los logotipos son los oficiales del kit de marca. Las fotografías de platos y del local se han
sustituido por **ilustraciones SVG propias** creadas con la misma paleta, de modo que el
repositorio no depende de imágenes externas y pesa menos.

## Accesibilidad

Medidas aplicadas y verificadas mediante pruebas automáticas:

- **HTML semántico**: `header`, `nav`, `main`, `section`, `article`, `figure`, `blockquote`,
  `address`, `dl` y `footer`; un único `h1` por página y jerarquía de encabezados sin saltos.
- **Enlace "saltar al contenido principal"**, visible solo al recibir el foco con el teclado.
- **Etiquetas y descripciones**: todos los campos tienen `label` asociada mediante `htmlFor`;
  las ayudas y los errores se enlazan con `aria-describedby`.
- **Estado de los campos**: `aria-required` en los obligatorios y `aria-invalid` cuando el valor
  no es válido.
- **Resumen de errores** con `role="alert"` que recibe el foco tras un envío inválido, con
  enlaces directos a cada campo problemático.
- **Región viva** (`role="status"`, `aria-live="polite"`) que anuncia cuántos horarios hay
  disponibles al cambiar la fecha, sin robar el foco.
- **Menú móvil accesible**: `aria-expanded`, `aria-controls` y `aria-label` dinámica.
- **Nombres accesibles descriptivos** en botones y enlaces
  (p. ej. *"Confirmar reserva en Little Lemon"*).
- **Foco visible** en todos los elementos interactivos y contraste conforme a WCAG AA.
- **Sin dependencia del color**: los errores llevan icono y texto además de color.
- **`prefers-reduced-motion`**: las transiciones se anulan si el sistema lo solicita.
- **Imágenes**: `alt` descriptivo en las informativas y `alt=""` en las decorativas.

## Formulario de reserva y validación

Campos: nombre, correo electrónico, teléfono (opcional), fecha, hora, número de comensales y
ocasión.

**Cuándo se valida:**

1. Al salir de un campo (`onBlur`) se valida ese campo y se marca como "tocado".
2. Un campo ya tocado se revalida en cada pulsación, para que el error desaparezca en cuanto
   la persona corrige el valor (y no antes: no se muestran errores mientras se escribe por
   primera vez).
3. Al enviar se valida todo el formulario; si hay errores, el foco salta al resumen.

**Reglas** (`src/utils/validation.js`):

| Campo      | Regla                                                                      |
| ---------- | -------------------------------------------------------------------------- |
| Nombre     | Obligatorio, entre 2 y 60 caracteres (los espacios no cuentan).             |
| Correo     | Obligatorio y con formato `nombre@dominio.ext`.                             |
| Teléfono   | Opcional; si se rellena, solo dígitos, espacios y los signos `+ ( ) -`.     |
| Fecha      | Obligatoria, no anterior a hoy y como máximo a 365 días vista.              |
| Hora       | Obligatoria; las opciones las devuelve la API para la fecha elegida.        |
| Comensales | Obligatorio, número entero entre 1 y 10.                                    |
| Ocasión    | Obligatoria (por defecto "Ninguna en particular").                          |

**Horarios disponibles.** `App.jsx` mantiene el estado con `useReducer`:
`initializeTimes()` carga los horarios de hoy y `updateTimes()` los recalcula cada vez que
cambia la fecha, consultando `fetchAPI()`. Al cambiar de día se limpia la hora seleccionada,
porque puede no existir en el nuevo horario.

Tras un envío correcto, la reserva se envía con `submitAPI()`, se guarda en `localStorage` y la
aplicación navega a la página de confirmación con el detalle completo.

## Casos extremos y mensajes de error

| Situación                                         | Comportamiento                                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- |
| La API no devuelve horarios                       | Se usa una lista de horarios por defecto: el desplegable nunca queda vacío.         |
| Fecha inválida o vacía en el reductor             | Se conserva el estado anterior en lugar de romper la aplicación.                    |
| Grupo de más de 10 personas                       | Error que invita a llamar por teléfono, con el número incluido.                     |
| Comensales con decimales, cero o negativos        | Mensaje específico para cada caso.                                                  |
| Envío con campos inválidos                        | No se envía nada; aparece el resumen de errores y el foco salta a él.               |
| La API rechaza la reserva                         | Mensaje de error con teléfono de contacto; no se navega a la confirmación.          |
| Excepción inesperada al enviar (p. ej. red caída) | Se captura y se muestra un mensaje comprensible en lugar de una pantalla en blanco. |
| Entrar directamente a `/reservas/confirmada`      | Se recupera la reserva de `localStorage`; si no existe, se explica y se ofrece reservar. |
| `localStorage` bloqueado o con datos corruptos    | Se ignora sin romper: la reserva viaja además en el estado de la ruta.              |
| URL desconocida                                   | Página 404 con enlaces al inicio y a la reserva.                                    |

## Pruebas unitarias

**70 pruebas** repartidas en 5 archivos, ejecutables con `npm test`:

| Archivo                                | Cubre                                                                    |
| -------------------------------------- | ------------------------------------------------------------------------ |
| `src/reducers/timesReducer.test.js`    | `initializeTimes()`, `updateTimes()`, acciones desconocidas y fechas inválidas. |
| `src/utils/validation.test.js`         | Todas las reglas de validación, campo por campo y en conjunto.            |
| `src/components/BookingForm.test.jsx`  | Estructura, etiquetas ARIA, validación en vivo, envío y errores de la API. |
| `src/pages/ConfirmedBooking.test.jsx`  | Confirmación, formato de fecha, foco, `localStorage` y datos corruptos.   |
| `src/App.test.jsx`                     | Regiones semánticas, contenido de la portada, navegación y ruta 404.      |

```bash
npm test              # una pasada
npm run test:watch    # modo vigilancia
npm run test:coverage # informe de cobertura
```

## Diseño responsivo

Enfoque *mobile-first* con rejillas fluidas (`grid-template-columns: repeat(auto-fit, minmax(...)))`)
y tipografía escalable (`clamp()`). Puntos de ruptura principales:

| Ancho      | Comportamiento                                                              |
| ---------- | --------------------------------------------------------------------------- |
| ≥ 901 px   | Diseño a dos columnas en portada, reservas y "sobre nosotros"; menú horizontal. |
| ≤ 900 px   | Una sola columna; el menú pasa a botón hamburguesa; las fotos dejan de superponerse. |
| ≤ 767 px   | Los campos del formulario ocupan el ancho completo.                          |
| ≤ 520 px   | El pie de página se apila en una única columna.                              |

## Cómo se evalúa este proyecto

Referencia rápida para la revisión entre pares:

| Criterio de la rúbrica                    | Dónde verlo                                                            |
| ----------------------------------------- | ---------------------------------------------------------------------- |
| Diseño e implementación de UX/UI          | [Diseño de UX/UI](#diseño-de-uxui); `src/styles/index.css`, componentes. |
| Etiquetas de accesibilidad                | [Accesibilidad](#accesibilidad); `BookingForm.jsx`, `Header.jsx`.       |
| Pruebas unitarias                         | `npm test` — 70 pruebas en 5 archivos.                                  |
| Formulario funcional con validación       | `BookingForm.jsx` + `utils/validation.js`.                              |
| Semántica y capacidad de respuesta        | `App.test.jsx` (regiones ARIA) y [Diseño responsivo](#diseño-responsivo). |
| Repositorio Git                           | Historial de commits de este repositorio.                               |
| Código claro y mantenible con comentarios | Estructura por carpetas y comentarios JSDoc en cada módulo.             |
| Casos extremos y mensajes de error        | [Casos extremos](#casos-extremos-y-mensajes-de-error).                  |
| Documentación e instrucciones             | Este README.                                                            |

---

## Licencia

Proyecto académico sin ánimo de lucro. La marca **Little Lemon** y sus logotipos pertenecen a
Meta Platforms, Inc. y se utilizan aquí únicamente con fines educativos.
