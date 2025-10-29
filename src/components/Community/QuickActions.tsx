import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, useWindowDimensions } from 'react-native';

interface QuickActionButtonProps {
  emoji: string;
  text: string;
  onPress?: () => void;
  style?: any;
}

export const QuickActionButton: React.FC<QuickActionButtonProps> = ({ 
  emoji, 
  text, 
  onPress,
  style 
}) => {
  const { width } = useWindowDimensions();
  const buttonWidth = (width - 60) / 2; // 60 accounts for paddingHorizontal (20*2) + gap (12*2) + some margin
  
  return (
    <TouchableOpacity style={[styles.quickActionButton, { width: buttonWidth }, style]} onPress={onPress}>
      <Text style={styles.quickActionEmoji}>{emoji}</Text>
      <Text style={styles.quickActionText}>{text}</Text>
    </TouchableOpacity>
  );
};

interface QuickActionsProps {
  actions: Array<{
    id: string;
    emoji: string;
    text: string;
    onPress?: () => void;
  }>;
  style?: any;
}

export const QuickActions: React.FC<QuickActionsProps> = ({ 
  actions, 
  style 
}) => {
  return (
    <View style={[styles.quickActionsContainer, style]}>
      {actions.map((action) => (
        <QuickActionButton
          key={action.id}
          emoji={action.emoji}
          text={action.text}
          onPress={action.onPress}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  quickActionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
  },
  quickActionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
    textAlign: 'center',
  },
});
