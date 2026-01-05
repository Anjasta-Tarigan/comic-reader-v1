import React from 'react';
import { View, StyleSheet } from 'react-native';
import { WebView, WebViewMessageEvent } from 'react-native-webview';
import { ThemedView } from '@/components/themed-view';

// Daftar filter dasar untuk AdBlocker
const basicBlockFilters = [
  '*://*.doubleclick.net/*',
  '*://partner.googleadservices.com/*',
  '*://*.googlesyndication.com/*',
  '*://*.google-analytics.com/*',
  '*://creative.ak.fbcdn.net/*',
  '*://*.adbrite.com/*',
  '*://*.exponential.com/*',
  '*://*.quantserve.com/*',
  '*://*.scorecardresearch.com/*',
  '*://*.zedo.com/*',
  '*://*.advertising.com/*',
  '*://*.facebook.com/tr*',
  '*://*.facebook.com/ajax/*',
  '*://pagead2.googlesyndication.com/*',
  '*://*.google.com/ads*',
  '*://*.googleapis.com/ads*',
];

interface AdBlockerWebViewProps {
  source: any;
  onMessage?: (event: WebViewMessageEvent) => void;
  injectedJavaScript?: string;
}

const AdBlockerWebView: React.FC<AdBlockerWebViewProps> = ({ 
  source, 
  onMessage,
  injectedJavaScript = ''
}) => {
  // JavaScript untuk memblokir iklan di sisi klien
  const adBlockerScript = `
    // Fungsi untuk menyembunyikan elemen iklan berdasarkan kelas atau ID
    function hideAdElements() {
      const adSelectors = [
        '[id*="ad"]',
        '[class*="ad"]',
        '[id*="banner"]',
        '[class*="banner"]',
        '[id*="sponsored"]',
        '[class*="sponsored"]',
        '[id*="advertisement"]',
        '[class*="advertisement"]',
        '[data-ad]',
        '.adsbox',
        '.ad-container',
        '.advertisement',
        '.google-ads',
        '.ad-placement',
        '.promoted',
        '.sponsored-content'
      ];
      
      adSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          el.style.display = 'none';
          el.style.visibility = 'hidden';
        });
      });
    }
    
    // Fungsi untuk memblokir permintaan iklan
    const originalOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url) {
      const lowerUrl = url.toLowerCase();
      const isAdRequest = [
        'doubleclick',
        'googlesyndication',
        'googletagmanager',
        'google-analytics',
        'facebook.com/tr',
        'pagead2.googlesyndication',
        'adsystem',
        'advertising',
        'adserver'
      ].some(adDomain => lowerUrl.includes(adDomain));
      
      if (isAdRequest) {
        console.log('Blocked ad request:', url);
        // Mencegah permintaan iklan
        arguments[1] = 'data:text/plain;base64,IA=='; // data kosong
      }
      
      return originalOpen.apply(this, arguments);
    };
    
    // Menjalankan fungsi penyembunyian iklan saat DOM siap
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', hideAdElements);
    } else {
      hideAdElements();
    }
    
    // Menjalankan lagi setiap kali DOM berubah (untuk konten dinamis)
    const observer = new MutationObserver(hideAdElements);
    observer.observe(document.body, { childList: true, subtree: true });
    
    true; // Harus mengembalikan nilai true
  `;

  // Gabungkan script AdBlocker dengan script tambahan
  const combinedScript = `${adBlockerScript}\n${injectedJavaScript}`;

  return (
    <ThemedView style={styles.container}>
      <WebView
        source={source}
        onMessage={onMessage}
        injectedJavaScript={combinedScript}
        // Terapkan filter permintaan jaringan
        onShouldStartLoadWithRequest={(request) => {
          // Cek apakah URL permintaan cocok dengan filter iklan
          const url = request.url.toLowerCase();
          const isBlocked = basicBlockFilters.some(filter => {
            // Konversi filter wildcard ke regex
            const regexFilter = filter
              .replace(/\*/g, '.*')
              .replace(/\//g, '\\/')
              .replace(/\./g, '\\.');
            const regex = new RegExp(`^${regexFilter}$`);
            return regex.test(url);
          });
          
          return !isBlocked;
        }}
        // Opsi tambahan untuk meningkatkan pengalaman pengguna
        domStorageEnabled={true}
        javaScriptEnabled={true}
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback={true}
        allowsFullscreenVideo={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        scrollEnabled={true}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AdBlockerWebView;