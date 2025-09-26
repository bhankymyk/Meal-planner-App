import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function Header() {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: "#f8f9fa",
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
      }}
    >
      <Link href="/" asChild>
        <TouchableOpacity>
          <Text style={{ fontSize: 20, fontWeight: "bold", color: '#28a745' }}>MEALY</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
