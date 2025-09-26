import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';

export default function HomePage() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.brand}>MEALY</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.heading}>
          Are You Finding It Hard to Plan Your Meal Based On Calorie ?
        </Text>
        <Text style={styles.subText}>
          Experience a more sustainable and easy way to{"\n"} eat healthy and manage yourself
        </Text>

        <View style={styles.buttonWrapper}>
          <Link href="/mealy" asChild>
            <TouchableOpacity style={styles.ctaButton}>
              <Text style={styles.ctaText}>Click here to find out how</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>

      <View style={styles.imageWrapper}>
        <Image
          source={require('@/assets/images/Mealy.jpg')}
          style={styles.image}
          resizeMode="contain"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  brand: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#28a745',
  },
  navLinks: {
    flexDirection: 'row',
    gap: 20,
  },
  navLink: {
    fontSize: 16,
    color: '#007bff',
  },
  body: {
    padding: 20,
    alignItems: 'center',
  },
  heading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  subText: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
    color: '#555',
  },
  buttonWrapper: {
    marginTop: 10,
    marginBottom: 20,
  },
  ctaButton: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  ctaText: {
    color: '#fff',
    fontSize: 16,
  },
  imageWrapper: {
    alignItems: 'center',
    marginTop: 30,
  },
  image: {
    width: 300,
    height: 200,
  },
});
