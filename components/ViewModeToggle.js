// components/ViewModeToggle.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

export const ViewModeToggle = ({ mode, onToggle }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.button, mode === '2D' && styles.activeButton]}
        onPress={() => onToggle('2D')}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, mode === '2D' && styles.activeText]}>📐 2D</Text>
      </TouchableOpacity>
      
      <View style={styles.divider} />
      
      <TouchableOpacity 
        style={[styles.button, mode === '3D' && styles.activeButton]}
        onPress={() => onToggle('3D')}
        activeOpacity={0.7}
      >
        <Text style={[styles.buttonText, mode === '3D' && styles.activeText]}>🎮 3D</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 15,
    right: 15,
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 4,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    zIndex: 200
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center'
  },
  activeButton: {
    backgroundColor: '#2196f3',
    elevation: 3
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666'
  },
  activeText: {
    color: 'white'
  },
  divider: {
    width: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 4
  }
});