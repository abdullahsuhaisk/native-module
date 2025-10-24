import {
  multiply,
  getDeviceName,
  getSystemVersion,
  getBatteryLevel,
  getDeviceId,
  getModel,
} from 'react-native-legacy-library';
import { Text, View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';

export default function App() {
  const [result, setResult] = useState<number | undefined>();
  const [deviceName, setDeviceName] = useState<string>('');
  const [systemVersion, setSystemVersion] = useState<string>('');
  const [batteryLevel, setBatteryLevel] = useState<number>(0);
  const [deviceId, setDeviceId] = useState<string>('');
  const [model, setModel] = useState<string>('');

  useEffect(() => {
    multiply(3, 7).then(setResult);
    loadDeviceInfo();
  }, []);

  const loadDeviceInfo = async () => {
    try {
      const name = await getDeviceName();
      setDeviceName(name);

      const version = await getSystemVersion();
      setSystemVersion(version);

      const battery = await getBatteryLevel();
      setBatteryLevel(battery);

      const id = await getDeviceId();
      setDeviceId(id);

      const deviceModel = await getModel();
      setModel(deviceModel);
    } catch (error) {
      console.error('Error loading device info:', error);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.section}>
        <Text style={styles.title}>Legacy Library Test</Text>
        <Text style={styles.result}>Multiply Result (3 × 7): {result}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Device Information</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Device Name:</Text>
          <Text style={styles.value}>{deviceName}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Model:</Text>
          <Text style={styles.value}>{model}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>System Version:</Text>
          <Text style={styles.value}>{systemVersion}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Battery Level:</Text>
          <Text style={styles.value}>{(batteryLevel * 100).toFixed(0)}%</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Device ID:</Text>
          <Text style={styles.value} numberOfLines={1} ellipsizeMode="middle">
            {deviceId}
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={loadDeviceInfo}>
          <Text style={styles.buttonText}>Refresh Device Info</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FCFF',
    marginTop: 40,
  },
  content: {
    padding: 20,
  },
  section: {
    marginBottom: 30,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  result: {
    fontSize: 16,
    color: '#666',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#888',
    flex: 2,
    textAlign: 'right',
  },
  button: {
    marginTop: 15,
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
