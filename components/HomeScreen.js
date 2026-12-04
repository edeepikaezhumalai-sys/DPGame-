import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';

export default function HomeScreen({ onPlay }) {
  return (
    <View style={styles.container}>

      <Text style={styles.emoji}>🧠</Text>

      <Text style={styles.title}>
        Test Your Memory Skills!
      </Text>

      <Text style={styles.description}>
        Watch the colours carefully
        {'\n'}
        and repeat the same sequence.
      </Text>

      <View style={styles.colors}>
        <View style={[styles.circle, { backgroundColor: '#FF4757' }]} />
        <View style={[styles.circle, { backgroundColor: '#2ED573' }]} />
        <View style={[styles.circle, { backgroundColor: '#1E90FF' }]} />
        <View style={[styles.circle, { backgroundColor: '#FFA502' }]} />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onPlay}
      >
        <Text style={styles.buttonText}>
          START GAME ▶
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#17153B',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emoji: {
    fontSize: 85,
  },
  title: {
    color: '#09bbce',
    fontSize: 27,
    fontWeight: 'bold',
    marginTop: 15,
    textAlign: 'center',
  },
  description: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 25,
    marginTop: 25,
  },
  colors: {
    flexDirection: 'row',
    marginTop: 35,
  },
  circle: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginHorizontal: 8,
  },
  button: {
    backgroundColor: '#36b619',
    paddingVertical: 16,
    paddingHorizontal: 45,
    borderRadius: 15,
    marginTop: 45,
  },
  buttonText: {
    color: '#17153B',
    fontSize: 18,
    fontWeight: 'bold',
  },
});





