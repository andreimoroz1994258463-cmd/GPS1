// hooks/useManualDrive.js
import { useState, useRef, useCallback, useEffect } from 'react';
import { calculateDestinationPoint } from '../utils/geo';
import { ANIMATION_INTERVAL } from '../constants';

const MAX_SPEED_MPS = 10; // Максимальная скорость в ручном режиме

export const useManualDrive = (currentPosition, currentBearing, setPosition, setBearing) => {
  const [isActive, setIsActive] = useState(false);
  const [speed, setSpeed] = useState(0); // от -1 до 1
  const [angle, setAngle] = useState(0); // от -1 до 1 (угол поворота)

  const driveInterval = useRef(null);

  const stopDriving = useCallback(() => {
    if (driveInterval.current) {
      clearInterval(driveInterval.current);
      driveInterval.current = null;
    }
    setIsActive(false);
  }, []);

  const startDriving = useCallback(() => {
    if (!driveInterval.current) {
      setIsActive(true);
      driveInterval.current = setInterval(() => {
        if (!currentPosition) return;

        const stepDistance = speed * MAX_SPEED_MPS * (ANIMATION_INTERVAL / 1000);
        
        // Угол поворота в радианах (например, до 45 градусов в каждую сторону)
        const turnAngle = angle * (Math.PI / 4); 
        
        const newBearing = currentBearing + turnAngle;
        const newPosition = calculateDestinationPoint(currentPosition, newBearing, stepDistance);
        
        // Обновляем позицию и основной курс трактора
        setPosition(newPosition);
        setBearing(newBearing);

      }, ANIMATION_INTERVAL);
    }
  }, [currentPosition, currentBearing, speed, angle, setPosition, setBearing]);

  // Остановка при размонтировании
  useEffect(() => {
    return () => stopDriving();
  }, [stopDriving]);

  return {
    startDriving,
    stopDriving,
    setSpeed,
    setAngle,
    isActive
  };
};