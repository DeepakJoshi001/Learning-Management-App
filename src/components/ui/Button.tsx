import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  isLoading = false,
  variant = 'primary',
  icon,
  disabled = false,
  className = '',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'secondary':
        return 'bg-[#2a2a2a] border border-[#333]';
      case 'outline':
        return 'bg-transparent border border-[#a3b18a]';
      default:
        return 'bg-[#a3b18a]';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'outline':
        return 'text-[#a3b18a]';
      case 'secondary':
        return 'text-white';
      default:
        return 'text-[#1e1e1e]';
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={disabled || isLoading}
      onPress={onPress}
      className={`h-14 rounded-xl flex-row items-center justify-center px-6 ${getVariantStyles()} ${disabled ? 'opacity-50' : ''} ${className}`}
    >
      {isLoading ? (
        <ActivityIndicator color={variant === 'primary' ? '#1e1e1e' : '#a3b18a'} />
      ) : (
        <>
          {icon && (
            <Ionicons 
              name={icon} 
              size={20} 
              color={variant === 'primary' ? '#1e1e1e' : variant === 'outline' ? '#a3b18a' : 'white'} 
              className="mr-2" 
            />
          )}
          <Text className={`text-base font-bold uppercase tracking-wider ${getTextColor()}`}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};
