import React, { useState, useEffect } from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';

const colors = [
  { name: 'Red', value: '#FF4757' },
  { name: 'Green', value: '#2ED573' },
  { name: 'Blue', value: '#1E90FF' },
  { name: 'Yellow', value: '#FFA502' },
];

export default function GameScreen({ onHome }) {

  const [sequence, setSequence] = useState([
    Math.floor(Math.random() * 4)
  ]);

  const [userIndex, setUserIndex] = useState(0);
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [activeColor, setActiveColor] = useState(-1);
  const [showing, setShowing] = useState(true);
  const [gameOver, setGameOver] = useState(false);

  const [message, setMessage] = useState(
    'Watch the sequence carefully!'
  );

  // Display the colour sequence
  useEffect(() => {
    if (!showing || gameOver) {
      return;
    }

    let cancelled = false;
    let timers = [];

    const wait = (time) => {
      return new Promise(resolve => {
        const timer = setTimeout(resolve, time);
        timers.push(timer);
      });
    };

    const playSequence = async () => {

      await wait(700);

      for (let i = 0; i < sequence.length; i++) {

        if (cancelled) return;

        setActiveColor(sequence[i]);

        await wait(600);

        if (cancelled) return;

        setActiveColor(-1);

        await wait(300);
      }

      if (!cancelled) {
        setShowing(false);
        setMessage('Your Turn! Repeat the sequence.');
      }
    };

    playSequence();

    return () => {
      cancelled = true;
      timers.forEach(timer => clearTimeout(timer));
    };

  }, [sequence, showing, gameOver]);

  // Check player's answer
  const checkAnswer = (choice) => {

    if (showing || gameOver) return;

    if (choice !== sequence[userIndex]) {
      setGameOver(true);
      setMessage('Game Over! Try Again.');
      return;
    }

    if (userIndex === sequence.length - 1) {

      setScore(score + 10);
      setLevel(level + 1);
      setUserIndex(0);

      const nextSequence = [
        ...sequence,
        Math.floor(Math.random() * 4)
      ];

      setSequence(nextSequence);
      setShowing(true);
      setMessage('Correct! Watch the next level.');
    }
    else {
      setUserIndex(userIndex + 1);
    }
  };

  // Restart the game
  const resetGame = () => {
    setSequence([Math.floor(Math.random() * 4)]);
    setUserIndex(0);
    setLevel(1);
    setScore(0);
    setActiveColor(-1);
    setShowing(true);
    setGameOver(false);
    setMessage('Watch the sequence carefully!');
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={onHome}
      >
        <Text style={styles.homeText}>🏠</Text>
      </TouchableOpacity>

      <Text style={styles.title}>
        MEMORY CHALLENGE
      </Text>

      <View style={styles.scoreBox}>
        <Text style={styles.score}>Level: {level}</Text>
        <Text style={styles.score}>Score: {score}</Text>
      </View>

      <Text style={styles.message}>
        {message}
      </Text>

      <View style={styles.grid}>

        {colors.map((item, index) => (

          <TouchableOpacity
            key={item.name}
            style={[
              styles.colorButton,
              { backgroundColor: item.value },
              activeColor === index && styles.activeButton,
              (showing || gameOver) && styles.disabledButton
            ]}
            onPress={() => checkAnswer(index)}
            disabled={showing || gameOver}
          >
            <Text style={styles.colorText}>
              {item.name}
            </Text>
          </TouchableOpacity>

        ))}

      </View>

      {gameOver && (
        <Text style={styles.gameOver}>
          🏆 Score: {score}
        </Text>
      )}

      <TouchableOpacity
        style={styles.resetButton}
        onPress={resetGame}
      >
        <Text style={styles.resetText}>
          🔄 PLAY AGAIN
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

  homeButton: {
    position: 'absolute',
    top: 45,
    left: 20,
    backgroundColor: '#ffffffc8',
    padding: 10,
    borderRadius: 10,
  },

  homeText: {
    color: '#17153B',
    fontWeight: 'bold',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    marginTop: 45,
  },

  scoreBox: {
    flexDirection: 'row',
    backgroundColor: '#36145C',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
  },

  score: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: 15,
  },

  message: {
    color: '#C8B6FF',
    fontSize: 17,
    textAlign: 'center',
    marginTop: 35,
    marginBottom: 25,
  },

  grid: {
    width: '85%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },

  colorButton: {
    width: 125,
    height: 125,
    borderRadius: 20,
    margin: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
  },

  activeButton: {
    borderWidth: 5,
    borderColor: '#FFFFFF',
    opacity: 1,
    transform: [{ scale: 1.08 }],
  },

  disabledButton: {
    opacity: 0.75,
  },

  colorText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  gameOver: {
    color: '#FFD700',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 20,
  },

  resetButton: {
    backgroundColor: '#e9244f',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 30,
  },

  resetText: {
    color: '#17153B',
    fontSize: 16,
    fontWeight: 'bold',
  },

});






