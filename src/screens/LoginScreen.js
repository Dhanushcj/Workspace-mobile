import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    try {
      const response = await fetch(`${CONFIG.API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (response.ok) {
        await AsyncStorage.setItem('auth', JSON.stringify(data));
        navigation.replace('Home');
      }
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0f0f10', '#1a1a1c']} style={styles.bg} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <View style={styles.logo}><Ionicons name="zap" size={40} color="#007AFF" /><Text style={styles.title}>Forge Sync</Text></View>
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#666" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#666" value={password} onChangeText={setPassword} secureTextEntry />
        <TouchableOpacity style={styles.btn} onPress={handleLogin} disabled={loading}>
          <LinearGradient colors={['#007AFF', '#00C7FF']} style={styles.grad}>{loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Sign In</Text>}</LinearGradient>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  bg: { ...StyleSheet.absoluteFillObject },
  content: { flex: 1, justifyContent: 'center', padding: 30 },
  logo: { alignItems: 'center', marginBottom: 40 },
  title: { color: '#fff', fontSize: 32, fontWeight: '900', marginTop: 10 },
  input: { backgroundColor: '#1a1a1c', borderRadius: 15, padding: 18, color: '#fff', marginBottom: 15, borderWidth: 1, borderColor: '#2a2a2c' },
  btn: { marginTop: 10 },
  grad: { height: 60, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});

export default LoginScreen;
