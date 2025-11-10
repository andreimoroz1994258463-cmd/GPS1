// components/FullScreenMap.js
import React, { useMemo } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { 
  GestureHandlerRootView,
  PinchGestureHandler,
  RotationGestureHandler,
  PanGestureHandler
} from 'react-native-gesture-handler';
import { Svg, Line, Circle, Polyline, Path, Defs, LinearGradient, Stop, G, Rect } from 'react-native-svg';
import { SCREEN_WIDTH, SCREEN_HEIGHT, MAP_3D_CONFIG } from '../constants';

// 3D Трактор с тенью и улучшенной детализацией
const Tractor3D = React.memo(({ cx, cy, rotation, scale = 1 }) => {
  const size = 16 * Math.max(scale, 0.5);
  const shadowOffset = MAP_3D_CONFIG.SHADOW_OFFSET;
  
  return (
    <G>
      {/* Тень */}
      <Path
        d={`M${cx - size/2 + shadowOffset},${cy + shadowOffset} 
            L${cx + size/2 + shadowOffset},${cy + shadowOffset} 
            L${cx + size/2 + shadowOffset},${cy + size + shadowOffset} 
            L${cx - size/2 + shadowOffset},${cy + size + shadowOffset} Z`}
        fill="rgba(0,0,0,0.3)"
      />
      
      {/* Основа трактора */}
      <G transform={`translate(${cx}, ${cy}) rotate(${rotation})`}>
        {/* Корпус */}
        <Rect
          x={-size/2}
          y={-size/2}
          width={size}
          height={size * 1.3}
          fill="url(#tractorGradient3D)"
          stroke="#d84315"
          strokeWidth="2"
          rx="3"
        />
        {/* Кабина */}
        <Rect
          x={-size/3}
          y={-size/2 - size/3}
          width={size * 0.66}
          height={size/2}
          fill="url(#cabinGradient)"
          stroke="#bf360c"
          strokeWidth="1.5"
          rx="2"
        />
        {/* Окно */}
        <Rect
          x={-size/4}
          y={-size/2 - size/4}
          width={size * 0.5}
          height={size/4}
          fill="#90caf9"
          opacity="0.6"
          rx="1"
        />
        {/* Задние колеса */}
        <Circle cx={-size/3} cy={size * 0.5} r={size/4} fill="#424242" stroke="#212121" strokeWidth="2" />
        <Circle cx={size/3} cy={size * 0.5} r={size/4} fill="#424242" stroke="#212121" strokeWidth="2" />
        <Circle cx={-size/3} cy={size * 0.5} r={size/6} fill="#616161" />
        <Circle cx={size/3} cy={size * 0.5} r={size/6} fill="#616161" />
        
        {/* Передние колеса */}
        <Circle cx={-size/3} cy={-size/3} r={size/5} fill="#424242" stroke="#212121" strokeWidth="1.5" />
        <Circle cx={size/3} cy={-size/3} r={size/5} fill="#424242" stroke="#212121" strokeWidth="1.5" />
        <Circle cx={-size/3} cy={-size/3} r={size/7} fill="#616161" />
        <Circle cx={size/3} cy={-size/3} r={size/7} fill="#616161" />
        
        {/* Индикатор направления */}
        <Path
          d={`M0,${-size/2 - size/2} L${size/4},${-size/2 - size/4} L${-size/4},${-size/2 - size/4} Z`}
          fill="#ff5722"
          opacity="0.8"
        />
      </G>
    </G>
  );
});

// 2D Трактор (простой)
const Tractor2D = React.memo(({ cx, cy, rotation }) => {
  const size = 12;
  
  return (
    <G transform={`translate(${cx}, ${cy}) rotate(${rotation})`}>
      <Circle cx="0" cy="0" r={size} fill="#ff9800" stroke="#f57c00" strokeWidth="2" />
      <Path
        d={`M0,${-size} L${size/2},0 L${-size/2},0 Z`}
        fill="#f57c00"
      />
    </G>
  );
});

export const FullScreenMap = ({ 
  pointA, 
  pointB, 
  lines, 
  tractor,
  mapGestures,
  viewMode = '2D'
}) => {
  const { scale, rotation, translateX, translateY } = mapGestures;

  const { toSVG, centerX, centerY } = useMemo(() => {
    if (!pointA) return { toSVG: null, centerX: SCREEN_WIDTH / 2, centerY: SCREEN_HEIGHT / 2 };

    const pts = [pointA, ...(pointB ? [pointB] : []), ...lines.flatMap(l => [l.start, l.end])];
    const minLat = Math.min(...pts.map(p => p.latitude));
    const maxLat = Math.max(...pts.map(p => p.latitude));
    const minLon = Math.min(...pts.map(p => p.longitude));
    const maxLon = Math.max(...pts.map(p => p.longitude));
    
    const latRange = maxLat - minLat || 0.001;
    const lonRange = maxLon - minLon || 0.001;
    const padding = 100;

    const converter = (coord) => ({
      x: ((coord.longitude - minLon) / lonRange) * (SCREEN_WIDTH - 2 * padding) + padding,
      y: ((maxLat - coord.latitude) / latRange) * (SCREEN_HEIGHT - 2 * padding) + padding
    });

    const cx = SCREEN_WIDTH / 2;
    const cy = SCREEN_HEIGHT / 2;

    return { toSVG: converter, centerX: cx, centerY: cy };
  }, [pointA, pointB, lines]);

  const mapStyle = {
    transform: [
      { translateX: translateX },
      { translateY: translateY },
      { scale: scale },
      { rotateZ: `${rotation}rad` }
    ]
  };

  if (!pointA || !toSVG) {
    return (
      <View style={styles.emptyMap}>
        <View style={styles.emptyMapContent}>
          <Svg height={120} width={120}>
            <Circle cx="60" cy="60" r="50" fill="#e0e0e0" opacity="0.3" />
            <Path d="M40 60 L80 40 L80 80 Z" fill="#9e9e9e" opacity="0.5" />
          </Svg>
        </View>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <PanGestureHandler
        onGestureEvent={mapGestures.handlePanGesture}
        onHandlerStateChange={mapGestures.handlePanStateChange}
      >
        <Animated.View style={styles.mapWrapper}>
          <PinchGestureHandler
            onGestureEvent={mapGestures.handlePinchGesture}
            onHandlerStateChange={mapGestures.handlePinchStateChange}
          >
            <Animated.View>
              <RotationGestureHandler
                onGestureEvent={mapGestures.handleRotationGesture}
                onHandlerStateChange={mapGestures.handleRotationStateChange}
              >
                <Animated.View style={mapStyle}>
                  <Svg 
                    height={SCREEN_HEIGHT} 
                    width={SCREEN_WIDTH}
                    style={styles.svg}
                  >
                    <Defs>
                      <LinearGradient id="groundGradient" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={viewMode === '3D' ? "#a5d6a7" : "#c8e6c9"} stopOpacity="1" />
                        <Stop offset="1" stopColor={viewMode === '3D' ? "#66bb6a" : "#81c784"} stopOpacity="1" />
                      </LinearGradient>
                      
                      <LinearGradient id="tractorGradient3D" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor="#ff6f00" stopOpacity="1" />
                        <Stop offset="0.5" stopColor="#ff5722" stopOpacity="1" />
                        <Stop offset="1" stopColor="#d84315" stopOpacity="1" />
                      </LinearGradient>

                      <LinearGradient id="cabinGradient" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor="#ffb74d" stopOpacity="0.9" />
                        <Stop offset="1" stopColor="#ff9800" stopOpacity="0.9" />
                      </LinearGradient>
                      
                      <LinearGradient id="pathGradient3D" x1="0" y1="0" x2="1" y2="0">
                        <Stop offset="0" stopColor="#2e7d32" stopOpacity="0.9" />
                        <Stop offset="1" stopColor="#558b2f" stopOpacity="0.9" />
                      </LinearGradient>

                      <LinearGradient id="lineActive" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor="#1976d2" stopOpacity="0.8" />
                        <Stop offset="1" stopColor="#2196f3" stopOpacity="0.8" />
                      </LinearGradient>
                    </Defs>

                    {/* Фон поля */}
                    <Rect 
                      x="0" 
                      y="0" 
                      width={SCREEN_WIDTH} 
                      height={SCREEN_HEIGHT} 
                      fill="url(#groundGradient)" 
                    />

                    {/* Сетка (только в 3D) */}
                    {viewMode === '3D' && Array.from({ length: 20 }).map((_, i) => (
                      <React.Fragment key={`grid-${i}`}>
                        <Line
                          x1="0"
                          y1={i * (SCREEN_HEIGHT / 20)}
                          x2={SCREEN_WIDTH}
                          y2={i * (SCREEN_HEIGHT / 20)}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="1"
                        />
                        <Line
                          x1={i * (SCREEN_WIDTH / 20)}
                          y1="0"
                          x2={i * (SCREEN_WIDTH / 20)}
                          y2={SCREEN_HEIGHT}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="1"
                        />
                      </React.Fragment>
                    ))}

                    {/* Параллельные линии */}
                    {lines.map((line, index) => {
                      const isActive = index === tractor.currentLineIndex && tractor.status !== 'stopped';
                      const pos1 = toSVG(line.start);
                      const pos2 = toSVG(line.end);
                      
                      return (
                        <G key={`line-${index}`}>
                          {viewMode === '3D' && (
                            <Line
                              x1={pos1.x + 2} y1={pos1.y + 2}
                              x2={pos2.x + 2} y2={pos2.y + 2}
                              stroke="rgba(0,0,0,0.15)"
                              strokeWidth={isActive ? 5 : 3}
                              strokeDasharray={isActive ? null : "8, 4"}
                            />
                          )}
                          <Line
                            x1={pos1.x} y1={pos1.y}
                            x2={pos2.x} y2={pos2.y}
                            stroke={isActive ? 'url(#lineActive)' : 'rgba(66, 165, 245, 0.4)'}
                            strokeWidth={isActive ? 4 : 2.5}
                            strokeDasharray={isActive ? null : "8, 4"}
                          />
                        </G>
                      );
                    })}

                    {/* Линия A-B */}
                    {pointB && (
                      <G>
                        {viewMode === '3D' && (
                          <Line
                            x1={toSVG(pointA).x + 2} y1={toSVG(pointA).y + 2}
                            x2={toSVG(pointB).x + 2} y2={toSVG(pointB).y + 2}
                            stroke="rgba(0,0,0,0.2)"
                            strokeWidth="4"
                          />
                        )}
                        <Line
                          x1={toSVG(pointA).x} y1={toSVG(pointA).y}
                          x2={toSVG(pointB).x} y2={toSVG(pointB).y}
                          stroke="#e53935"
                          strokeWidth="3.5"
                        />
                      </G>
                    )}

                    {/* Путь трактора */}
                    {tractor.path.length > 1 && (
                      <G>
                        {viewMode === '3D' && (
                          <Polyline
                            points={tractor.path.map(p => `${toSVG(p).x + 2},${toSVG(p).y + 2}`).join(' ')}
                            stroke="rgba(0,0,0,0.2)"
                            strokeWidth="7"
                            fill="none"
                            strokeLinecap="round"
                          />
                        )}
                        <Polyline
                          points={tractor.path.map(p => `${toSVG(p).x},${toSVG(p).y}`).join(' ')}
                          stroke="url(#pathGradient3D)"
                          strokeWidth={viewMode === '3D' ? 6 : 4}
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </G>
                    )}

                    {/* Точки A и B */}
                    {[pointA, pointB].filter(Boolean).map((point, idx) => {
                      const pos = toSVG(point);
                      return (
                        <G key={`point-${idx}`}>
                          {viewMode === '3D' && (
                            <Circle cx={pos.x + 2} cy={pos.y + 2} r="9" fill="rgba(0,0,0,0.3)" />
                          )}
                          <Circle cx={pos.x} cy={pos.y} r="8" fill="#e53935" stroke="#b71c1c" strokeWidth="2" />
                          <Circle cx={pos.x} cy={pos.y} r="3" fill="#ffebee" />
                        </G>
                      );
                    })}

                    {/* Трактор */}
                    {tractor.position && (
                      viewMode === '3D' ? (
                        <Tractor3D
                          cx={toSVG(tractor.position).x}
                          cy={toSVG(tractor.position).y}
                          rotation={tractor.bearing * (180 / Math.PI) + 90}
                          scale={scale}
                        />
                      ) : (
                        <Tractor2D
                          cx={toSVG(tractor.position).x}
                          cy={toSVG(tractor.position).y}
                          rotation={tractor.bearing * (180 / Math.PI) + 90}
                        />
                      )
                    )}
                  </Svg>
                </Animated.View>
              </RotationGestureHandler>
            </Animated.View>
          </PinchGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a237e'
  },
  mapWrapper: {
    flex: 1
  },
  svg: {
    backgroundColor: 'transparent'
  },
  emptyMap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8f5e9'
  },
  emptyMapContent: {
    alignItems: 'center'
  }
});