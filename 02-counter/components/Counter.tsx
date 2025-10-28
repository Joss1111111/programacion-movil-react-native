import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => prev - 1);
  const reset = () => setCount(0);

  const getCounterColor = () => {
    if (count > 0) return styles.positive;
    if (count < 0) return styles.negative;
    return styles.neutral;
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Contador</Text>

      <Text style={[styles.counterText, getCounterColor()]}>{count}</Text>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          style={[styles.button, styles.decrementButton]}
          onPress={decrement}
        >
          <Text style={styles.buttonText}>-1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.incrementButton]}
          onPress={increment}
        >
          <Text style={styles.buttonText}>+1</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={reset}
      >
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 300,
    backgroundColor: 'white',
    padding: 32,
    alignItems: 'center',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 30,
  },
  counterText: {
    fontSize: 72,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  positive: { color: '#10B981' },
  negative: { color: '#EF4444' },
  neutral: { color: '#000' },  
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  button: {
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 100,
  },
  incrementButton: { backgroundColor: '#10B981' },
  decrementButton: { backgroundColor: '#EF4444' },
  resetButton: { backgroundColor: '#6B7280', width: '100%' },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
