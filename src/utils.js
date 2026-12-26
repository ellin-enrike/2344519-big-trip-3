const pad = (number) => String(number).padStart(2, '0');

const formatDate = (isoDate) => {
  if (!isoDate) {
    return '';
  }
  const date = new Date(isoDate);
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${String(date.getFullYear()).slice(-2)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const getRandomInteger = (minValue, maxValue) => {
  const lowerInteger = Math.ceil(Math.min(minValue, maxValue));
  const upperInteger = Math.floor(Math.max(minValue, maxValue));
  return Math.floor(Math.random() * (upperInteger - lowerInteger + 1)) + lowerInteger;
};

export { pad, formatDate, capitalize, getRandomInteger };
