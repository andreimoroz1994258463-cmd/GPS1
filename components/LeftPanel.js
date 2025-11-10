// components/LeftPanel.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';

export const LeftPanel = ({ 
  onSetPointA, 
  onSetPointB, 
  onGenerateLines, 
  onSetupDemo,
  onShowSettings,
  hasPoints
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.panel}>
      <TouchableOpacity 
        style={styles.toggleButton}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.toggleIcon}>{expanded ? '◀' : '▶'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.expandedContent}>
          <TouchableOpacity style={styles.iconButton} onPress={onSetPointA}>
            <Text style={styles.iconText}>📍</Text>
            <Text style={styles.iconLabel}>Точка A</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={onSetPointB}>
            <Text style={styles.iconText}>📍</Text>
            <Text style={styles.iconLabel}>Точка B</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.iconButton} onPress={onSetupDemo}>
            <Text style={styles.iconText}>🎮</Text>
            <Text style={styles.iconLabel}>Демо</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.iconButton, !hasPoints && styles.iconButtonDisabled]} 
            onPress={onGenerateLines}
            disabled={!hasPoints}
          >
            <Text style={styles.iconText}>📐</Text>
            <Text style={styles.iconLabel}>Линии</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.iconButton} onPress={onShowSettings}>
            <Text style={styles.iconText}>⚙️</Text>
            <Text style={styles.iconLabel}>Настройки</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  panel: {
    position: 'absolute',
    left: 0,
    top: '20%',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    paddingVertical: 10,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 2, height: 0 }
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
    paddingBottom: 10
  },
  iconButton: {
    alignItems: 'center',
    padding: 12,
    marginVertical: 5,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    minWidth: 80
  },
  iconButtonDisabled: {
    opacity: 0.4
  },
  iconText: {
    fontSize: 28,
    marginBottom: 4
  },
  iconLabel: {
    fontSize: 11,
    color: '#424242',
    fontWeight: '600'
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 8
  }
});