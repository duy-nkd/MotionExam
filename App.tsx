import React from 'react';
import {Platform,Button, StatusBar, StyleSheet, Text, View} from 'react-native';
import {NativeEventEmitter, NativeModules} from 'react-native';
import { useState, useEffect } from 'react';
const {MotionModule} = NativeModules;
const TOP_INSET =
  Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) : 44;

export default function App() {
  const [motion, setMotion] = useState<any>(null);
  const [tracking, setTracking] = useState<true>();

useEffect(() => {
    const eventEmitter = new NativeEventEmitter();
    let eventListener = eventEmitter.addListener('MotionChanged', event => {
      setMotion.event() // "someValue"
    });

    // Removes the listener once unmounted
    return () => {
      eventListener.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Text style={styles.title}>CSW 434 Final Exam</Text>
      <Text style={styles.subtitle}>
        Initial React Native Android project is ready. Start coding in App.tsx.
      </Text> */}
      <Text>X : {motion?.x ?? '--'}  m/s2 </Text>
      <Text>Y : {motion?.y ?? '--'}  m/s2 </Text>
      <Text>Z : {motion?.z ?? '--'}  m/s2 </Text>
      <Text>Magnitude : 9.81  m/s2 </Text>
      <Text>Shake Count: 0</Text>
      <Button
        onPress={() ={
          MotionModule.startTracking();
          setTracking(true);
        }}
        title="Start Tracking"
      />
      <Button
        onPress={() ={
          MotionModule.stopTracking();
          setTracking(false);
        }}
        title="Stop Tracking"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingTop: TOP_INSET + 24,
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111111',
  },
  subtitle: {
    fontSize: 15,
    color: '#444444',
  },
});
