import { StyleSheet, Text, View } from 'react-native';
import app from "../app.json"

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.line}>Ad: Ayhan Dalkıran</Text>
      <Text style={styles.line}>Numara: G221210020</Text>
      <Text style={styles.line}>Version: {app.expo.version}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  line: {
    fontSize: 15,
    marginBottom: 8,
  },
});
