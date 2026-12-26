const POINT_TYPES = ['taxi', 'bus', 'train', 'ship', 'drive', 'flight', 'check-in', 'sightseeing', 'restaurant'];

const BLANK_POINT = {
  type: 'flight',
  destination: null,
  dateFrom: '',
  dateTo: '',
  basePrice: 0,
  offers: [],
};

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];


export { POINT_TYPES, BLANK_POINT, MONTHS};
