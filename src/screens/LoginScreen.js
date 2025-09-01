import React, { useState } from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { TextInput, Button, Checkbox } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  return (
    <View style={styles.bg}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.replace('Onboarding')}>
        <Ionicons name="arrow-back" size={24} color="#222" />
      </TouchableOpacity>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome Back!</Text>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          placeholder="Enter your email address"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          mode="flat"
          underlineColor="transparent"
          activeUnderlineColor="transparent"
          outlineColor="transparent"
          theme={{ colors: { background: '#f6f8fc' } }}
        />
        <Text style={styles.label}>Password</Text>
        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          mode="flat"
          underlineColor="transparent"
          activeUnderlineColor="transparent"
          outlineColor="transparent"
          secureTextEntry
          theme={{ colors: { background: '#f6f8fc' } }}
        />
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Checkbox
              status={remember ? 'checked' : 'unchecked'}
              onPress={() => setRemember(!remember)}
              color="#2563eb"
              uncheckedColor="#bbb"
            />
            <Text style={styles.rememberText}>Remember Me</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotText}>Forgot Password</Text>
          </TouchableOpacity>
        </View>
        <Button
          mode="contained"
          style={styles.button}
          buttonColor="#2563eb"
          textColor="#fff"
        >
          Log In
        </Button>
      </View>
      <View style={styles.bottomRow}>
        <Text style={styles.newUserText}>New User? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.registerText}>Register</Text>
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
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 28,
    alignItems: 'stretch',
    elevation: 2,
    marginTop: 80,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
    textAlign: 'center',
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
    marginBottom: 12,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    justifyContent: 'space-between',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberText: {
    color: '#222',
    fontSize: 15,
  },
  forgotText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: 'bold',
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
  newUserText: {
    color: '#888',
    fontSize: 15,
  },
  registerText: {
    color: '#2563eb',
    fontSize: 15,
    fontWeight: 'bold',
  },
});