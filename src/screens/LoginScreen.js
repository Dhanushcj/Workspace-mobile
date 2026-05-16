import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  SafeAreaView, KeyboardAvoidingView, Platform, ActivityIndicator 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) return;
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${CONFIG.SIGNALING_SERVER}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        await AsyncStorage.setItem('auth', JSON.stringify(data));
        navigation.replace('Home');
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Connection failed. Please check your internet.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0f0f10', '#1a1a1c']} style={styles.background} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        <View style={styles.logoContainer}>
          <LinearGradient colors={['#007AFF', '#00C7FF']} style={styles.logoGradient}>
            <Ionicons name="zap" size={40} color="#fff" />
          </LinearGradient>
          <Text style={styles.title}>Forge Sync</Text>
          <Text style={styles.subtitle}>SaaS Workspace Platform</Text>
        </View>

        <View style={styles.form}>
          <TextInput style={styles.input} placeholder="Work Email" placeholderTextColor="#666" value={email} onChangeText={setEmail} autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#666" value={password} onChangeText={setPassword} secureTextEntry />
          {error ? <Text style={styles.errorText}>{error}</Text> : null}
          <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={loading}>
            <LinearGradient colors={['#007AFF', '#00C7FF']} style={styles.buttonGradient}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Sign In</Text>}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f10' },
  background: { ...StyleSheet.absoluteFillObject },
  content: { flex: 1, justifyContent: 'center', padding: 30 },
  logoContainer: { alignItems: 'center', marginBottom: 50 },
  logoGradient: { width: 80, height: 80, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  title: { color: '#fff', fontSize: 36, fontWeight: '900', marginTop: 15 },
  subtitle: { color: '#666', fontSize: 16, fontWeight: '500' },
  form: { gap: 15 },
  input: { backgroundColor: '#1a1a1c', borderRadius: 20, padding: 20, color: '#fff', fontSize: 16, borderWidth: 1, borderColor: '#2a2a2c' },
  button: { marginTop: 10 },
  buttonGradient: { height: 65, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  errorText: { color: '#FF3B30', fontSize: 13, textAlign: 'center' }
});

export default LoginScreen;
