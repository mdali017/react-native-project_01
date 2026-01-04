import { Image, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const FancyCard = () => {
  return (
    <View>
      <Text style={styles.headingText}>Treading Places</Text>
      <View style={[styles.card, styles.elevatedCard]}>
        <Image
          style={styles.cardImage}
          source={{
            uri: 'https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg',
          }}
        />
        <View style={styles.cardbody}>
          <Text style={styles.cardTitle}>Beautiful Sunset</Text>
          <Text style={styles.cardLabel}>By John Doe</Text>
          <Text style={styles.cardDescription}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </View>
      </View>
    </View>
  );
};

export default FancyCard;

const styles = StyleSheet.create({
  headingText: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  card: {
    width: 350,
    height: 360,
    borderRadius: 6,
    marginVertical: 12,
    marginHorizontal: 16,
  },
  elevatedCard: {
    backgroundColor: '#fff',
    color: '#000',
    shadowOffset: { width: 1, height: 1 },
  },
  cardImage: {
    height: 200,
    width: '100%',
    marginBottom: 8,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 15,
  },
  cardbody: {
    flex: 1,
    flexGrow: 1,
    paddingHorizontal: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#333',
  },
});
