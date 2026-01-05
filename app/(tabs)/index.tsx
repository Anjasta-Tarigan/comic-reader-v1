import { StyleSheet, View, FlatList, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ComicSource } from '@/types';

// Daftar sumber komik yang tersedia
const COMIC_SOURCES: ComicSource[] = [
  { id: '1', name: 'MangaDex', url: 'https://mangadex.org', description: 'Platform komik global dengan berbagai bahasa' },
  { id: '2', name: 'MangaHere', url: 'https://mangahere.org', description: 'Koleksi manga lengkap dalam berbagai genre' },
  { id: '3', name: 'ComiXology', url: 'https://comixology.com', description: 'Komik digital dari berbagai penerbit besar' },
  { id: '4', name: 'Webtoon', url: 'https://webtoons.com', description: 'Platform webtoon populer dari Korea' },
  { id: '5', name: 'Tapas', url: 'https://tapas.io', description: 'Webcomic dan novel interaktif' },
];

export default function HomeScreen() {
  const renderComicSource = ({ item }: { item: ComicSource }) => (
    <Link href={`/reader?url=${encodeURIComponent(item.url)}`} asChild>
      <TouchableOpacity style={styles.sourceCard}>
        <ThemedView style={styles.sourceContent}>
          <ThemedText type="subtitle">{item.name}</ThemedText>
          <ThemedText style={styles.description}>{item.description}</ThemedText>
          <ThemedText style={styles.url}>{item.url}</ThemedText>
        </ThemedView>
      </TouchableOpacity>
    </Link>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">Comic Sources</ThemedText>
        <ThemedText>Select a source to start reading</ThemedText>
      </ThemedView>

      <FlatList
        data={COMIC_SOURCES}
        renderItem={renderComicSource}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
  },
  sourceCard: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  sourceContent: {
    gap: 6,
  },
  description: {
    fontSize: 14,
    opacity: 0.8,
  },
  url: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 4,
  },
});
