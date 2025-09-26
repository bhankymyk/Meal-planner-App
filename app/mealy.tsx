import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import Header from "@/components/Header";
import MealList from "@/components/MealList";

export default function MealyScreen() {
  const [mealData, setMealData] = useState<any>(null);
  const [calories, setCalories] = useState("");
  const [loading, setLoading] = useState(false);

  async function getMealData() {
    try {
      setLoading(true);
      const response = await fetch(
        `https://api.spoonacular.com/mealplanner/generate?apiKey=600c1c546f094df4b60cd6aca43ead55&timeFrame=day&targetCalories=${calories}`
      );
      const data = await response.json();
      setMealData(data);
    } catch (error) {
      console.log("Error fetching meal data", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      <Header />

      {/* Input and Button */}
      <View style={{ padding: 20 }}>
        <TextInput
          value={calories}
          onChangeText={setCalories}
          keyboardType="numeric"
          placeholder="Calories e.g: 400"
          style={{
            borderWidth: 1,
            borderColor: "#ccc",
            borderRadius: 8,
            padding: 12,
            marginBottom: 12,
          }}
        />

        <TouchableOpacity
          onPress={getMealData}
          style={{
            backgroundColor: "#28a745",
            paddingVertical: 14,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
            Get daily meal plans
          </Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#28a745" />}

      {mealData && <MealList mealData={mealData} />}
    </ScrollView>
  );
}
