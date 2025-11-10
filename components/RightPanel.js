// components/RightPanel.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const RightPanel = ({ 
  tractor,
  onStart,
  onStop,
  onPause,
  onResume,
  onManualMove,
  isReady,
  stats,
  formatTime
}) => {
  const [expanded, setExpanded] = useState(false);

  const renderMainButton = () => {
    if (tractor.status === 'paused') {
      return (
        <TouchableOpacity style={[styles.iconButton, styles.resumeButton]} onPress={onResume}>
          <Text style={styles.iconText}>▶️</Text>
          <Text style={styles.iconLabel}>Продолжить</Text>
        </TouchableOpacity>
      );
    } else if (tractor.status === 'working' || tractor.status === 'turning') {
      return (
        <>
          <TouchableOpacity style={[styles.iconButton, styles.pauseButton]} onPress={onPause}>
            <Text style={styles.iconText}>⏸</Text>
            <Text style={styles.iconLabel}>Пауза</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.iconButton, styles.stopButton]} onPress={onStop}>
            <Text style={styles.iconText}>⏹</Text>
            <Text style={styles.iconLabel}>Стоп</Text>
          </TouchableOpacity>
        </>
      );
    } else {
      return (
        <TouchableOpacity 
          style={[styles.iconButton, styles.startButton, !isReady && styles.iconButtonDisabled]} 
          onPress={onStart}
          disabled={!isReady}
        >
          <Text style={styles.iconText}>▶️</Text>
          <Text style={styles.iconLabel}>Старт</Text>
        </TouchableOpacity>
      );
    }
  };

  return (
    <View style={styles.panel}>
      <TouchableOpacity 
        style={styles.toggleButton}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.toggleIcon}>{expanded ? '▶' : '◀'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.expandedContent}>
          {/* Статус */}
          <View style={styles.statusBox}>
            <Text style={styles.statusEmoji}>
              {tractor.status === 'stopped' ? '⏹' :
               tractor.status === 'working' ? '🚜' :
               tractor.status === 'turning' ? '🔄' : '⏸'}
            </Text>
            <Text style={styles.statusText}>
              {tractor.status === 'stopped' ? 'Стоп' :
               tractor.status === 'working' ? 'Работа' :
               tractor.status === 'turning' ? 'Поворот' : 'Пауза'}
            </Text>
          </View>

          {/* Управление */}
          {renderMainButton()}

          <View style={styles.divider} />

          {/* Ручное управление */}
          <Text style={styles.sectionTitle}>Ручное</Text>
          <View style={styles.manualControls}>
            <TouchableOpacity style={styles.arrowButton} onPress={() => onManualMove('up')}>
              <Text style={styles.arrowText}>⬆️</Text>
            </TouchableOpacity>
            <View style={styles.arrowRow}>
              <TouchableOpacity style={styles.arrowButton} onPress={() => onManualMove('left')}>
                <Text style={styles.arrowText}>⬅️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.arrowButton} onPress={() => onManualMove('right')}>
                <Text style={styles.arrowText}>➡️</Text>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.arrowButton} onPress={() => onManualMove('down')}>
              <Text style={styles.arrowText}>⬇️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* Мини-статистика */}
          <View style={styles.miniStats}>
            <Text style={styles.statLine}>⏱ {formatTime(stats.workingTime)}</Text>
            <Text style={styles.statLine}>📏 {stats.totalDistance.toFixed(0)}м</Text>
            <Text style={styles.statLine}>🌾 {stats.totalArea.toFixed(2)}га</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    right: 0,
    top: '15%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    paddingVertical: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: -2, height: 0 }
  },
  toggleButton: {
    padding: 15,
    alignItems: 'center'
  },
  toggleIcon: {
    fontSize: 20,
    color: '#1976d2'
  },
  expandedContent: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    minWidth: 100
  },
  statusBox: {
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    marginBottom: 10
  },
  statusEmoji: {
    fontSize: 32,
    marginBottom: 4
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1976d2'
  },
  iconButton: {
    alignItems: 'center',
    padding: 12,
    marginVertical: 4,
    borderRadius: 12,
    backgroundColor: '#f5f5f5'
  },
  iconButtonDisabled: {
    opacity: 0.4
  },
  startButton: {
    backgroundColor: '#e8f5e9'
  },
  pauseButton: {
    backgroundColor: '#fff8e1'
  },
  stopButton: {
    backgroundColor: '#ffebee'
  },
  resumeButton: {
    backgroundColor: '#e8f5e9'
  },
  iconText: {
    fontSize: 24,
    marginBottom: 4
  },
  iconLabel: {
    fontSize: 10,
    color: '#424242',
    fontWeight: '600'
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 10
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
    marginBottom: 8
  },
  manualControls: {
    alignItems: 'center'
  },
  arrowRow: {
    flexDirection: 'row',
    gap: 5
  },
  arrowButton: {
    backgroundColor: '#eceff1',
    padding: 8,
    borderRadius: 8,
    margin: 2,
    minWidth: 40,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },
  arrowText: {
    fontSize: 18
  },
  miniStats: {
    alignItems: 'center',
    gap: 4
  },
  statLine: {
    fontSize: 11,
    color: '#424242',
    fontWeight: '500'
  }
});