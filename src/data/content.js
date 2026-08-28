/**
 * Contenido estatico del sitio.
 *
 * Vive separado de los componentes para que actualizar la carta o los
 * testimonios no obligue a tocar el marcado (JSX).
 */
import greekSalad from '../assets/illustrations/greek-salad.svg';
import bruschetta from '../assets/illustrations/bruschetta.svg';
import lemonDessert from '../assets/illustrations/lemon-dessert.svg';
import avatar1 from '../assets/illustrations/avatar-1.svg';
import avatar2 from '../assets/illustrations/avatar-2.svg';
import avatar3 from '../assets/illustrations/avatar-3.svg';
import avatar4 from '../assets/illustrations/avatar-4.svg';

/** Especialidades de la semana mostradas en la pagina de inicio. */
export const specials = [
  {
    id: 'greek-salad',
    name: 'Ensalada griega',
    price: '12,99 $',
    image: greekSalad,
    alt: 'Plato de ensalada griega con tomate, pepino, queso feta y aceitunas',
    description:
      'La famosa ensalada griega de lechuga crujiente, pimientos, aceitunas kalamata y queso feta, con crutones horneados y aliño de limón.',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: '5,99 $',
    image: bruschetta,
    alt: 'Tabla de madera con tres rebanadas de bruschetta con tomate y albahaca',
    description:
      'Nuestra bruschetta se prepara con pan a la parrilla untado con ajo, tomate maduro, albahaca fresca y un hilo de aceite de oliva virgen extra.',
  },
  {
    id: 'lemon-dessert',
    name: 'Tarta de limón',
    price: '5,00 $',
    image: lemonDessert,
    alt: 'Porción de tarta de limón sobre un plato blanco, decorada con una rodaja de limón',
    description:
      'La receta de la abuela de Adrián: masa quebrada crujiente, crema de limón siciliano y un toque de ralladura recién hecha.',
  },
];

/** Opiniones de clientes mostradas en la seccion de testimonios. */
export const testimonials = [
  {
    id: 'sofia-r',
    name: 'Sofía R.',
    role: 'Cliente habitual',
    rating: 5,
    avatar: avatar1,
    quote: 'La mejor comida mediterránea de Chicago. Reservé en menos de un minuto y la mesa estaba lista al llegar.',
  },
  {
    id: 'daniel-m',
    name: 'Daniel M.',
    role: 'Crítico gastronómico',
    rating: 5,
    avatar: avatar2,
    quote: 'Sabor auténtico y un servicio impecable. La bruschetta merece por sí sola el viaje hasta Adams Street.',
  },
  {
    id: 'lucia-p',
    name: 'Lucía P.',
    role: 'Vecina del barrio',
    rating: 4,
    avatar: avatar3,
    quote: 'Ambiente familiar y raciones generosas. Celebramos aquí el cumpleaños de mi madre y todo salió perfecto.',
  },
  {
    id: 'marco-t',
    name: 'Marco T.',
    role: 'Turista',
    rating: 5,
    avatar: avatar4,
    quote: 'Entré sin saber qué esperar y salí planeando volver. La tarta de limón es simplemente inolvidable.',
  },
];

/** Ocasiones seleccionables en el formulario de reserva. */
export const occasions = [
  { value: 'Cumpleaños', label: 'Cumpleaños' },
  { value: 'Aniversario', label: 'Aniversario' },
  { value: 'Cena de negocios', label: 'Cena de negocios' },
  { value: 'Ninguna', label: 'Ninguna en particular' },
];

/** Datos de contacto del restaurante, reutilizados en el pie y en errores. */
export const restaurant = {
  name: 'Little Lemon',
  address: '331 Adams Street, Chicago, IL 60603',
  phone: '(312) 555-0199',
  phoneHref: '+13125550199',
  email: 'reservas@littlelemon.com',
  hours: [
    { days: 'Lunes a jueves', time: '17:00 - 23:00' },
    { days: 'Viernes y sábado', time: '17:00 - 00:00' },
    { days: 'Domingo', time: '17:00 - 22:00' },
  ],
};
