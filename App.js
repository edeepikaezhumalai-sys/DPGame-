import React, { useState, useEffect } from 'react';
import { View } from 'react-native';

import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import GameScreen from './components/GameScreen';

export default function App() {

  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <View style={{ flex: 1 }}>

      {screen === 'home' && (
        <HomeScreen
          onPlay={() => setScreen('game')}
        />
      )}

      {screen === 'game' && (
        <GameScreen
          onHome={() => setScreen('home')}
        />
      )}

    </View>
  );
}
