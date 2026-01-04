import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import FlatCards from './src/components/FlatCards';
import ElevatedCards from './src/components/ElevatedCards';
import FancyCard from './src/components/FancyCard';
import ActionCard from './src/components/ActionCard';
import ContactList from './src/components/ContactList';

const App = () => {
  return (
    <ScrollView>
      <Text style={styles.text}>Welcome To Project One !!</Text>
      <FlatCards />
      <ElevatedCards />
      <FancyCard />
      <ContactList />
      <ActionCard />

      {/* video number 16: time: 2:51 */}
    </ScrollView>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
    color: '#4e4c4cff',
  },
});
