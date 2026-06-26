import React from 'react';
import { StyleSheet, Text, View, FlatList, SafeAreaView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function ProductDetails() {
  const { accountName, balance } = useLocalSearchParams<{ accountName: string; balance: string }>();

  const mockTransactions = [
    { id: '1', description: 'Grocery Store #12', date: 'June 25, 2026', amount: '-$45.32' },
    { id: '2', description: 'Payroll Direct Deposit', date: 'June 23, 2026', amount: '+$1,850.00' },
    { id: '3', description: 'Coffee Shop Downtown', date: 'June 22, 2026', amount: '-$6.75' },
    { id: '4', description: 'Online Utilities Payment', date: 'June 20, 2026', amount: '-$120.00' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heroCard}>
        <Text style={styles.heroAccountName}>{accountName || 'Bank Account'}</Text>
        <Text style={styles.heroBalance}>{balance?.startsWith('-') ? '' : '$'}{balance || '0.00'}</Text>
        <Text style={styles.balanceType}>Available Balance</Text>
      </View>

      <Text style={styles.sectionHeader}>Transaction History</Text>

      <FlatList
        data={mockTransactions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.transactionRow}>
            <View style={styles.transactionLeft}>
              <Text style={styles.transactionDesc}>{item.description}</Text>
              <Text style={styles.transactionDate}>{item.date}</Text>
            </View>
            <Text style={[styles.transactionAmount, item.amount.startsWith('+') ? styles.positiveText : styles.negativeText]}>
              {item.amount}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F9' },
  heroCard: { backgroundColor: '#0051a2', paddingVertical: 30, paddingHorizontal: 20, alignItems: 'center' },
  heroAccountName: { color: '#B3E5FC', fontSize: 16, fontWeight: '500', marginBottom: 6 },
  heroBalance: { color: '#FFFFFF', fontSize: 32, fontWeight: 'bold' },
  balanceType: { color: '#E3F2FD', fontSize: 13, marginTop: 4 },
  sectionHeader: { fontSize: 16, color: '#555555', fontWeight: '600', paddingHorizontal: 16, marginTop: 20, marginBottom: 10 },
  listContent: { paddingHorizontal: 16 },
  transactionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#EBEBEB' },
  transactionLeft: { flex: 1, paddingRight: 10 },
  transactionDesc: { fontSize: 15, color: '#333333', fontWeight: '500', marginBottom: 4 },
  transactionDate: { fontSize: 12, color: '#888888' },
  transactionAmount: { fontSize: 15, fontWeight: 'bold' },
  positiveText: { color: '#2E7D32' },
  negativeText: { color: '#333333' },
});