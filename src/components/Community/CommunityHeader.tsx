import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StyleProp, ViewStyle } from 'react-native';

interface CommunityHeaderProps {
  onCreatePress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export const CommunityHeader: React.FC<CommunityHeaderProps> = ({ 
  onCreatePress,
  style 
}) => {
  return (
    <View style={[styles.header, style]}>
      <Text style={styles.title}>Community</Text>
      <TouchableOpacity 
        style={styles.createButton} 
        onPress={onCreatePress}
        accessibilityRole="button"
        accessibilityLabel="Create new community"
        accessibilityHint="Opens form to create a new community"
      >
        <Text style={styles.createButtonText}>+</Text>
      </TouchableOpacity>    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
  },
  createButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FF6B00',
    justifyContent: 'center',
    alignItems: 'center',
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
});
