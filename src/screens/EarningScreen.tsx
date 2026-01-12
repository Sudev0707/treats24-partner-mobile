import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const EarningScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Earnings</Text>
      <Text>View and manage your earnings here.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
});

export default EarningScreen;
