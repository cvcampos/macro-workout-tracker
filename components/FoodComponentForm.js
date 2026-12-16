//This is for adding components to a meal!
import { useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

export default function FoodComponentForm({ onAddFood }) {
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const handleAdd = () => {
    if (name.trim() === '' || calories.trim() === '') return;

    onAddFood({
      id: Date.now().toString(),
      name,
      cals: parseInt(calories, 10) || 0,
      protein: parseInt(protein, 10) || 0,
      carbs: parseInt(carbs, 10) || 0,
      fat: parseInt(fat, 10) || 0,
    });

    setName('');
    setCalories('');
    setProtein('');
    setCarbs('');
    setFat('');
  };

  return (
    <View>
      <TextInput
        style={styles.input}
        placeholder="Food name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Calories"
        value={calories}
        onChangeText={setCalories}
        keyboardType="numeric"
      />
      <View style={styles.macroInputRow}>
        <TextInput
          style={styles.macroInput}
          placeholder="Protein (g)"
          value={protein}
          onChangeText={setProtein}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.macroInput}
          placeholder="Carbs (g)"
          value={carbs}
          onChangeText={setCarbs}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.macroInput}
          placeholder="Fat (g)"
          value={fat}
          onChangeText={setFat}
          keyboardType="numeric"
        />
      </View>
      <Button title="Add Food to Meal" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  macroInputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  macroInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 14,
  },
});