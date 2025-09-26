import Header from "@/components/Header";
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Header />
      <View style={styles.body} >
      <Text style={styles.heading}>About Mealy</Text>
      <Text style={styles.text}>
        Mealy is your personal meal planning assistant. It helps you create
        healthy meal plans based on your calorie needs, making it easier to eat
        well and stay on track with your goals.
      </Text>

      <Text style={styles.subHeading}>Why use Mealy?</Text>
      <Text style={styles.text}>
        - Save time deciding what to eat{"\n"}
        - Get personalized plans based on your calories{"\n"}
        - Discover new recipes easily{"\n"}
        - Maintain a healthier lifestyle
      </Text>

      <Text style={styles.subHeading}>Our Mission</Text>
      <Text style={styles.text}>
        To make healthy eating simple and sustainable for everyone, every day.
      </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
  },
  subHeading: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 8,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    color: "#444",
  },
  body: {
    padding: 20,
    alignItems: 'center',
  },
});
