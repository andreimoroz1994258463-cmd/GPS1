// constants/index.js
import { Dimensions } from 'react-native';

export const SCREEN_WIDTH = Dimensions.get('window').width;
export const SCREEN_HEIGHT = Dimensions.get('window').height;

export const DEMO_POINT_A = { latitude: 55.7558, longitude: 37.6173 };
export const DEMO_POINT_B = { latitude: 55.7565, longitude: 37.6210 };
export const DEFAULT_WORKING_WIDTH = '6';

export const SPEEDS = {
  SLOW: 2,
  NORMAL: 5,
  FAST: 10
};

export const ANIMATION_INTERVAL = 100;
export const TURN_STEPS = 5;

export const EVENT_TYPES = {
  START: 'start',
  STOP: 'stop',
  PAUSE: 'pause',
  RESUME: 'resume',
  COMPLETE: 'complete',
  LINE_CHANGE: 'line_change',
  ERROR: 'error'
};

// 3D параметры
export const MAP_3D_CONFIG = {
  PERSPECTIVE: 800,
  ROTATION_X: 20, // Угол наклона карты для 3D эффекта
  ELEVATION_SCALE: 0.3, // Масштаб "высоты" объектов
  SHADOW_OFFSET: 3
};