import { useState } from 'react';
import { View, Text, TextInput, Button, ScrollView, StyleSheet } from 'react-native';
import FoodComponentForm from './FoodComponentForm';

export default function MealForm({ initialMeal, onSaveMeal, onCancel, onDeleteMeal }) {
  const [mealName, setMealName] = useState(initialMeal ? initialMeal.name : '');
  const [foods, setFoods] = useState(initialMeal ? initialMeal.foods : []);

  const isEditing = !!initialMeal;

  const addFood = (food) => {
    setFoods([...foods, food]);
  };

  const removeFood = (id) => {
    setFoods(foods.filter((f) => f.id !== id));
  };

  const handleSave = () => {
    if (mealName.trim() === '' || foods.length === 0) return;

    onSaveMeal({
      id: isEditing ? initialMeal.id : Date.now().toString(),
      name: mealName,
      foods,
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{isEditing ? 'Edit Meal' : 'Add Meal'}</Text>

      <TextInput
        style={styles.mealNameInput}
        placeholder="Meal name (e.g. Breakfast)"
        value={mealName}
        onChangeText={setMealName}
      />

      <Text style={styles.sectionLabel}>Add Food Components</Text>
      <FoodComponentForm onAddFood={addFood} />

      {foods.length > 0 && (
        <>
          <Text style={styles.sectionLabel}>Foods in This Meal</Text>
          {foods.map((food) => (
            <View key={food.id} style={styles.foodRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodDetail}>
                  {food.cals} cal · P{food.protein} C{food.carbs} F{food.fat}
                </Text>
              </View>
              <Text style={styles.removeBtn} onPress={() => removeFood(food.id)}>
                ✕
              </Text>
            </View>
          ))}
        </>
      )}

      <View style={styles.buttonRow}>
        <Button title="Cancel" color="#888" onPress={onCancel} />
        <Button title={isEditing ? 'Save Changes' : 'Save Meal'} onPress={handleSave} />
      </View>

      {isEditing && (
        <View style={styles.deleteMealRow}>
          <Button
            title="Delete Entire Meal"
            color="#d33"
            onPress={() => onDeleteMeal(initialMeal.id)}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  mealNameInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 18,
    fontWeight: '600',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    textTransform: 'uppercase',
    marginBottom: 8,
    marginTop: 12,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  foodName: {
    fontSize: 15,
    fontWeight: '500',
  },
  foodDetail: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  removeBtn: {
    fontSize: 16,
    color: '#ccc',
    paddingHorizontal: 8,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },
  deleteMealRow: {
    marginTop: 16,
    marginBottom: 40,
  },
});