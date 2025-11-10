// components/FieldVisualization.js
import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { Svg, Line, Circle, Polyline, Path, Defs, LinearGradient, Stop } from 'react-native-svg';
import { SVG_HEIGHT, SVG_WIDTH } from '../constants';
import { styles } from '../styles/appStyles';

const TractorIcon = React.memo(({ cx, cy, rotation }) => (
  <Path
    d="M-8,-5 L8,-5 L8,5 L5,8 L-5,8 L-8,5 Z M-6,-8 L-3,-8 L-3,-5 L-6,-5 Z M3,-8 L6,-8 L6,-5 L3,-5 Z"
    fill="url(#tractorGradient)"
    stroke="black"
    strokeWidth="1.5"
    origin={`${cx}, ${cy}`}
    transform={`translate(${cx}, ${cy}) rotate(${rotation})`}
  />
));

export const FieldVisualization = React.memo(({ pointA, pointB, lines, tractor }) => {
  const { toSVG, allPoints } = useMemo(() => {
    if (!pointA) return { toSVG: null, allPoints: [] };

    const pts = [pointA, ...(pointB ? [pointB] : []), ...lines.flatMap(l => [l.start, l.end])];
    const minLat = Math.min(...pts.map(p => p.latitude));
    const maxLat = Math.max(...pts.map(p => p.latitude));
    const minLon = Math.min(...pts.map(p => p.longitude));
    const maxLon = Math.max(...pts.map(p => p.longitude));
    
    const latRange = maxLat - minLat || 0.001;
    const lonRange = maxLon - minLon || 0.001;
    const padding = 20;

    const converter = (coord) => ({
      x: ((coord.longitude - minLon) / lonRange) * (SVG_WIDTH - 2 * padding) + padding,
      y: ((maxLat - coord.latitude) / latRange) * (SVG_HEIGHT - 2 * padding) + padding
    });

    return { toSVG: converter, allPoints: pts };
  }, [pointA, pointB, lines]);

  if (!pointA || !toSVG) {
    return (
      <View style={styles.emptyField}>
        <Text style={styles.emptyText}>🌾 Поле не настроено</Text>
        <Text style={styles.emptySubtext}>Нажмите "🎮 Демо-поле" для быстрого старта</Text>
      </View>
    );
  }

  return (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>🗺 Карта поля</Text>
      <Svg height={SVG_HEIGHT} width={SVG_WIDTH} style={styles.svg}>
        <Defs>
          <LinearGradient id="tractorGradient" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor="#ff9800" stopOpacity="1" />
            <Stop offset="1" stopColor="#ff5722" stopOpacity="1" />
          </LinearGradient>
          <LinearGradient id="pathGradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#4caf50" stopOpacity="0.8" />
            <Stop offset="1" stopColor="#8bc34a" stopOpacity="0.8" />
          </LinearGradient>
        </Defs>

        {/* Путь трактора */}
        {tractor.path.length > 1 && (
          <Polyline
            points={tractor.path.map(p => `${toSVG(p).x},${toSVG(p).y}`).join(' ')}
            stroke="url(#pathGradient)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Параллельные линии */}
        {lines.map((line, index) => {
          const isActive = index === tractor.currentLineIndex && tractor.status !== 'stopped';
          return (
            <Line
              key={`line-${index}`}
              x1={toSVG(line.start).x} y1={toSVG(line.start).y}
              x2={toSVG(line.end).x} y2={toSVG(line.end).y}
              stroke={isActive ? '#2196f3' : 'rgba(33, 150, 243, 0.3)'}
              strokeWidth={isActive ? 3 : 1.5}
              strokeDasharray={isActive ? null : "5, 5"}
            />
          );
        })}

        {/* Линия A-B */}
        {pointB && (
          <Line
            x1={toSVG(pointA).x} y1={toSVG(pointA).y}
            x2={toSVG(pointB).x} y2={toSVG(pointB).y}
            stroke="#f44336" strokeWidth="2.5"
          />
        )}

        {/* Точки A и B */}
        <Circle cx={toSVG(pointA).x} cy={toSVG(pointA).y} r="6" fill="#f44336" />
        {pointB && <Circle cx={toSVG(pointB).x} cy={toSVG(pointB).y} r="6" fill="#f44336" />}

        {/* Трактор */}
        {tractor.position && (
          <TractorIcon
            cx={toSVG(tractor.position).x}
            cy={toSVG(tractor.position).y}
            rotation={tractor.bearing * (180 / Math.PI) + 90}
          />
        )}
      </Svg>
    </View>
  );
});