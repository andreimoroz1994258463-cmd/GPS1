// components/SettingsModal.js
import React, { useState, useEffect } from 'react';
import { View, Text, Modal, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SPEEDS } from '../constants';

export const SettingsModal = ({ visible, initialWidth, initialSpeed, onClose, onSave }) => {
  const [width, setWidth] = useState(initialWidth);
  const [selectedSpeed, setSelectedSpeed] = useState(initialSpeed);

  useEffect(() => {
    if (visible) {
      setWidth(initialWidth);
      setSelectedSpeed(initialSpeed);
    }
  }, [visible, initialWidth, initialSpeed]);

  const speedOptions = [
    { key: 'SLOW', label: '🐢 Медленно', value: SPEEDS.SLOW },
    { key: 'NORMAL', label: '🚜 Нормально', value: SPEEDS.NORMAL },
    { key: 'FAST', label: '🏎 Быстро', value: SPEEDS.FAST }
  ];

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>⚙️ Настройки</Text>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Ширина захвата (м):</Text>
              <TextInput
                style={styles.input}
                value={width}
                onChangeText={setWidth}
                keyboardType="numeric"
                placeholder="6"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Скорость трактора:</Text>
              {speedOptions.map(option => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.speedOption,
                    selectedSpeed === option.key && styles.speedOptionSelected
                  ]}
                  onPress={() => setSelectedSpeed(option.key)}
                >
                  <Text style={[
                    styles.speedOptionText,
                    selectedSpeed === option.key && styles.speedOptionTextSelected
                  ]}>
                    {option.label} ({option.value} м/с)
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoTitle}>💡 Управление картой:</Text>
              <Text style={styles.infoText}>• 2 пальца - вращение</Text>
              <Text style={styles.infoText}>• Щипок - масштаб</Text>
              <Text style={styles.infoText}>• Свайп - перемещение</Text>
            </View>
          </ScrollView>

          <View style={styles.modalButtonContainer}>
            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={onClose}>
              <Text style={styles.buttonText}>Отмена</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.modalButton, styles.saveButton]} onPress={() => onSave(width, selectedSpeed)}>
              <Text style={[styles.buttonText, styles.saveButtonText]}>Сохранить</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)'
  },
  modalView: {
    width: '85%',
    maxHeight: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    elevation: 10
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2c3e50'
  },
  inputGroup: {
    marginBottom: 20
  },
  inputLabel: {
    fontSize: 16,
    color: '#34495e',
    marginBottom: 8,
    fontWeight: '600'
  },
  input: {
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 18,
    backgroundColor: '#ecf0f1'
  },
  speedOption: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#dee2e6',
    marginVertical: 5,
    backgroundColor: '#fff'
  },
  speedOptionSelected: {
    borderColor: '#4caf50',
    backgroundColor: '#e8f5e9'
  },
  speedOptionText: {
    fontSize: 15,
    color: '#495057',
    textAlign: 'center',
    fontWeight: '500'
  },
  speedOptionTextSelected: {
    fontWeight: 'bold',
    color: '#2e7d32'
  },
  infoBox: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    borderRadius: 10,
    marginTop: 10
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 8
  },
  infoText: {
    fontSize: 13,
    color: '#1565c0',
    marginVertical: 2
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 10
  },
  modalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  cancelButton: {
    backgroundColor: '#95a5a6'
  },
  saveButton: {
    backgroundColor: '#4caf50'
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  saveButtonText: {
    color: 'white'
  }
});