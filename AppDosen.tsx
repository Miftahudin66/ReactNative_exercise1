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

// dimensi layar untuk tata letak yang responsif
const { height } = Dimensions.get('window');

//Gambar
const BACKGROUND_IMAGE = require('./assets/volcano-sunset.jpg'); 

const App = () => {
  const handleStartExploring = () => {
    console.log('Mulai Eksplorasi Ditekan!');
    // React Navigation
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ImageBackground
        source={BACKGROUND_IMAGE}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        {/* Overlay */}
        <View style={styles.overlay} />

        {/* Konten */}
        <View style={styles.contentContainer}>
          <Text style={styles.mainTitle}>
            Your Next Adventure <Text style={styles.mainTitleBold}>Starts Here</Text>
          </Text>

          <Text style={styles.subtitle}>
            Life's too short to stay in one place. Find your next favorite city,
            beach, or mountain and let's get moving!
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={handleStartExploring}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000', // fallback kalau gambar gagal load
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
  },
  mainTitle: {
    fontSize: 34,
    color: 'white',
    fontWeight: '300',
    lineHeight: 40,
    marginBottom: 8,
  },
  mainTitleBold: {
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    fontWeight: '400',
    lineHeight: 24,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#00C49A',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignSelf: 'flex-start',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;
