// hooks/useTractor.js
import { useState, useRef, useCallback, useEffect } from 'react';
import { calculateDistance, calculateBearing, calculateDestinationPoint, interpolatePoints } from '../utils/geo';
import { SPEEDS, ANIMATION_INTERVAL, TURN_STEPS } from '../constants';

export const useTractor = (lines, speed = 'NORMAL', onEvent) => {
  const [position, setPosition] = useState(null);
  const [path, setPath] = useState([]);
  const [bearing, setBearing] = useState(0);
  const [status, setStatus] = useState('stopped'); // 'stopped', 'working', 'turning', 'paused'
  const [currentLineIndex, setCurrentLineIndex] = useState(0);

  const animationRef = useRef(null);
  const directionRef = useRef(1);
  const turnStepRef = useRef(0);
  const turnFromRef = useRef(null);
  const turnToRef = useRef(null);

  // Очистка интервала при размонтировании компонента
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        clearInterval(animationRef.current);
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (animationRef.current) {
      clearInterval(animationRef.current);
      animationRef.current = null;
    }
    setStatus('stopped');
    onEvent?.('stop', 'Работа остановлена');
  }, [onEvent]);

  const pause = useCallback(() => {
    if (animationRef.current) {
      clearInterval(animationRef.current);
      animationRef.current = null;
    }
    setStatus('paused');
    onEvent?.('pause', 'Работа приостановлена');
  }, [onEvent]);

  const resume = useCallback(() => {
    if (status === 'paused' && lines.length > 0) {
      setStatus('working');
      animationRef.current = setInterval(move, ANIMATION_INTERVAL);
      onEvent?.('resume', 'Работа возобновлена');
    }
  }, [status, lines]);

  const move = useCallback(() => {
    if (status === 'working') {
      setPosition(prevPos => {
        if (!prevPos || currentLineIndex >= lines.length) return prevPos;

        const line = lines[currentLineIndex];
        const target = directionRef.current === 1 ? line.end : line.start;
        const distanceToTarget = calculateDistance(prevPos, target);
        const stepDistance = SPEEDS[speed] * (ANIMATION_INTERVAL / 1000);

        if (distanceToTarget <= stepDistance) {
          // Достигли конца линии, начинаем поворот
          setStatus('turning');
          turnStepRef.current = 0;
          turnFromRef.current = target;
          
          const nextIdx = currentLineIndex + 1;
          if (nextIdx >= lines.length) {
            return target;
          }
          
          directionRef.current *= -1;
          const nextStart = directionRef.current === 1 ? lines[nextIdx].start : lines[nextIdx].end;
          turnToRef.current = nextStart;
          
          setPath(p => [...p, target]);
          return target;
        } else {
          const lineBearing = calculateBearing(prevPos, target);
          const newPos = calculateDestinationPoint(prevPos, lineBearing, stepDistance);
          setPath(p => [...p, newPos]);
          setBearing(lineBearing);
          return newPos;
        }
      });
    } else if (status === 'turning') {
      // Плавный поворот
      turnStepRef.current += 1;
      
      if (turnStepRef.current >= TURN_STEPS) {
        // Поворот завершен
        const nextIdx = currentLineIndex + 1;
        if (nextIdx >= lines.length) {
          stop();
          onEvent?.('complete', 'Обработка поля завершена!');
          return;
        }
        
        setCurrentLineIndex(nextIdx);
        setPosition(turnToRef.current);
        setPath(p => [...p, turnToRef.current]);
        
        const nextTarget = directionRef.current === 1 ? lines[nextIdx].end : lines[nextIdx].start;
        setBearing(calculateBearing(turnToRef.current, nextTarget));
        
        setStatus('working');
        onEvent?.('line_change', `Переход на линию ${nextIdx + 1}/${lines.length}`);
      } else {
        // Промежуточный шаг поворота
        const fraction = turnStepRef.current / TURN_STEPS;
        const intermediatePos = interpolatePoints(turnFromRef.current, turnToRef.current, fraction);
        setPosition(intermediatePos);
        setPath(p => [...p, intermediatePos]);
        setBearing(calculateBearing(turnFromRef.current, turnToRef.current));
      }
    }
  }, [status, currentLineIndex, lines, speed, stop, onEvent]);

  const start = useCallback(() => {
    if (lines.length === 0) {
      onEvent?.('error', 'Нет линий для обработки');
      return;
    }
    
    stop(); // Останавливаем предыдущую анимацию

    const startLineIdx = 0;
    const startDir = 1;
    const startPos = lines[startLineIdx].start;
    
    directionRef.current = startDir;
    setCurrentLineIndex(startLineIdx);
    setPosition(startPos);
    setPath([startPos]);
    setBearing(calculateBearing(lines[startLineIdx].start, lines[startLineIdx].end));
    setStatus('working');

    animationRef.current = setInterval(move, ANIMATION_INTERVAL);
    onEvent?.('start', 'Работа началась');
  }, [lines, move, stop, onEvent]);

  const reset = useCallback(() => {
    stop();
    setPosition(null);
    setPath([]);
    setCurrentLineIndex(0);
    directionRef.current = 1;
  }, [stop]);

  // В hooks/useTractor.js
const manualMove = useCallback((moveDirection, customAngle = null, customStep = null) => {
  const step = customStep || 0.0001;
  const startPos = position || { latitude: 55.7558, longitude: 37.6173 };
  
  let newPos = { ...startPos };
  let newBearing = bearing;

  if (moveDirection === 'custom' && customAngle !== null) {
    // Кастомное направление для джойстика
    newBearing = customAngle;
    const dLat = step * Math.cos(customAngle);
    const dLon = step * Math.sin(customAngle);
    newPos.latitude += dLat;
    newPos.longitude += dLon;
  } else {
    // Стандартное управление
    switch (moveDirection) {
      case 'up': newPos.latitude += step; newBearing = 0; break;
      case 'down': newPos.latitude -= step; newBearing = Math.PI; break;
      case 'left': newPos.longitude -= step; newBearing = -Math.PI / 2; break;
      case 'right': newPos.longitude += step; newBearing = Math.PI / 2; break;
    }
  }

  setPosition(newPos);
  setBearing(newBearing);
  setPath(p => p.length === 0 ? [newPos] : [...p, newPos]);
}, [position, bearing]);

  return { 
    position, 
    path, 
    bearing, 
    status, 
    currentLineIndex,
    start, 
    stop, 
    pause,
    resume,
    reset, 
    manualMove 
  };
};