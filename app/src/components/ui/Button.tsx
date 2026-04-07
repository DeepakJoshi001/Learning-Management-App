import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, ViewStyle, TextStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { buttonStyles as styles } from '../../styles/Button.style';
import { Colors } from '../../constants/theme';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: ButtonVariant;
    icon?: keyof typeof Ionicons.glyphMap;
    isLoading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    textStyle?: TextStyle;
}

export default function Button({
    title,
    onPress,
    variant = 'primary',
    icon,
    isLoading = false,
    disabled = false,
    style,
    textStyle,
}: ButtonProps) {
    const getButtonStyle = () => {
        switch (variant) {
            case 'secondary':
                return [styles.baseButton, styles.secondaryButton, disabled && styles.disabled];
            case 'tertiary':
                return [styles.baseButton, styles.tertiaryButton, disabled && styles.disabled];
            case 'primary':
            default:
                return [styles.baseButton, styles.primaryButton, disabled && styles.disabled];
        }
    };

    const getTextStyle = () => {
        switch (variant) {
            case 'secondary':
                return [styles.baseText, styles.secondaryText];
            case 'tertiary':
                return [styles.baseText, styles.tertiaryText];
            case 'primary':
            default:
                return [styles.baseText, styles.primaryText];
        }
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled || isLoading}
        >
            {isLoading ? (
                <ActivityIndicator color={variant === 'primary' ? Colors.onPrimary : Colors.primary} />
            ) : (
                <>
                    <Text style={[getTextStyle(), textStyle]}>{title}</Text>
                    {icon && (
                        <Ionicons
                            name={icon}
                            size={18}
                            color={variant === 'primary' ? Colors.onPrimary : Colors.primary}
                            style={styles.iconRight}
                        />
                    )}
                </>
            )}
        </TouchableOpacity>
    );
}
