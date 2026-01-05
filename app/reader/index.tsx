import { useEffect, useState } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import AdBlockerWebView from '@/components/adblocker/AdBlockerWebView';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function ComicReaderScreen() {
  const { url } = useLocalSearchParams<{ url: string }>();
  const [validUrl, setValidUrl] = useState<string | null>(null);
  
  useEffect(() => {
    // Validasi dan proses URL yang diterima
    if (url) {
      try {
        const decodedUrl = decodeURIComponent(url);
        // Pastikan URL valid sebelum ditampilkan
        const parsedUrl = new URL(decodedUrl);
        setValidUrl(parsedUrl.toString());
      } catch (error) {
        console.error('Invalid URL provided:', error);
        setValidUrl(null);
      }
    }
  }, [url]);

  if (!validUrl) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="title">Invalid URL</ThemedText>
        <ThemedText>Please provide a valid comic source URL.</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <AdBlockerWebView 
        source={{ uri: validUrl }} 
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});