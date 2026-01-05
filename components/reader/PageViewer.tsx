import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Dimensions, Image, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface PageViewerProps {
  pages: string[];
  readingMode: 'vertical' | 'horizontal';
  showPageNumbers: boolean;
  onImagePress?: () => void;
}

const PageViewer: React.FC<PageViewerProps> = ({ 
  pages, 
  readingMode, 
  showPageNumbers,
  onImagePress
}) => {
  const [currentPage, setCurrentPage] = useState(0);
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  // Untuk mode vertikal, kita gunakan ScrollView
  if (readingMode === 'vertical') {
    return (
      <ScrollView 
        contentContainerStyle={styles.verticalContainer}
        showsVerticalScrollIndicator={false}
      >
        {pages.map((page, index) => (
          <View key={index} style={styles.pageContainer}>
            <TouchableOpacity onPress={onImagePress} activeOpacity={0.9}>
              <Image 
                source={{ uri: page }} 
                style={[styles.image, { width: screenWidth * 0.9 }]}
                resizeMode="contain"
              />
            </TouchableOpacity>
            {showPageNumbers && (
              <ThemedText style={styles.pageNumber}>
                {index + 1} / {pages.length}
              </ThemedText>
            )}
          </View>
        ))}
      </ScrollView>
    );
  }

  // Untuk mode horizontal, kita tampilkan satu halaman per waktu
  return (
    <ThemedView style={styles.horizontalContainer}>
      <TouchableOpacity 
        style={styles.pageContainer} 
        onPress={onImagePress}
        activeOpacity={0.9}
      >
        <Image 
          source={{ uri: pages[currentPage] }} 
          style={[styles.image, { width: screenWidth * 0.9 }]}
          resizeMode="contain"
        />
        {showPageNumbers && (
          <ThemedText style={styles.pageNumber}>
            {currentPage + 1} / {pages.length}
          </ThemedText>
        )}
      </TouchableOpacity>
      
      <ThemedView style={styles.navigationContainer}>
        <TouchableOpacity 
          style={styles.navButton} 
          onPress={() => setCurrentPage(prev => Math.max(0, prev - 1))}
          disabled={currentPage === 0}
        >
          <ThemedText style={styles.navButtonText}>‹ Prev</ThemedText>
        </TouchableOpacity>
        
        <ThemedText style={styles.pageCounter}>
          {currentPage + 1} / {pages.length}
        </ThemedText>
        
        <TouchableOpacity 
          style={styles.navButton} 
          onPress={() => setCurrentPage(prev => Math.min(pages.length - 1, prev + 1))}
          disabled={currentPage === pages.length - 1}
        >
          <ThemedText style={styles.navButtonText}>Next ›</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  verticalContainer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  horizontalContainer: {
    flex: 1,
  },
  pageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 20,
  },
  image: {
    maxHeight: '80%',
    borderRadius: 8,
    marginBottom: 10,
  },
  pageNumber: {
    position: 'absolute',
    bottom: 10,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    padding: 5,
    borderRadius: 10,
    fontSize: 12,
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  navButton: {
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 5,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  pageCounter: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default PageViewer;