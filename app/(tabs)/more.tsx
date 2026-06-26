import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Switch } from 'react-native';

export default function MoreScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <ScrollView style={[
    styles.container,
    { backgroundColor: isDarkMode ? "#121212" : "#F4F7F9" }]}>
      <View style={[
  styles.profileSummaryBlock,
  { backgroundColor: isDarkMode ? "#1E1E1E" : "#FFFFFF" }]}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>PK</Text>
        </View>
        <View style={styles.profileTextContainer}>
          <Text style={styles.profileGreeting}>Hello,</Text>
          <Text style={[styles.profileName,{ color: isDarkMode ? "#FFFFFF" : "#333333" }]}>Parneet Kaur</Text>
        </View>
        <View style={[
  styles.menuGroup,
  { backgroundColor: isDarkMode ? "#1E1E1E" : "#FFFFFF" }]}></View>
      </View>

      <Text style={styles.sectionHeader}>Preferences & Settings</Text>

      {/* Bonus Rubric Requirement: Dark Mode Toggle Layout Structure */}
      <View style={styles.settingCardRow}>
        <View style={styles.settingLeftColumn}>
          <Text style={styles.settingTitle}>Enable Dark Theme</Text>
          <Text style={styles.settingDescription}>Toggle background canvas coloring values</Text>
        </View>
        <Switch
          value={isDarkMode}
          onValueChange={(value) => setIsDarkMode(value)}
          trackColor={{ false: '#D1D1D1', true: '#B3E5FC' }}
          thumbColor={isDarkMode ? '#0051a2' : '#F4F4F4'}
        />
      </View>

      {/* Standard App Navigation Options */}
      <View style={[
  styles.menuGroup,
  { backgroundColor: isDarkMode ? "#1E1E1E" : "#FFFFFF" }]}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Profile & Contact Information</Text>
          <Text style={styles.arrowIcon}>➔</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Privacy & Security Settings</Text>
          <Text style={styles.arrowIcon}>➔</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Find a Branch or ATM Location</Text>
          <Text style={styles.arrowIcon}>➔</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuItemText}>Legal Terms & Disclosure Documents</Text>
          <Text style={styles.arrowIcon}>➔</Text>
        </TouchableOpacity>
      </View>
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
  profileSummaryBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#0051a2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileTextContainer: {
    marginLeft: 14,
  },
  profileGreeting: {
    fontSize: 13,
    color: '#777777',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  sectionHeader: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 10,
    fontWeight: '500',
    paddingHorizontal: 4,
  },
  settingCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  settingLeftColumn: {
    flex: 1,
    paddingRight: 8,
  },
  settingTitle: {
    fontSize: 15,
    color: '#333333',
    fontWeight: '600',
  },
  settingDescription: {
    fontSize: 12,
    color: '#777777',
    marginTop: 2,
  },
  menuGroup: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#EBEBEB',
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  menuItemText: {
    fontSize: 15,
    color: '#333333',
    fontWeight: '500',
  },
  arrowIcon: {
    fontSize: 14,
    color: '#0051a2',
  },
});
