// components/ControlPanel.js
import React from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';
import { styles } from '../styles/appStyles';

export const ControlPanel = React.memo(({ 
  status, 
  onStart, 
  onStop, 
  onPause, 
  onResume,
  onManualMove, 
  isReady 
}) => {
  const renderMainButton = () => {
    if (status === 'paused') {
      return <Button title="▶️ Продолжить" onPress={onResume} color="#28a745" />;
    } else if (status === 'working' || status === 'turning') {
      return (
        <View style={{flexDirection: 'row', gap: 5}}>
          <View style={{flex: 1}}>
            <Button title="⏸ Пауза" onPress={onPause} color="#ffc107" />
          </View>
          <View style={{flex: 1}}>
            <Button title="⏹ Стоп" onPress={onStop} color="#dc3545" />
          </View>
        </View>
      );
    } else {
      return <Button title="▶️ Старт Авто" onPress={onStart} color="#28a745" disabled={!isReady} />;
    }
  };

  const statusEmoji = {
    stopped: '⏹',
    working: '🚜',
    turning: '🔄',
    paused: '⏸'
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>🎮 Управление</Text>
      
      <View style={styles.statusBadge}>
        <Text style={styles.statusBadgeText}>
          {statusEmoji[status]} Статус: {status === 'stopped' ? 'Остановлен' : 
                                         status === 'working' ? 'Работает' :
                                         status === 'turning' ? 'Разворот' : 'Пауза'}
        </Text>
      </View>

      <View style={styles.mainControlContainer}>
        {renderMainButton()}
      </View>

      <Text style={styles.controlLabel}>Ручное управление</Text>
      <View style={styles.manualControls}>
        <TouchableOpacity style={styles.arrowButton} onPress={() => onManualMove('up')}>
          <Text style={styles.arrowText}>⬆️</Text>
        </TouchableOpacity>
        <View style={{flexDirection: 'row'}}>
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
    </View>
  );
});