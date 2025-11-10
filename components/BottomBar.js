// components/BottomBar.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export const BottomBar = ({ 
  message, 
  onClear, 
  onResetView,
  scale,
  rotation 
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Text style={styles.messageText} numberOfLines={1}>💬 {message}</Text>
      </View>
      
      <View style={styles.rightSection}>
        <View style={styles.infoChip}>
          <Text style={styles.chipText}>🔍 {scale.toFixed(1)}x</Text>
        </View>
        <View style={styles.infoChip}>
          <Text style={styles.chipText}>🔄 {Math.round((rotation * 180) / Math.PI)}°</Text>
        </View>
        
        <TouchableOpacity style={styles.resetButton} onPress={onResetView}>
          <Text style={styles.resetText}>↺</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.clearButton} onPress={onClear}>
          <Text style={styles.clearText}>🧹</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: 'rgba(44, 62, 80, 0.95)',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderTopWidth: 3,
    borderTopColor: '#4caf50',
    elevation: 10
  },
  leftSection: {
    flex: 1,
    justifyContent: 'center'
  },
  messageText: {
    color: 'white',
    fontSize: 13,
    fontWeight: '500'
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  infoChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12
  },
  chipText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600'
  },
  resetButton: {
    backgroundColor: '#2196f3',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  resetText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold'
  },
  clearButton: {
    backgroundColor: '#f44336',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center'
  },
  clearText: {
    fontSize: 16
  }
});