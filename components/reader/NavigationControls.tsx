import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ThemedView } from '@/components/themed-view';

interface NavigationControlsProps {
  onNext: () => void;
  onPrev: () => void;
  onSettings: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const NavigationControls: React.FC<NavigationControlsProps> = ({ 
  onNext, 
  onPrev, 
  onSettings,
  hasNext,
  hasPrev
}) => {
  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity 
        style={[styles.navButton, !hasPrev && styles.disabledButton]} 
        onPress={onPrev}
        disabled={!hasPrev}
      >
        <IconSymbol name="chevron.left" size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.settingsButton} 
        onPress={onSettings}
      >
        <IconSymbol name="gear" size={24} />
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={[styles.navButton, !hasNext && styles.disabledButton]} 
        onPress={onNext}
        disabled={!hasNext}
      >
        <IconSymbol name="chevron.right" size={24} />
      </TouchableOpacity>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  navButton: {
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
  },
  settingsButton: {
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20,
  },
  disabledButton: {
    opacity: 0.3,
  },
});

export default NavigationControls;