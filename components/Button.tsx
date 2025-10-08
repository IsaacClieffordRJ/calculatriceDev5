import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface ButtonProps {
  title: string;
  onPress: () => void;
  type?: 'number' | 'operator' | 'clear' | 'equals';
  flex?: number; // for 0 button spanning two columns
}

const Button: React.FC<ButtonProps> = ({ title, onPress, type = 'number', flex = 1 }) => {
  const backgroundColors: Record<string, string> = {
    number: '#223a5e',
    operator: '#e74c3c',
    clear: '#f39c12',
    equals: '#27ae60',
  };

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: backgroundColors[type], flex }]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    margin: 5,
    borderRadius: 15,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 24,
    fontWeight: '600',
  },
});

export default Button;
