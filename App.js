// App.js
import React, { useState, useCallback, useRef, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { DEMO_POINT_A, DEMO_POINT_B, DEFAULT_WORKING_WIDTH } from './constants';
import { calculateBearing, calculateDestinationPoint, calculateDistance } from './utils/geo';
import { useTractor } from './hooks/useTractor';
import { useStatistics } from './hooks/useStatistics';
import { useMapGestures } from './hooks/useMapGestures';
import { EventLogger } from './utils/logger';

import { FullScreenMap } from './components/FullScreenMap';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import { BottomBar } from './components/BottomBar';
import { SettingsModal } from './components/SettingsModal';
import { VirtualJoystick } from './components/VirtualJoystick';
import { ViewModeToggle } from './components/ViewModeToggle';

export default function App() {
  const [pointA, setPointA] = useState(null);
  const [pointB, setPointB] = useState(null);
  const [workingWidth, setWorkingWidth] = useState(DEFAULT_WORKING_WIDTH);
  const [speed, setSpeed] = useState('NORMAL');
  const [lines, setLines] = useState([]);
  const [showSettings, setShowSettings] = useState(false);
  const [message, setMessage] = useState('Добро пожаловать! 👋 Нажмите 🎮 для демо');
  const [events, setEvents] = useState([]);
  const [viewMode, setViewMode] = useState('2D');

  // Джойстик для 3D режима
  const [joystickAngle, setJoystickAngle] = useState(0);
  const [joystickSpeed, setJoystickSpeed] = useState(0);

  const loggerRef = useRef(new EventLogger());
  const mapGestures = useMapGestures();
  const manualMoveInterval = useRef(null);

  const handleEvent = useCallback((type, msg) => {
    const event = loggerRef.current.log(type, msg);
    setEvents([...loggerRef.current.getEvents()]);
    setMessage(msg);
  }, []);

  const tractor = useTractor(lines, speed, handleEvent);
  const { stats, formatTime } = useStatistics(
    tractor.path,
    workingWidth,
    tractor.status === 'working' || tractor.status === 'turning'
  );

  // ИСПРАВЛЕННАЯ генерация линий - параллельно AB
  const generateLines = useCallback(() => {
    if (!pointA || !pointB) {
      handleEvent('error', '❌ Сначала установите точки A и B');
      return;
    }

    const width = parseFloat(workingWidth);
    if (isNaN(width) || width <= 0) {
      handleEvent('error', '❌ Неверная ширина захвата');
      return;
    }

    // Вычисляем азимут от A к B
    const baseBearing = calculateBearing(pointA, pointB);
    // Перпендикулярное направление (90 градусов влево от направления AB)
    const perpendicularBearing = baseBearing - Math.PI / 2;
    
    const newLines = [];
    const numLines = 15;

    // Создаем линии параллельно AB
    for (let i = 0; i < numLines; i++) {
      // Смещение от центральной линии
      const offset = (i - Math.floor(numLines / 2)) * width;
      
      // Смещаем обе точки A и B перпендикулярно на одинаковое расстояние
      const offsetPointA = calculateDestinationPoint(pointA, perpendicularBearing, offset);
      const offsetPointB = calculateDestinationPoint(pointB, perpendicularBearing, offset);
      
      newLines.push({ 
        start: offsetPointA, 
        end: offsetPointB 
      });
    }

    setLines(newLines);
    handleEvent('line_change', `✅ ${newLines.length} линий параллельно AB (${width}м)`);
  }, [pointA, pointB, workingWidth, handleEvent]);

  const clearAll = useCallback(() => {
    setPointA(null);
    setPointB(null);
    setLines([]);
    tractor.reset();
    mapGestures.resetView();
    loggerRef.current.clear();
    setEvents([]);
    setJoystickAngle(0);
    setJoystickSpeed(0);
    if (manualMoveInterval.current) {
      clearInterval(manualMoveInterval.current);
    }
    handleEvent('stop', '🧹 Поле очищено');
  }, [tractor, mapGestures, handleEvent]);

  const setupDemo = useCallback(() => {
    setPointA(DEMO_POINT_A);
    setPointB(DEMO_POINT_B);
    handleEvent('start', '🎮 Демо-поле создано! Нажмите 📐 "Построить линии"');
  }, [handleEvent]);

  const handleSaveSettings = useCallback((newWidth, newSpeed) => {
    setWorkingWidth(newWidth);
    setSpeed(newSpeed);
    setShowSettings(false);
    handleEvent('start', `⚙️ Сохранено: ${newWidth}м, ${newSpeed}`);
    
    if (lines.length > 0 && parseFloat(newWidth) !== parseFloat(workingWidth)) {
      setTimeout(generateLines, 100);
    }
  }, [lines.length, workingWidth, generateLines, handleEvent]);

  // Управление через джойстик (только в 3D режиме)
  useEffect(() => {
    if (viewMode === '3D' && joystickSpeed !== 0) {
      // Очистка старого интервала
      if (manualMoveInterval.current) {
        clearInterval(manualMoveInterval.current);
      }

      // Запуск движения по джойстику
      manualMoveInterval.current = setInterval(() => {
        const angleRad = (joystickAngle * Math.PI) / 180;
        const speedFactor = joystickSpeed / 100;
        const step = 0.00008 * speedFactor;

        tractor.manualMove('custom', angleRad, step);
      }, 100);

      return () => {
        if (manualMoveInterval.current) {
          clearInterval(manualMoveInterval.current);
        }
      };
    } else {
      if (manualMoveInterval.current) {
        clearInterval(manualMoveInterval.current);
      }
    }
  }, [viewMode, joystickSpeed, joystickAngle, tractor]);

  const handleViewModeToggle = useCallback((mode) => {
    setViewMode(mode);
    // Сброс джойстика при переключении
    if (mode === '2D') {
      setJoystickAngle(0);
      setJoystickSpeed(0);
      if (manualMoveInterval.current) {
        clearInterval(manualMoveInterval.current);
      }
    }
    handleEvent('start', `${mode === '3D' ? '🎮' : '📐'} Режим: ${mode}`);
  }, [handleEvent]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a237e" />
      
      {/* Полноэкранная карта */}
      <FullScreenMap
        pointA={pointA}
        pointB={pointB}
        lines={lines}
        tractor={tractor}
        mapGestures={mapGestures}
        viewMode={viewMode}
      />

      {/* Переключатель 2D/3D - ВСЕГДА ВИДИМ */}
      <ViewModeToggle 
        mode={viewMode} 
        onToggle={handleViewModeToggle}
      />

      {/* Виртуальный джойстик (только в 3D) */}
      {viewMode === '3D' && (
        <VirtualJoystick
          angle={joystickAngle}
          speed={joystickSpeed}
          onAngleChange={setJoystickAngle}
          onSpeedChange={setJoystickSpeed}
          visible={true}
        />
      )}

      {/* Левая панель (только в 2D) */}
      {viewMode === '2D' && (
        <LeftPanel
          onSetPointA={() => { setPointA(DEMO_POINT_A); handleEvent('start', '📍 Точка A установлена'); }}
          onSetPointB={() => { setPointB(DEMO_POINT_B); handleEvent('start', '📍 Точка B установлена'); }}
          onGenerateLines={generateLines}
          onSetupDemo={setupDemo}
          onShowSettings={() => setShowSettings(true)}
          hasPoints={pointA && pointB}
        />
      )}

      {/* Правая панель (только в 2D) */}
      {viewMode === '2D' && (
        <RightPanel
          tractor={tractor}
          onStart={tractor.start}
          onStop={tractor.stop}
          onPause={tractor.pause}
          onResume={tractor.resume}
          onManualMove={tractor.manualMove}
          isReady={lines.length > 0}
          stats={stats}
          formatTime={formatTime}
        />
      )}

      {/* Нижняя панель - ВСЕГДА ВИДИМА */}
      <BottomBar
        message={message}
        onClear={clearAll}
        onResetView={mapGestures.resetView}
        scale={mapGestures.scale}
        rotation={mapGestures.rotation}
      />

      {/* Модальное окно настроек */}
      <SettingsModal
        visible={showSettings}
        initialWidth={workingWidth}
        initialSpeed={speed}
        onClose={() => setShowSettings(false)}
        onSave={handleSaveSettings}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000'
  }
});