import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { TextInput, Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');

  return (
    <View style={styles.bg}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack && navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#222" />
      </TouchableOpacity>
      <Text style={styles.title}>Forgot Password</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          placeholder="Enter email address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          mode="flat"
          underlineColor="transparent"
          activeUnderlineColor="transparent"
          outlineColor="transparent"
          theme={{ colors: { background: '#f6f8fc' } }}
        />
        <Button
          mode="contained"
          style={styles.button}
          buttonColor="#2563eb"
          textColor="#fff"
          onPress={() => navigation.navigate('VerifyAccount')}
        >
          Send Code
        </Button>
      </View>
      <View style={styles.bottomRow}>
        <Text style={styles.goBackText}>Go Back To? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.loginText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    backgroundColor: '#f6f8fc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtn: {
    position: 'absolute',
    left: 24,
    top: 60,
    zIndex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 32,
    color: '#222',
    marginTop: 80,
    textAlign: 'center',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 28,
    alignItems: 'stretch',
    elevation: 2,
  },
  label: {
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
    marginTop: 8,
  },
  input: {
    backgroundColor: '#f6f8fc',
    borderRadius: 12,
    marginBottom: 18,
    fontSize: 16,
  },
  button: {
    borderRadius: 25,
    marginTop: 8,
    height: 50,
    justifyContent: 'center',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  goBackText: {
    color: '#888',
    fontSize: 15,
  },
  loginText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: 'bold',
  },
});