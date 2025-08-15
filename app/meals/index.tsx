// app/meals/index.tsx
import { MaterialIcons } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MealsScreen() {
  // Mock data - will be replaced with actual data
  const selectedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const meals = [
    { id: '1', type: 'Breakfast', name: 'Oatmeal with Berries', calories: 320 },
    { id: '2', type: 'Lunch', name: 'Grilled Chicken Salad', calories: 450 },
    { id: '3', type: 'Dinner', name: 'Salmon with Quinoa', calories: 520 },
    { id: '4', type: 'Snack', name: 'Greek Yogurt with Nuts', calories: 200 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meal Plan</Text>
      
      {/* Date Picker */}
      <View style={styles.datePicker}>
        <TouchableOpacity style={styles.dateNavButton}>
          <MaterialIcons name="chevron-left" size={24} color="#4a90e2" />
        </TouchableOpacity>
        
        <Text style={styles.dateText}>{selectedDate}</Text>
        
        <TouchableOpacity style={styles.dateNavButton}>
          <MaterialIcons name="chevron-right" size={24} color="#4a90e2" />
        </TouchableOpacity>
      </View>

      {/* Meals List */}
      <ScrollView style={styles.mealsList}>
        {meals.map((meal) => (
          <View key={meal.id} style={styles.mealCard}>
            <View style={styles.mealHeader}>
              <Text style={styles.mealType}>{meal.type}</Text>
              <Text style={styles.mealCalories}>{meal.calories} cal</Text>
            </View>
            <Text style={styles.mealName}>{meal.name}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Generate Plan Button */}
      <TouchableOpacity style={styles.generateButton}>
        <MaterialIcons name="auto-awesome" size={20} color="white" style={styles.buttonIcon} />
        <Text style={styles.generateButtonText}>Generate Meal Plan</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a365d',
    marginBottom: 16,
  },
  datePicker: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  dateNavButton: {
    padding: 8,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  mealsList: {
    flex: 1,
    marginBottom: 16,
  },
  mealCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  mealType: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4a90e2',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  mealCalories: {
    fontSize: 14,
    color: '#718096',
  },
  mealName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#2d3748',
  },
  generateButton: {
    flexDirection: 'row',
    backgroundColor: '#3182ce',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonIcon: {
    marginRight: 8,
  },
  generateButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
