import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function MealCard({ meal, onRemoveMeal, onEditMeal }) {
  const mealTotal = meal.foods.reduce((sum, f) => sum + f.cals, 0);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onEditMeal(meal)} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.mealName}>{meal.name}</Text>
        <View style={styles.headerRight}>
          <Text style={styles.mealTotal}>{mealTotal} cal</Text>
          <TouchableOpacity onPress={() => onRemoveMeal(meal.id)} hitSlop={8}>
            <Text style={styles.removeBtn}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
      {meal.foods.map((food) => (
        <Text key={food.id} style={styles.foodLine}>
          {food.name} — {food.cals} cal · P{food.protein} C{food.carbs} F{food.fat}
        </Text>
      ))}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9fb',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mealTotal: {
    fontSize: 14,
    color: '#555',
    fontWeight: '600',
  },
  removeBtn: {
    fontSize: 16,
    color: '#ccc',
    paddingHorizontal: 4,
  },
  foodLine: {
    fontSize: 13,
    color: '#555',
    marginTop: 2,
  },
});