import { useState } from 'react';
import { View, StyleSheet, Switch } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { ReadingSettings } from '@/types';

interface ReaderSettingsProps {
  settings: ReadingSettings;
  onSettingsChange: (settings: ReadingSettings) => void;
}

export default function ReaderSettingsScreen({ 
  settings, 
  onSettingsChange 
}: ReaderSettingsProps) {
  const [localSettings, setLocalSettings] = useState(settings);

  const updateSetting = (key: keyof ReadingSettings, value: any) => {
    const updatedSettings = { ...localSettings, [key]: value };
    setLocalSettings(updatedSettings);
    onSettingsChange(updatedSettings);
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Reading Settings</ThemedText>
      
      <ThemedView style={styles.optionContainer}>
        <ThemedText>Reading Mode</ThemedText>
        <View style={styles.modeSelector}>
          <ThemedText 
            style={[
              styles.modeOption, 
              localSettings.readingMode === 'vertical' && styles.activeMode
            ]}
            onPress={() => updateSetting('readingMode', 'vertical')}
          >
            Vertical
          </ThemedText>
          <ThemedText 
            style={[
              styles.modeOption, 
              localSettings.readingMode === 'horizontal' && styles.activeMode
            ]}
            onPress={() => updateSetting('readingMode', 'horizontal')}
          >
            Horizontal
          </ThemedText>
        </View>
      </ThemedView>
      
      <ThemedView style={styles.optionContainer}>
        <ThemedText>Theme</ThemedText>
        <View style={styles.modeSelector}>
          <ThemedText 
            style={[
              styles.modeOption, 
              localSettings.theme === 'light' && styles.activeMode
            ]}
            onPress={() => updateSetting('theme', 'light')}
          >
            Light
          </ThemedText>
          <ThemedText 
            style={[
              styles.modeOption, 
              localSettings.theme === 'dark' && styles.activeMode
            ]}
            onPress={() => updateSetting('theme', 'dark')}
          >
            Dark
          </ThemedText>
        </View>
      </ThemedView>
      
      <ThemedView style={styles.optionContainer}>
        <ThemedText>Show Page Numbers</ThemedText>
        <Switch
          value={localSettings.showPageNumbers}
          onValueChange={(value) => updateSetting('showPageNumbers', value)}
        />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
  },
  optionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  modeSelector: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.2)',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modeOption: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  activeMode: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    fontWeight: 'bold',
  },
});