// components/Statistics.js
import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/appStyles';

export const Statistics = React.memo(({ stats, formatTime, progress, totalLines }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>📊 Статистика</Text>
    <View style={styles.statsGrid}>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>⏱ Время работы</Text>
        <Text style={styles.statValue}>{formatTime(stats.workingTime)}</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>📏 Пройдено</Text>
        <Text style={styles.statValue}>{stats.totalDistance.toFixed(1)} м</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>🌾 Обработано</Text>
        <Text style={styles.statValue}>{stats.totalArea.toFixed(3)} га</Text>
      </View>
      <View style={styles.statItem}>
        <Text style={styles.statLabel}>📈 Прогресс</Text>
        <Text style={styles.statValue}>{progress}%</Text>
      </View>
    </View>
    {progress > 0 && (
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress}%` }]} />
      </View>
    )}
  </View>
));