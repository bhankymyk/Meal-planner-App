import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Meal from "./Meal";

type MealListProps = {
  mealData: {
    nutrients: {
      calories: number;
      carbohydrates: number;
      fat: number;
      protein: number;
    };
    meals: any[];
  };
};

export default function MealList({ mealData }: MealListProps) {
  const { nutrients } = mealData;

  return (
    <View style={{ marginTop: 20, marginBottom: 20, paddingHorizontal: 10 }}>
      <View style={{ marginBottom: 20 }}>
        <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10, marginLeft:20,  }}>
          Macros
        </Text>
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-around",
          }}
        >
          <Text style={styles.macro}>Calories: {nutrients.calories.toFixed(0)}</Text>
          <Text style={styles.macro}>
            Carbs: {nutrients.carbohydrates.toFixed(0)}
          </Text>
          <Text style={styles.macro}>Fat: {nutrients.fat.toFixed(0)}</Text>
          <Text style={styles.macro}>Protein: {nutrients.protein.toFixed(0)}</Text>
        </View>
      </View>

      <View>
        {mealData.meals.map((meal) => (
          <Meal key={meal.id} meal={meal} />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  macro: {
    fontSize: 16,
    marginBottom: 8,
    color: "#444",
  },
});
