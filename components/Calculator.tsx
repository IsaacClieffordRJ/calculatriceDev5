import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './Button';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num: number) => {
    if (display === 'Error') {
      setDisplay(String(num));
      setExpression(String(num));
      setWaitingForOperand(false);
      return;
    }
    if (waitingForOperand) {
      setDisplay(String(num));
      setExpression(prev => prev + num);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
      setExpression(prev => (prev === '0' ? String(num) : prev + num));
    }
  };

  const inputOperation = (nextOp: string) => {
    const inputValue = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }
    setWaitingForOperand(true);
    setOperation(nextOp);
    setExpression(prev => prev + nextOp);
  };

  const calculate = (first: number, second: number, op: string) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '×': return first * second;
      case '/': return second === 0 ? NaN : first / second;
      default: return second;
    }
  };

  const performCalculation = () => {
    const inputValue = parseFloat(display);
    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(isNaN(newValue) ? 'Error' : String(newValue));
      setExpression(isNaN(newValue) ? 'Error' : String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const clearAll = () => {
    setDisplay('0');
    setExpression('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const inputDecimal = () => {
    if (waitingForOperand || display === 'Error') {
      setDisplay('0.');
      setExpression(prev => (prev === 'Error' ? '0.' : prev + '0.'));
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
      setExpression(prev => prev + '.');
    }
  };

  const backspace = () => {
    if (display === 'Error') {
      setDisplay('0');
      setExpression('0');
      return;
    }
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
      setExpression(prev => prev.slice(0, -1));
    } else {
      setDisplay('0');
      setExpression('0');
    }
  };

  const buttons = [
    ['AC', '/', '×', '⌫'],
    ['7', '8', '9', '-'],
    ['4', '5', '6', '+'],
    ['1', '2', '3', '.'],
    ['0', '='],
  ];

  const handlePress = (btn: string) => {
    if (!isNaN(Number(btn))) inputNumber(Number(btn));
    else if (btn === 'AC') clearAll();
    else if (btn === '⌫') backspace();
    else if (btn === '.') inputDecimal();
    else if (btn === '=') performCalculation();
    else inputOperation(btn);
  };

  return (
    <View style={styles.calculator}>
      <Text style={styles.display}>{expression}</Text>
      {buttons.map((row, i) => (
        <View key={i} style={styles.row}>
          {row.map((btn) => (
            <Button
              key={btn}
              title={btn}
              onPress={() => handlePress(btn)}
              type={
                btn === 'AC' ? 'clear' :
                btn === '=' ? 'equals' :
                isNaN(Number(btn)) ? 'operator' : 'number'
              }
              flex={btn === '0' || btn === '=' ? 2 : 1} // ✅ 0 and = same width
            />
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  calculator: {
    flex: 1,
    backgroundColor: '#0d1a33',
    padding: 15,
    justifyContent: 'flex-end',
  },
  display: {
    fontSize: 48,
    color: 'white',
    textAlign: 'right',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export default Calculator;
