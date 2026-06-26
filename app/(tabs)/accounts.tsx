import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import ProductCard from '../../components/ProductCard';

export default function AccountsScreen() {
  const bankingAccounts = [
    { name: 'Chequing (2818)', balance: '18,505.20', type: 'RBC Day to Day Banking' },
    { name: 'Savings (2800)', balance: '0.00', type: 'RBC High Interest eSavings' },
  ];

  const creditCards = [
    { name: 'VISA (4742)', balance: '-58.89', type: 'RBC Avion Visa Infinite' },
  ];

  const renderAccountRows = (accountList: typeof bankingAccounts) => {
    return accountList.map((acc, index) => (
      <Link
        key={index}
        href={`/productDetails?accountName=${encodeURIComponent(acc.name)}&balance=${acc.balance}`}
        asChild
      >
        <TouchableOpacity style={styles.accountItemRow} activeOpacity={0.7}>
          <View style={styles.leftColumn}>
            <Text style={styles.accountName}>{acc.name}</Text>
            <Text style={styles.accountSubtitle}>{acc.type}</Text>
          </View>
          <View style={styles.balanceContainer}>
            <Text style={styles.accountBalance}>${acc.balance}</Text>
            <Text style={styles.arrowIcon}>➔</Text>
          </View>
        </TouchableOpacity>
      </Link>
    ));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <View style={styles.topHeaderSpacer}>
        <Text style={styles.mainScreenTitle}>Accounts</Text>
      </View>

      <Text style={styles.categoryHeader}>Banking</Text>
      <View style={styles.categoryCardGroup}>
        {renderAccountRows(bankingAccounts)}
      </View>

      <Text style={styles.categoryHeader}>Credit Cards</Text>
      <View style={styles.categoryCardGroup}>
        {renderAccountRows(creditCards)}
      </View>

      <Text style={styles.categoryHeader}>Suggested For You</Text>
      <ProductCard 
        title="Open a High Interest eSavings Account"
        description="Earn bonus interest values on your deposits for the first 3 months with no minimum balance required."
        actionText="Open Now"
        onPressAction={() => alert("Redirecting to application forms...")}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F7F9' },
  scrollContent: { paddingVertical: 16 },
  topHeaderSpacer: { backgroundColor: '#0051a2', padding: 20, marginBottom: 10 },
  mainScreenTitle: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold' },
  categoryHeader: { fontSize: 14, fontWeight: '600', color: '#555555', textTransform: 'uppercase', paddingHorizontal: 16, marginBottom: 8, marginTop: 12, letterSpacing: 0.5 },
  categoryCardGroup: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#EBEBEB', marginBottom: 16 },
  accountItemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#EBEBEB' },
  leftColumn: { flex: 1 },
  accountName: { fontSize: 15, color: '#333333', fontWeight: '600', marginBottom: 2 },
  accountSubtitle: { fontSize: 12, color: '#777777' },
  balanceContainer: { flexDirection: 'row', alignItems: 'center' },
  accountBalance: { fontSize: 15, color: '#333333', fontWeight: '500', marginRight: 12 },
  arrowIcon: { fontSize: 14, color: '#0051a2' },
});