// components/FieldSetup.js
import React from 'react';
import { View, Text, Button } from 'react-native';
import { styles } from '../styles/appStyles';

const formatCoords = (p) => p ? `${p.latitude.toFixed(4)}, ${p.longitude.toFixed(4)}` : 'нет';

export const FieldSetup = ({ pointA, pointB, onSetA, onSetB, onGenerateLines, onClear, onSetupDemo, onShowSettings }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>Настройка поля</Text>
    <View style={styles.buttonGrid}>
      <View style={styles.gridButton}><Button title="🎯 Установить A" onPress={onSetA} /></View>
      <View style={styles.gridButton}><Button title="🎯 Установить B" onPress={onSetB} /></View>
      <View style={styles.gridButton}><Button title="🎮 Демо-поле" onPress={onSetupDemo} color="#ffc107" /></View>
      <View style={styles.gridButton}><Button title="⚙️ Настройки" onPress={onShowSettings} color="#6c757d" /></View>
    </View>
    <Text style={styles.pointInfo}>Точка A: {formatCoords(pointA)}</Text>
    <Text style={styles.pointInfo}>Точка B: {formatCoords(pointB)}</Text>
    <View style={styles.fullWidthButton}>
      <Button title="📐 Построить линии" onPress={onGenerateLines} disabled={!pointA || !pointB} />
    </View>
    <View style={styles.fullWidthButton}>
      <Button title="🧹 Очистить все" onPress={onClear} color="#dc3545" />
    </View>
  </View>
);