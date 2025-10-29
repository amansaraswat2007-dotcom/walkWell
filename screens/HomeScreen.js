import { Button, StyleSheet, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  // ...your existing hooks/code...

  return (
    <View style={styles.container}>
      {/* ...existing UI... */}
      <Button
        title="Add Friend"
        onPress={() => navigation.navigate('AddFriend')}
      />
      {/* ...other buttons/components... */}
    </View>
  );
}

// ...your existing styles...


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f9ff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 32,
    borderRadius: 24,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3366cc',
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    color: '#888',
    marginBottom: 24,
  },
  steps: {
    fontSize: 22,
    color: '#333',
    marginBottom: 8,
  },
  points: {
    fontSize: 22,
    color: '#228B22',
    marginBottom: 8,
  },
  value: {
    fontWeight: 'bold',
    color: '#222',
  }
});
