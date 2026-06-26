import React from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#0051a2',
        tabBarInactiveTintColor: '#666666',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        headerStyle: { backgroundColor: '#0051a2' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color }) => <Text style={[styles.tabIcon, { color }]}>H</Text>,
        }}
      />

      <Tabs.Screen
        name="accounts"
        options={{
          title: 'Accounts',
          headerShown: false,
          tabBarIcon: ({ color }) => <Text style={[styles.tabIcon, { color }]}>A</Text>,
        }}
      />

      <Tabs.Screen
        name="alertTab"
        options={{
          title: '^',
          tabBarButton: () => (
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.yellowCenterButton}
              onPress={() => Alert.alert("Alert Button pressed")}
            >
              <Text style={styles.yellowButtonText}>^</Text>
            </TouchableOpacity>
          ),
        }}
      />

      <Tabs.Screen
        name="moveMoney"
        options={{
          title: 'Move Money',
          tabBarIcon: ({ color }) => <Text style={[styles.tabIcon, { color }]}>$</Text>,
        }}
      />

      <Tabs.Screen
        name="more"
        options={{
          title: 'More',
          tabBarIcon: ({ color }) => <Text style={[styles.tabIcon, { color }]}>=</Text>,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 70,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EBEBEB',
    paddingBottom: 10,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  tabIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  yellowCenterButton: {
    top: -15, 
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFD200',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
    marginHorizontal: 10,
  },
  yellowButtonText: {
    color: '#000000',
    fontSize: 20,
    fontWeight: 'bold',
  },
});