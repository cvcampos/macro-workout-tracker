import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, Text, View, ScrollView, Button } from 'react-native';

import { todayString, buildDateRange } from './utils/dates';
import DateStrip from './components/DateStrip';
import MealForm from './components/MealForm';
import MealCard from './components/MealCard';

const STORAGE_KEY = '@macro_tracker_meals_by_date';
const DAYS_TO_SHOW = 14;

export default function App() {
  const [selectedDate, setSelectedDate] = useState(todayString());
  const [mealsByDate, setMealsByDate] = useState({});
  const [view, setView] = useState('log'); // 'log', 'addMeal', or 'editMeal'
  const [editingMeal, setEditingMeal] = useState(null);

  const dateRange = buildDateRange(DAYS_TO_SHOW);

  useEffect(() => {
    loadMeals();
  }, []);

  const loadMeals = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        setMealsByDate(JSON.parse(saved));
      }
    } catch (error) {
      console.error('Failed to load meals:', error);
    }
  };

  useEffect(() => {
    saveMeals();
  }, [mealsByDate]);

  const saveMeals = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(mealsByDate));
    } catch (error) {
      console.error('Failed to save meals:', error);
    }
  };

  const currentMeals = mealsByDate[selectedDate] || [];

  const addMeal = (newMeal) => {
    setMealsByDate({
      ...mealsByDate,
      [selectedDate]: [...currentMeals, newMeal],
    });
    setView('log');
  };

  const updateMeal = (updatedMeal) => {
    setMealsByDate({
      ...mealsByDate,
      [selectedDate]: currentMeals.map((meal) =>
        meal.id === updatedMeal.id ? updatedMeal : meal
      ),
    });
    setEditingMeal(null);
    setView('log');
  };

  const removeMeal = (mealId) => {
    setMealsByDate({
      ...mealsByDate,
      [selectedDate]: currentMeals.filter((meal) => meal.id !== mealId),
    });
    setEditingMeal(null);
    setView('log');
  };

  const openEditMeal = (meal) => {
    setEditingMeal(meal);
    setView('editMeal');
  };

  const totals = currentMeals.reduce(
    (acc, meal) => {
      meal.foods.forEach((food) => {
        acc.cals += food.cals;
        acc.protein += food.protein;
        acc.carbs += food.carbs;
        acc.fat += food.fat;
      });
      return acc;
    },
    { cals: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const isToday = selectedDate === todayString();

  if (view === 'addMeal') {
    return <MealForm onSaveMeal={addMeal} onCancel={() => setView('log')} />;
  }

  if (view === 'editMeal') {
    return (
      <MealForm
        initialMeal={editingMeal}
        onSaveMeal={updateMeal}
        onCancel={() => {
          setEditingMeal(null);
          setView('log');
        }}
        onDeleteMeal={removeMeal}
      />
    );
  }

  return (
    <View style={styles.outer}>
      <DateStrip
        dateRange={dateRange}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />

      <ScrollView style={styles.container}>
        <Text style={styles.title}>{isToday ? 'Today' : selectedDate}</Text>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryTotal}>{totals.cals} cal</Text>
          <View style={styles.macroRow}>
            <Text style={styles.macroText}>P: {totals.protein}g</Text>
            <Text style={styles.macroText}>C: {totals.carbs}g</Text>
            <Text style={styles.macroText}>F: {totals.fat}g</Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>Log Food</Text>
        <Button title="+ Add a Meal" onPress={() => setView('addMeal')} />

        <Text style={[styles.sectionLabel, { marginTop: 24 }]}>
          {isToday ? "Today's Log" : 'Log'}
        </Text>
        {currentMeals.length === 0 ? (
          <Text style={styles.emptyText}>No meals logged yet — tap "+ Add Meal" above.</Text>
        ) : (
          currentMeals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              onRemoveMeal={removeMeal}
              onEditMeal={openEditMeal}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 60,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  summaryBox: {
    backgroundColor: '#f2f2f7',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  summaryTotal: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  macroRow: {
    flexDirection: 'row',
    marginTop: 8,
    gap: 16,
  },
  macroText: {
    fontSize: 15,
    color: '#555',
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
  emptyText: {
    color: '#aaa',
    fontStyle: 'italic',
    paddingVertical: 20,
    textAlign: 'center',
  },
});
