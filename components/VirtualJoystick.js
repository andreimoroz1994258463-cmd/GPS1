// components/VirtualJoystick.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';

export const VirtualJoystick = ({ 
  onAngleChange, 
  onSpeedChange,
  angle = 0,
  speed = 0,
  visible = true 
}) => {
  if (!visible) return null;

  return (
    <>
      {/* Компактный вертикальный слайдер (скорость) - СПРАВА */}
      <View style={styles.verticalContainer}>
        <View style={styles.verticalSliderWrapper}>
          <Text style={styles.speedLabel}>🚀</Text>
          <Text style={styles.speedValue}>{speed > 0 ? '+' : ''}{speed.toFixed(0)}</Text>
          
          <View style={styles.sliderRotatedWrapper}>
            <Slider
              style={styles.verticalSlider}
              minimumValue={-100}
              maximumValue={100}
              value={speed}
              onValueChange={onSpeedChange}
              minimumTrackTintColor="#4caf50"
              maximumTrackTintColor="#e0e0e0"
              thumbTintColor="#2e7d32"
              step={5}
            />
          </View>
          
          <View style={styles.speedMarkers}>
            <Text style={styles.markerText}>+100</Text>
            <Text style={styles.markerText}>0</Text>
            <Text style={styles.markerText}>-100</Text>
          </View>
        </View>
      </View>

      {/* Компактный горизонтальный слайдер (угол) - СЛЕВА ВНИЗУ */}
      <View style={styles.horizontalContainer}>
        <View style={styles.horizontalSliderWrapper}>
          <View style={styles.angleHeader}>
            <Text style={styles.angleLabel}>🧭</Text>
            <Text style={styles.angleValue}>{angle.toFixed(0)}°</Text>
          </View>
          
          <Slider
            style={styles.horizontalSlider}
            minimumValue={-180}
            maximumValue={180}
            value={angle}
            onValueChange={onAngleChange}
            minimumTrackTintColor="#2196f3"
            maximumTrackTintColor="#e0e0e0"
            thumbTintColor="#1565c0"
            step={5}
          />
          
          <View style={styles.angleMarkers}>
            <Text style={styles.markerSmall}>◀ -180°</Text>
            <Text style={styles.markerSmall}>0°</Text>
            <Text style={styles.markerSmall}>180° ▶</Text>
          </View>
        </View>
      </View>

      {/* Компактный индикатор состояния */}
      <View style={styles.statusIndicator}>
        <View style={styles.statusIcon}>
          <Text style={styles.statusEmoji}>
            {speed === 0 ? '⏸' : speed > 0 ? '▲' : '▼'}
          </Text>
        </View>
        <View style={styles.statusDirection}>
          <Text style={styles.directionEmoji}>
            {angle === 0 ? '⬆️' : 
             angle > 0 && angle <= 90 ? '↗️' : 
             angle > 90 ? '➡️' : 
             angle < 0 && angle >= -90 ? '↖️' : '⬅️'}
          </Text>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  // Вертикальный слайдер (скорость) - КОМПАКТНЫЙ
  verticalContainer: {
    position: 'absolute',
    right: 10,
    top: '30%',
    zIndex: 150
  },
  verticalSliderWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 10,
    alignItems: 'center',
    width: 60,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }
  },
  speedLabel: {
    fontSize: 20,
    marginBottom: 3
  },
  speedValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8
  },
  sliderRotatedWrapper: {
    width: 150,
    height: 30,
    transform: [{ rotate: '-90deg' }],
    marginVertical: 55
  },
  verticalSlider: {
    width: 150,
    height: 30
  },
  speedMarkers: {
    alignItems: 'center',
    gap: 30
  },
  markerText: {
    fontSize: 9,
    color: '#666',
    fontWeight: '600'
  },

  // Горизонтальный слайдер (угол) - КОМПАКТНЫЙ
  horizontalContainer: {
    position: 'absolute',
    bottom: 70,
    left: 10,
    right: 80,
    zIndex: 150
  },
  horizontalSliderWrapper: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 12,
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 }
  },
  angleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5
  },
  angleLabel: {
    fontSize: 18,
    marginRight: 5
  },
  angleValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  horizontalSlider: {
    width: '100%',
    height: 30
  },
  angleMarkers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 3
  },
  markerSmall: {
    fontSize: 9,
    color: '#666',
    fontWeight: '500'
  },

  // Компактный индикатор состояния
  statusIndicator: {
    position: 'absolute',
    top: 15,
    left: 15,
    flexDirection: 'row',
    gap: 8,
    zIndex: 150
  },
  statusIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  statusEmoji: {
    fontSize: 24
  },
  statusDirection: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5
  },
  directionEmoji: {
    fontSize: 24
  }
});