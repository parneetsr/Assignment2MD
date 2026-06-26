import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import QuickActionCards from "../../components/QuickActionCards";
import RbcHeader from "../../components/RbcHeader";

export default function RbcClonedApp() {
  // Mock accounts data model for list parsing
  const accounts = [
    { name: 'Chequing (2818)', balance: '18,505.20' },
    { name: 'Savings (2800)', balance: '0.00' },
    { name: 'VISA (4742)', balance: '-58.89' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0051a2" />
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* RBC Header Component */}
        <RbcHeader />
        
        {/* Action Boxes Row */}
        <QuickActionCards />

        {/* Dynamic Accounts Overview Card Setup */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Accounts Overview</Text>
            <Text style={styles.moreOptions}>:</Text>
          </View>

          <View style={styles.listContainer}>
            {accounts.map((acc, index) => (
              /* 💡 FIXED: Uses an absolute URL path layout structure to fix unmatched routing errors */
              <Link
                key={index}
                href={`/productDetails?accountName=${encodeURIComponent(acc.name)}&balance=${acc.balance}`}
                asChild
              >
                <TouchableOpacity style={styles.accountItemRow} activeOpacity={0.7}>
                  <Text style={styles.accountName}>{acc.name}</Text>
                  <View style={styles.balanceContainer}>
                    <Text style={styles.accountBalance}>${acc.balance}</Text>
                    <Text style={styles.arrowIcon}>➔</Text>
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>

          <View style={styles.linksRow}>
            <TouchableOpacity><Text style={styles.linkText}>Open an account</Text></TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity><Text style={styles.linkText}>View all</Text></TouchableOpacity>
          </View>
        </View>

        {/* Needs Attention Warning Section */}
        <Text style={styles.blockHeader}>Needs Attention</Text>
        <View style={styles.attentionCard}>
          <View style={styles.attentionRow}>
            <View style={styles.scamTitleContainer}>
              <Text style={styles.scamLabel}>NOTICE:</Text>
              <Text style={styles.scamTitle}>Don't fall for a bank impersonation scam</Text>
            </View>
            <Text style={styles.dropdownArrow}>v</Text>
          </View>
          <Text style={styles.scamBody}>
            RBC will NEVER ask you to send money or give your verification codes to anyone.
          </Text>
        </View>

        {/* What's New Section */}
        <View style={styles.whatsNewContainer}>
          <Text style={styles.whatsNewText}>What's new in RBC Mobile</Text>
          <View style={styles.blueInfoCircle}>
            <Text style={styles.blueInfoText}>?</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#F4F7F9" 
  },
  scrollContent: { 
    paddingBottom: 40 
  },
  blockHeader: { 
    fontSize: 16, 
    color: "#555555", 
    paddingHorizontal: 16, 
    marginBottom: 8, 
    marginTop: 14 
  },
  sectionContainer: { 
    backgroundColor: '#FFFFFF', 
    paddingVertical: 12, 
    marginBottom: 16, 
    borderBottomWidth: 1, 
    borderTopWidth: 1, 
    borderColor: '#EBEBEB' 
  },
  sectionHeaderRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    paddingHorizontal: 16, 
    paddingBottom: 12 
  },
  sectionTitle: { 
    fontSize: 16, 
    color: '#555555', 
    fontWeight: '400' 
  },
  moreOptions: { 
    fontSize: 16, 
    color: '#555555', 
    fontWeight: 'bold' 
  },
  listContainer: { 
    borderTopWidth: 1, 
    borderTopColor: '#EBEBEB' 
  },
  accountItemRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 16, 
    paddingHorizontal: 16, 
    borderBottomWidth: 1, 
    borderBottomColor: '#EBEBEB' 
  },
  accountName: { 
    fontSize: 15, 
    color: '#333333', 
    fontWeight: '500' 
  },
  balanceContainer: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  accountBalance: { 
    fontSize: 15, 
    color: '#333333', 
    marginRight: 12 
  },
  arrowIcon: { 
    fontSize: 14, 
    color: '#0051a2' 
  },
  linksRow: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingTop: 12 
  },
  linkText: { 
    color: '#0051a2', 
    fontSize: 14 
  },
  divider: { 
    width: 1, 
    height: 14, 
    backgroundColor: '#CCCCCC', 
    marginHorizontal: 12 
  },
  attentionCard: { 
    backgroundColor: "#FFFFFF", 
    padding: 16, 
    borderTopWidth: 1, 
    borderBottomWidth: 1, 
    borderColor: "#EBEBEB" 
  },
  /* 💡 FIXED: Changed justifyValue back to standard justifyContent */
  attentionRow: { 
    flexDirection: "row", 
    alignItems: "center", 
    justifyContent: "space-between", 
    marginBottom: 6 
  },
  scamTitleContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    flex: 1, 
    flexWrap: 'wrap' 
  },
  scamLabel: { 
    fontSize: 12, 
    fontWeight: "bold", 
    color: "#A32A2A", 
    marginRight: 6 
  },
  scamTitle: { 
    color: "#A32A2A", 
    fontWeight: "600", 
    fontSize: 14 
  },
  dropdownArrow: { 
    color: "#999999", 
    fontSize: 12, 
    marginLeft: 8 
  },
  scamBody: { 
    color: "#666666", 
    fontSize: 13, 
    lineHeight: 18 
  },
  whatsNewContainer: { 
    flexDirection: "row", 
    alignItems: "center", 
    backgroundColor: "#FFFFFF", 
    paddingVertical: 16, 
    paddingHorizontal: 16, 
    marginTop: 12, 
    borderTopWidth: 1, 
    borderBottomWidth: 1, 
    borderColor: "#EBEBEB" 
  },
  whatsNewText: { 
    fontSize: 16, 
    color: "#555555", 
    marginRight: 6 
  },
  blueInfoCircle: { 
    width: 14, 
    height: 14, 
    borderRadius: 7, 
    backgroundColor: "#0051a2", 
    justifyContent: "center", 
    alignItems: "center" 
  },
  blueInfoText: { 
    color: "#FFFFFF", 
    fontSize: 10, 
    fontWeight: "bold" 
  },
});