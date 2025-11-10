// utils/geo.js
const R = 6371000; // Радиус Земли в метрах

/**
 * Расчет расстояния между двумя точками по формуле гаверсинусов
 * @param {Object} point1 - { latitude, longitude }
 * @param {Object} point2 - { latitude, longitude }
 * @returns {number} Расстояние в метрах
 */
export const calculateDistance = (point1, point2) => {
  if (!point1 || !point2) return 0;
  
  const dLat = (point2.latitude - point1.latitude) * Math.PI / 180;
  const dLon = (point2.longitude - point1.longitude) * Math.PI / 180;
  const lat1 = point1.latitude * Math.PI / 180;
  const lat2 = point2.latitude * Math.PI / 180;

  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  
  return R * c;
};

/**
 * Расчет начального азимута от точки 1 к точке 2
 * @returns {number} Азимут в радианах
 */
export const calculateBearing = (point1, point2) => {
  if (!point1 || !point2) return 0;

  const lat1 = point1.latitude * Math.PI / 180;
  const lat2 = point2.latitude * Math.PI / 180;
  const dLon = (point2.longitude - point1.longitude) * Math.PI / 180;
  
  const y = Math.sin(dLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) -
            Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
  
  return Math.atan2(y, x);
};

/**
 * Расчет новой точки на основе начальной точки, азимута и дистанции
 * @param {Object} startPoint - { latitude, longitude }
 * @param {number} bearing - Азимут в радианах
 * @param {number} distance - Дистанция в метрах
 * @returns {Object} Новая точка { latitude, longitude }
 */
export const calculateDestinationPoint = (startPoint, bearing, distance) => {
  const lat1 = startPoint.latitude * Math.PI / 180;
  const lon1 = startPoint.longitude * Math.PI / 180;

  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(distance / R) +
                Math.cos(lat1) * Math.sin(distance / R) * Math.cos(bearing));
  const lon2 = lon1 + Math.atan2(Math.sin(bearing) * Math.sin(distance / R) * Math.cos(lat1),
                        Math.cos(distance / R) - Math.sin(lat1) * Math.sin(lat2));

  return {
    latitude: lat2 * 180 / Math.PI,
    longitude: lon2 * 180 / Math.PI,
  };
};

/**
 * Интерполяция между двумя точками
 * @param {Object} start - Начальная точка
 * @param {Object} end - Конечная точка
 * @param {number} fraction - Доля пути (0-1)
 * @returns {Object} Промежуточная точка
 */
export const interpolatePoints = (start, end, fraction) => {
  return {
    latitude: start.latitude + (end.latitude - start.latitude) * fraction,
    longitude: start.longitude + (end.longitude - start.longitude) * fraction
  };
};