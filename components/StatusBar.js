// components/StatusBar.js
import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/appStyles';

export const StatusBar = ({ message }) => (
  <View style={styles.statusBar}>
    <Text style={styles.statusText}>{message}</Text>
  </View>
);