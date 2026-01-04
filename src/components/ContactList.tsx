import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const ContactList = () => {
  const contacts = [
    {
      id: '1',
      name: 'Alice Johnson',
      phone: '555-1234',
      img: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    },
    {
      id: '2',
      name: 'Bob Smith',
      phone: '555-5678',
      img: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    },
    {
      id: '3',
      name: 'Charlie Brown',
      phone: '555-8765',
      img: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg',
    },
  ];
  return (
    <View>
      <Text style={styles.headingText}>Contact List</Text>
      <ScrollView style={styles.container}>
        {contacts.map(contact => (
          <View key={contact.id} style={styles.contactItem}>
            <Image source={{ uri: contact.img }} style={styles.image} />
            <View style={styles.textContainer}>
              <Text style={styles.name}>{contact.name}</Text>
              <Text style={styles.phone}>{contact.phone}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default ContactList;

const styles = StyleSheet.create({
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    marginVertical: 10,
  },
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    height: 60,
    width: 60,
    borderRadius: 30,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  phone: {
    fontSize: 14,
    color: 'gray',
  },
});
