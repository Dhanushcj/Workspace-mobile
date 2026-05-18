import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ActivityIndicator, ScrollView, Dimensions, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ mail: 5, meet: 2, chat: 12 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem('auth').then(data => {
      setUser(JSON.parse(data || '{}'));
      setLoading(false);
    });
  }, []);

  if (loading) return <View style={styles.loading}><ActivityIndicator size="large" color="#007AFF" /></View>;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0f0f10', '#1a1a1c']} style={styles.background} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <View><Text style={styles.greeting}>Good Morning,</Text><Text style={styles.userName}>{user?.user || 'User'}</Text></View>
          <LinearGradient colors={['#007AFF', '#00C7FF']} style={styles.avatar}><Text style={styles.avatarText}>{user?.user?.[0] || 'U'}</Text></LinearGradient>
        </View>
        <View style={styles.stats}>
          <StatCard icon="mail" label="Unread" count={stats.mail} color="#7C3AED" />
          <StatCard icon="videocam" label="Meetings" count={stats.meet} color="#059669" />
          <StatCard icon="chatbubbles" label="Chats" count={stats.chat} color="#00C17E" />
        </View>
        <Text style={styles.section}>Your Applications</Text>
        <AppButton icon="mail-outline" label="Mail" color="#7C3AED" onPress={() => navigation.navigate('WebView', { url: `${CONFIG.WEB_URL}/w/${user.workspaceId}/mail` })} />
        <AppButton icon="videocam-outline" label="Meet" color="#059669" onPress={() => navigation.navigate('WebView', { url: `${CONFIG.WEB_URL}/w/${user.workspaceId}/meet` })} />
        <AppButton icon="chatbubble-ellipses-outline" label="Kural" color="#00C17E" onPress={() => navigation.navigate('WebView', { url: `${CONFIG.WEB_URL}/w/${user.workspaceId}/chat` })} />
      </ScrollView>
    </SafeAreaView>
  );
};

const StatCard = ({ icon, label, count, color }) => (
  <View style={styles.card}><View style={[styles.iconBox, { backgroundColor: `${color}20` }]}><Ionicons name={icon} size={20} color={color} /></View><Text style={styles.count}>{count}</Text><Text style={styles.label}>{label}</Text></View>
);

const AppButton = ({ icon, label, color, onPress }) => (
  <TouchableOpacity style={styles.btn} onPress={onPress}>
    <View style={[styles.btnIcon, { backgroundColor: `${color}10` }]}><Ionicons name={icon} size={28} color={color} /></View>
    <Text style={styles.btnLabel}>{label}</Text>
    <Ionicons name="chevron-forward" size={18} color="#333" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f10' },
  background: { ...StyleSheet.absoluteFillObject },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scroll: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  greeting: { color: '#666', fontSize: 14 },
  userName: { color: '#fff', fontSize: 24, fontWeight: '900' },
  avatar: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  stats: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  card: { width: (width - 60) / 3, backgroundColor: '#1a1a1c', padding: 15, borderRadius: 20, alignItems: 'center' },
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginBottom: 5 },
  count: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  label: { color: '#666', fontSize: 10, fontWeight: 'bold' },
  section: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  btn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1c', padding: 15, borderRadius: 20, marginBottom: 10 },
  btnIcon: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  btnLabel: { color: '#fff', fontSize: 16, fontWeight: 'bold', flex: 1, marginLeft: 15 },
});

export default HomeScreen;
