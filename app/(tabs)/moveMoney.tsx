import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';

export default function MoveMoneyScreen() {
  const transferOptions = [
    { title: 'Transfer Between My Accounts', description: 'Move funds instantly between checking & savings' },
    { title: 'Send an Interac e-Transfer†', description: 'Send money to anyone using their email or mobile number' },
    { title: 'Pay a Bill', description: 'Make a payment to an established payee' },
    { title: 'Manage Payees', description: 'Add, edit, or delete bill collectors' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.sectionHeader}>Where would you like to move funds?</Text>
      
      {transferOptions.map((option, index) => (
        <TouchableOpacity key={index} style={styles.optionCard} activeOpacity={0.7}>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>{option.title}</Text>
            <Text style={styles.cardDescription}>{option.description}</Text>
          </View>
          <Text style={styles.arrowIcon}>➔</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7F9',
  },
  scrollContent: {
    padding: 16,
  },
  sectionHeader: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 16,
    fontWeight: '500',
  },
  optionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  cardTextContainer: {
    flex: 1,
    paddingRight: 12,
  },
  cardTitle: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '600',
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 13,
    color: '#777777',
    lineHeight: 18,
  },
  arrowIcon: {
    fontSize: 14,
    color: '#0051a2',
  },
});