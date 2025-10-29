import * as Contacts from 'expo-contacts';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function AddFriendScreen() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
        });
        setContacts(data);
      } else {
        Alert.alert('Permission Denied', 'Cannot access contacts.');
      }
      setLoading(false);
    })();
  }, []);

  const handleAddFriend = (contact) => {
    // Here, you’d connect to your backend or logic to actually add the friend
    Alert.alert('Friend Added!', `You added ${contact.name}.`);
  };

  if (loading) {
    return <ActivityIndicator style={{ flex: 1, justifyContent: 'center' }} />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Add Friends from Contacts</Text>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.contact}
            onPress={() => handleAddFriend(item)}
          >
            <Text style={styles.name}>{item.name}</Text>
            {item.phoneNumbers && item.phoneNumbers.length > 0 && (
              <Text style={styles.phone}>{item.phoneNumbers[0].number}</Text>
            )}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginVertical: 16, color: '#3366cc' },
  contact: {
    padding: 16,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  name: { fontSize: 18, color: '#222', fontWeight: 'bold' },
  phone: { fontSize: 16, color: '#888' },
});
