
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
export default function SplashScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.emoji}>🧠</Text>

      <Text style={styles.title}>
        MEMORY CHALLENGE
      </Text>

      <Text style={styles.subtitle}>
        Remember • Repeat • Win!
      </Text>

      <Text style={styles.loading}>
        Get Ready...
      </Text>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17153B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 100,
    marginBottom: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#C8B6FF',
    fontSize: 16,
    marginTop: 15,
  },
  loading: {
    color: '#FFFFFF',
    marginTop: 50,
    fontSize: 16,
  },
});



