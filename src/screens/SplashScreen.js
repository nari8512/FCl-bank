import React, { useEffect } from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logoCard}>
        {/* Logo symbol: ONLY the logo, no background */}
        <Image
          source={require('../../assets/logo.jpg')} // Use your logo with transparent/white background
          style={styles.logo}
          resizeMode="contain"
        />
        {/* Brand name */}
        <Text style={styles.logoText}>FCL BAANK</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoCard: {
    width: 320,
    height: 480,
    backgroundColor: '#2563eb',
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#2563eb',
  },
  logo: {
    width: 110,
    height: 110,
    marginBottom: 30,
    shadowColor: '#2563eb',

  },
  logoText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginTop: 10,
    textAlign: 'center',
  },
});