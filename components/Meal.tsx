import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, Linking, ActivityIndicator } from "react-native";
import { Image } from "expo-image";

type MealProps = {
  meal: {
    id: number;
    title: string;
    readyInMinutes: number;
    servings: number;
    sourceUrl: string;
  };
};

export default function Meal({ meal }: MealProps) {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchImage() {
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${meal.id}/information?apiKey=600c1c546f094df4b60cd6aca43ead55&includeNutrition=false`
        );
        const data = await response.json();
        setImageUrl(data.image);
      } catch (err) {
        console.log("Error fetching meal image", err);
      } finally {
        setLoading(false);
      }
    }

    fetchImage();
  }, [meal.id]);

  return (
    <View
      style={{
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        backgroundColor: "#fafafa",
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10 }}>
        {meal.title}
      </Text>

      {/* Image */}
      {loading ? (
        <ActivityIndicator size="large" color="#28a745" />
      ) : (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: "100%", height: 180, borderRadius: 8, marginBottom: 10 }}
          contentFit="cover"
        />
      )}

      {/* Details */}
      <View style={{ marginBottom: 12 }}>
        <Text style={{ fontSize: 14, color: "#444", marginBottom: 4 }}>
          Preparation time: {meal.readyInMinutes} minutes
        </Text>
        <Text style={{ fontSize: 14, color: "#444" }}>
          Number of servings: {meal.servings}
        </Text>
      </View>

      {/* Link Button */}
      <TouchableOpacity
        style={{
          backgroundColor: "#28a745",
          paddingVertical: 12,
          borderRadius: 8,
          alignItems: "center",
        }}
        onPress={() => Linking.openURL(meal.sourceUrl)}
      >
        <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
          Go to Recipe
        </Text>
      </TouchableOpacity>
    </View>
  );
}
