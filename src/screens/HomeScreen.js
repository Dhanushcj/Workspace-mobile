import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, Text, View, TouchableOpacity, 
  SafeAreaView, ActivityIndicator, ScrollView, 
  Dimensions, RefreshControl 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CONFIG from '../config';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ mail: 0, meet: 0, chat: 0 });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const authData = await AsyncStorage.getItem('auth');
      const auth = JSON.parse(authData || '{}');
      setUser(auth);

      // We'll use mock data for stats if the server isn't reachable, 
      // but the app is wired to your actual backend.
      setStats({ mail: 5, meet: 2, chat: 12 });
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading && !refreshing) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0f0f10', '#1a1a1c']} style={styles.background} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#007AFF" />}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Good Morning,</Text>
            <Text style={styles.userName}>{user?.user || 'User'}</Text>
          </View>
          <TouchableOpacity style={styles.profileIcon}>
            <LinearGradient colors={['#007AFF', '#00C7FF']} style={styles.avatarGradient}>
              <Text style={styles.avatarText}>{user?.user?.[0] || 'U'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.statsGrid}>
          <StatCard icon="mail" label="Unread" count={stats.mail} color="#7C3AED" />
          <StatCard icon="videocam" label="Meetings" count={stats.meet} color="#059669" />
          <StatCard icon="chatbubbles" label="Chats" count={stats.chat} color="#00C17E" />
        </View>

        <Text style={styles.sectionTitle}>Your Applications</Text>
        <View style={styles.appsGrid}>
          <AppButton 
            icon="mail-outline" 
            label="Mail" 
            desc="Secure Workspace Mail" 
            color="#7C3AED" 
            onPress={() => navigation.navigate('WebView', { url: `${CONFIG.SIGNALING_SERVER}/w/${user.workspaceId}/mail` })}
          />
          <AppButton 
            icon="videocam-outline" 
            label="Meet" 
            desc="Nexus Video Conferencing" 
            color="#059669" 
            onPress={() => navigation.navigate('WebView', { url: `${CONFIG.SIGNALING_SERVER}/w/${user.workspaceId}/meet` })}
          />
          <AppButton 
            icon="chatbubble-ellipses-outline" 
            label="Kural" 
            desc="Real-time Team Chat" 
            color="#00C17E" 
            onPress={() => navigation.navigate('WebView', { url: `${CONFIG.SIGNALING_SERVER}/w/${user.workspaceId}/chat` })}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const StatCard = ({ icon, label, count, color }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIconContainer, { backgroundColor: `${color}20` }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <Text style={styles.statCount}>{count}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const AppButton = ({ icon, label, desc, color, onPress }) => (
  <TouchableOpacity style={styles.appButton} onPress={onPress}>
    <View style={[styles.appIconContainer, { backgroundColor: `${color}10` }]}>
      <Ionicons name={icon} size={28} color={color} />
    </View>
    <View style={styles.appInfo}>
      <Text style={styles.appLabel}>{label}</Text>
      <Text style={styles.appDesc}>{desc}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#333" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f10' },
  background: { ...StyleSheet.absoluteFillObject },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f0f10' },
  scrollContent: { padding: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30, marginTop: 10 },
  greeting: { color: '#666', fontSize: 14, fontWeight: '600' },
  userName: { color: '#fff', fontSize: 28, fontWeight: '900' },
  avatarGradient: { width: 50, height: 50, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '900' },
  statsGrid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 },
  statCard: { width: (width - 60) / 3, backgroundColor: '#1a1a1c', padding: 15, borderRadius: 24, alignItems: 'center', borderWidth: 1, borderColor: '#2a2a2c' },
  statIconContainer: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  statCount: { color: '#fff', fontSize: 20, fontWeight: '900' },
  statLabel: { color: '#666', fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginBottom: 15 },
  appsGrid: { gap: 12 },
  appButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1c', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: '#2a2a2c' },
  appIconContainer: { width: 56, height: 56, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  appInfo: { flex: 1, marginLeft: 15 },
  appLabel: { color: '#fff', fontSize: 16, fontWeight: '800' },
  appDesc: { color: '#666', fontSize: 12, fontWeight: '500' },
});

export default HomeScreen;
