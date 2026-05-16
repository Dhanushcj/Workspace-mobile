import React from 'react';
import { StyleSheet, SafeAreaView, TouchableOpacity, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';

const WebViewScreen = ({ route, navigation }) => {
  const { url } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
          <Text style={styles.backText}>Back to Workspace</Text>
        </TouchableOpacity>
      </View>
      <WebView 
        source={{ uri: url }} 
        style={styles.webview}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { height: 50, backgroundColor: '#1a1a1c', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15 },
  backButton: { flexDirection: 'row', alignItems: 'center' },
  backText: { color: '#fff', marginLeft: 10, fontWeight: '700' },
  webview: { flex: 1 },
});

export default WebViewScreen;
