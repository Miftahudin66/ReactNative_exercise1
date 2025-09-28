import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height } = Dimensions.get('window');

const BACKGROUND_IMAGE = require('./assets/ocean-blue.jpg');

const AppSaya = () => {
  const handleStartExploring = () => {
    console.log('Mulai Eksplorasi (versi saya) ditekan!');
  };

  const handleLearnMore = () => {
    console.log('Learn More ditekan!');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ImageBackground
        source={BACKGROUND_IMAGE}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* Konten */}
        <View style={styles.contentContainer}>
          <Text style={styles.mainTitle}>
            Explore Your <Text style={styles.mainTitleBold}>Own Journey</Text>
          </Text>

          <Text style={styles.subtitle}>
            Discover hidden gems, meet new people, and create unforgettable
            memories. Adventure is waiting for you!
          </Text>

          {/* Dua tombol */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={styles.buttonPrimary}
              onPress={handleStartExploring}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Start Exploring</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.buttonSecondary}
              onPress={handleLearnMore}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Learn More</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  contentContainer: {
    padding: 20,
    marginBottom: height * 0.05,
    alignItems: 'center', // konten ke tengah
  },
  mainTitle: {
    fontSize: 36,
    color: '#FFD700', // kuning emas
    fontWeight: '300',
    lineHeight: 42,
    marginBottom: 12,
    textAlign: 'center',
  },
  mainTitleBold: {
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    marginBottom: 25,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12, // jarak antar tombol
  },
  buttonPrimary: {
    backgroundColor: '#FF6B6B', // merah muda
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonSecondary: {
    backgroundColor: '#3498db', // biru
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AppSaya;
