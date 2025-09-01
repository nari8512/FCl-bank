import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';

const slides = [
  {
    title: 'Managing Your Money',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/1st.jpg'),
  },
  {
    title: 'Pay All Of Your Monthly Bills',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/2nd.jpg'),
    showSkip: true,
  },
  {
    title: '24/7 Support & Instant Alerts',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting',
    image: require('../../assets/3rd.jpg'),
  },
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < slides.length - 1) setIndex(index + 1);
    else navigation.replace('Login');
  };

  const handleSkip = () => setIndex(slides.length - 1);

  return (
    <View style={styles.container}>
      {slides[index].showSkip && (
        <TouchableOpacity style={styles.skipBtn} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}
      <Image
        source={slides[index].image}
        style={styles.illustration}
        resizeMode="contain"
      />
      <Text style={styles.title}>{slides[index].title}</Text>
      <Text style={styles.desc}>{slides[index].description}</Text>
      {/* Dots above button */}
      <View style={styles.dotsContainer}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              { opacity: i === index ? 0.8 : 0.24 },
            ]}
          />
        ))}
      </View>
      <Button
        mode="contained"
        style={styles.button}
        buttonColor="#2563eb"
        textColor="#fff"
        onPress={handleNext}
      >
        {index < slides.length - 1 ? 'Next' : 'Get Started'}
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f9fafd',
  },
  illustration: {
    width: 420,
    height: 420,
    marginBottom: 32,
    marginTop: 32,
    backgroundColor: 'transparent', // No border, no borderRadius
  },
  title: {
    fontSize: 20, fontWeight: 'bold', marginBottom: 10, color: '#222', textAlign: 'center',
  },
  desc: {
    fontSize: 14, color: '#0c0c0cff', marginBottom: 24, textAlign: 'center', paddingHorizontal: 20,
  },
  button: {
    width: 200, borderRadius: 25, alignSelf: 'center',
  },
  skipBtn: {
    position: 'absolute', top: 40, right: 30, zIndex: 1,
  },
  skipText: {
    color: '#100f0fff', fontWeight: 'bold', fontSize: 16,
  },
  dotsContainer: {
    flexDirection: 'row', justifyContent: 'center', marginBottom: 24, gap: 8,
  },
  dot: {
    width: 8, height: 8, borderRadius: 4, marginHorizontal: 4, backgroundColor: '#2563eb',
  },
});