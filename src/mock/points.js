import { destinations } from './destinations.js';
import { offers } from './offers.js';

const POINT_TYPES = ['taxi', 'bus', 'train', 'ship', 'drive', 'flight', 'check-in', 'sightseeing', 'restaurant'];

// Вспомогательная функция для случайного целого числа
const getRandomInteger = (minValue, maxValue) => {
  const lower = Math.ceil(Math.min(minValue, maxValue));
  const upper = Math.floor(Math.max(minValue, maxValue));
  return Math.floor(Math.random() * (upper - lower + 1)) + lower;
};

// Вспомогательная функция для случайного элемента из массива
const getRandomElement = (items) => items[getRandomInteger(0, items.length - 1)];

const generatePoint = (index) => {
  const type = getRandomElement(POINT_TYPES);

  // Сначала ищем объект с нужным типом
  const found = offers.find((item) => item.type === type);

  // Тернарный оператор: если нашли — берём offers, если нет — пустой массив
  const typeOffers = found ? found.offers : [];

  // Случайным образом выбираем часть офферов (каждый с вероятностью 50%)
  const selectedOffers = typeOffers
    .filter(() => Math.random() > 0.5)
    .map((offer) => offer.id);

  const now = Date.now();
  const dateFrom = new Date(now).toISOString();
  const dateTo = new Date(now + getRandomInteger(1, 5) * 60 * 60 * 1000).toISOString();

  return {
    id: String(index),
    type,
    destination: getRandomElement(destinations).id,
    date_from: dateFrom,
    date_to: dateTo,
    base_price: getRandomInteger(2000, 9000),
    offers: selectedOffers,
    is_favorite: Math.random() > 0.5,
  };
};


export const points = Array.from({ length: 10 },(_element, index) => generatePoint(index));


