import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface ProductCardProps {
  title: string;
  description: string;
  actionText?: string;
  onPressAction?: () => void;
}

export default function ProductCard({ title, description, actionText = "Learn More", onPressAction }: ProductCardProps) {
  return (
    <View style={styles.cardContainer}>
      <View style={styles.textContainer}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
      <TouchableOpacity style={styles.actionButton} onPress={onPressAction} activeOpacity={0.8}>
        <Text style={styles.actionButtonText}>{actionText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 16, marginHorizontal: 16, marginBottom: 16, borderWidth: 1, borderColor: '#EBEBEB' },
  textContainer: { marginBottom: 14 },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#333333', marginBottom: 6 },
  cardDescription: { fontSize: 13, color: '#666666', lineHeight: 18 },
  actionButton: { backgroundColor: '#0051a2', paddingVertical: 10, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
  actionButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold' },
});