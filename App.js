import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Animated } from 'react-native';
import { Accelerometer, Gyroscope } from 'expo-sensors';

export default function App() {
  const [shakeCount, setShakeCount] = useState(0);
  const [backgroundColor, setBackgroundColor] = useState('#1f2937');
  const [accelerometerData, setAccelerometerData] = useState({ x: 0, y: 0, z: 0 });
  const [gyroscopeData, setGyroscopeData] = useState({ x: 0, y: 0, z: 0 });

  const SHAKE_THRESHOLD = 1.5;
  useEffect(() => {
    const accelerometerSubscription = Accelerometer.addListener(data => {
      setAccelerometerData(data);
      const { x, y, z } = data;
      const magnitude = Math.sqrt(x * x + y * y + z * z);

      if (magnitude > SHAKE_THRESHOLD) {
        setShakeCount(prev => prev + 1);
      }

      // TODO #1: Decide whether `data` qualifies as a shake. If it does, bump
      // `shakeCount` by one (use the `prev => prev + 1` setter form so rapid
      // updates don't get coalesced).
      // Verify: Vigorous shaking moves the counter up; resting the phone on a
      // table holds it steady.
    });

    const gyroscopeSubscription = Gyroscope.addListener(data => {
      setGyroscopeData(data);
      const TILT_THRESHOLD = 0.3;
const { x, y } = data;

if (x > TILT_THRESHOLD) {
  setBackgroundColor("blue");        
} else if (x < -TILT_THRESHOLD) {
  setBackgroundColor("green");       
} else if (y > TILT_THRESHOLD) {
  setBackgroundColor("red");         
} else if (y < -TILT_THRESHOLD) {
  setBackgroundColor("yellow");      
} else {
  setBackgroundColor("#1f2937");     
}

      // TODO #2: Map the tilt described by `data.x` / `data.y` to a color and
      // call `setBackgroundColor(...)`. Pick four distinct colors for "tilted
      // right / left / forward / backward" and a neutral default for "flat".
      // Verify: Tilting in each direction flips the background to the matching
      // color; holding the phone flat returns to the default.
    });

    // Set update intervals
    Accelerometer.setUpdateInterval(100); // 10 times per second
    Gyroscope.setUpdateInterval(100);

    // Cleanup subscriptions
    return () => {
      accelerometerSubscription && accelerometerSubscription.remove();
      gyroscopeSubscription && gyroscopeSubscription.remove();
    };
  }, []);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={styles.title}>Motion Fun</Text>
      <Text style={styles.subtitle}>Shake or tilt your device!</Text>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Shake Counter</Text>
        <Text style={styles.counterText}>{shakeCount}</Text>
      </View>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Accelerometer</Text>
        <Text style={styles.dataText}>X: {accelerometerData.x.toFixed(2)}</Text>
        <Text style={styles.dataText}>Y: {accelerometerData.y.toFixed(2)}</Text>
        <Text style={styles.dataText}>Z: {accelerometerData.z.toFixed(2)}</Text>
      </View>

      <View style={styles.dataContainer}>
        <Text style={styles.sectionTitle}>Gyroscope</Text>
        <Text style={styles.dataText}>X: {gyroscopeData.x.toFixed(2)}</Text>
        <Text style={styles.dataText}>Y: {gyroscopeData.y.toFixed(2)}</Text>
        <Text style={styles.dataText}>Z: {gyroscopeData.z.toFixed(2)}</Text>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionText}>Shake to increment counter</Text>
        <Text style={styles.instructionText}>Tilt to change background color</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#d1d5db',
    marginBottom: 40,
    textAlign: 'center',
  },
  dataContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    maxWidth: 350,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  counterText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#10b981',
    textAlign: 'center',
  },
  dataText: {
    fontSize: 16,
    color: '#e5e7eb',
    marginVertical: 4,
    fontFamily: 'monospace',
  },
  instructions: {
    marginTop: 20,
    padding: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginVertical: 4,
  },
});
