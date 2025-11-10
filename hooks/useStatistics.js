// hooks/useStatistics.js
import { useState, useEffect, useCallback } from 'react';
import { calculateDistance } from '../utils/geo';

export const useStatistics = (tractorPath, workingWidth, isWorking) => {
  const [stats, setStats] = useState({
    totalDistance: 0,
    totalArea: 0,
    workingTime: 0,
    progress: 0
  });

  const [startTime, setStartTime] = useState(null);

  useEffect(() => {
    if (isWorking && !startTime) {
      setStartTime(Date.now());
    } else if (!isWorking && startTime) {
      setStartTime(null);
    }
  }, [isWorking]);

  useEffect(() => {
    let interval;
    if (isWorking && startTime) {
      interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setStats(prev => ({ ...prev, workingTime: elapsed }));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorking, startTime]);

  useEffect(() => {
    if (tractorPath.length < 2) return;

    let totalDist = 0;
    for (let i = 1; i < tractorPath.length; i++) {
      totalDist += calculateDistance(tractorPath[i - 1], tractorPath[i]);
    }

    const width = parseFloat(workingWidth) || 6;
    const totalAreaM2 = totalDist * width;
    const totalAreaHa = totalAreaM2 / 10000; // Гектары

    setStats(prev => ({
      ...prev,
      totalDistance: totalDist,
      totalArea: totalAreaHa
    }));
  }, [tractorPath, workingWidth]);

  const calculateProgress = useCallback((currentLine, totalLines) => {
    if (totalLines === 0) return 0;
    return Math.round((currentLine / totalLines) * 100);
  }, []);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return { stats, formatTime, calculateProgress };
};