// components/EventLog.js
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { styles } from '../styles/appStyles';

const EVENT_ICONS = {
  start: '▶️',
  stop: '⏹',
  pause: '⏸',
  resume: '▶️',
  complete: '✅',
  line_change: '🔄',
  error: '❌'
};

export const EventLog = React.memo(({ events }) => {
  if (events.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>📝 Лог событий</Text>
      <ScrollView style={styles.logContainer} nestedScrollEnabled>
        {events.slice(0, 10).map(event => (
          <View key={event.id} style={styles.logItem}>
            <Text style={styles.logIcon}>{EVENT_ICONS[event.type] || '•'}</Text>
            <View style={styles.logContent}>
              <Text style={styles.logMessage}>{event.message}</Text>
              <Text style={styles.logTime}>{event.timestamp}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
});