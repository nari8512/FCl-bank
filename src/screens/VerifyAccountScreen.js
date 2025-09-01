import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

export default function VerifyAccountScreen({ navigation }) {
  const [code, setCode] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(15);
  const inputs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (text, idx) => {
    if (/^[0-9]?$/.test(text)) {
      const newCode = [...code];
      newCode[idx] = text;
      setCode(newCode);
      if (text && idx < 3) {
        inputs.current[idx + 1].focus();
      }
    }
  };

  const handleResend = () => {
    setTimer(15);
    setCode(['', '', '', '']);
    inputs.current[0].focus();
    // Add resend logic here
  };

  return (
    <View style={styles.bg}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack && navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#222" />
      </TouchableOpacity>
      <Text style={styles.title}>Verify Account</Text>
      <View style={styles.card}>
        <View style={styles.codeRow}>
          {code.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={el => (inputs.current[idx] = el)}
              style={styles.codeInput}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={text => handleChange(text, idx)}
              autoFocus={idx === 0}
            />
          ))}
        </View>
        <Text style={styles.resendText}>
          Resend Code In <Text style={styles.resendTime}>{timer > 0 ? `${timer} Sec.` : ''}</Text>
        </Text>
        {timer === 0 && (
          <TouchableOpacity onPress={handleResend}>
            <Text style={[styles.resendText, { color: '#2563eb', marginTop: 4 }]}>Resend Code</Text>
          </TouchableOpacity>
        )}
        <Button
          mode="contained"
          style={styles.button}
          buttonColor="#2563eb"
          textColor="#fff"
          onPress={() => {/* handle verify */}}
        >
          Verify
        </Button>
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
    alignItems: 'center',
    elevation: 2,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  codeInput: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#f6f8fc',
    textAlign: 'center',
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#eee',
    color: '#222',
  },
  resendText: {
    color: '#888',
    fontSize: 15,
    marginBottom: 24,
    textAlign: 'center',
  },
  resendTime: {
    color: '#2563eb',
    fontWeight: 'bold',
  },
  button: {
    width: '100%',
    borderRadius: 25,
    marginTop: 8,
    height: 50,
    justifyContent: 'center',
  },
});