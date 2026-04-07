import { StyleSheet, Platform } from 'react-native';
import { Colors } from '../constants/theme';

export const loginStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceBright,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    headerTop: {
        marginTop: Platform.OS === 'ios' ? 10 : 30,
        marginBottom: 32,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logoIconBg: {
        backgroundColor: Colors.primary,
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoText: {
        fontSize: 22,
        fontWeight: '800',
        color: Colors.primary,
        marginLeft: 12,
        letterSpacing: -0.5,
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    card: {
        backgroundColor: Colors.onPrimary,
        borderRadius: 24,
        padding: 24,
        shadowColor: "rgba(0, 0, 0, 0.05)",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 1,
        shadowRadius: 20,
        elevation: 4,
        marginBottom: 8,
    },
    academicGateway: {
        fontSize: 12,
        fontWeight: '700',
        color: Colors.tertiary,
        letterSpacing: 2,
        marginBottom: 12,
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 34,
        fontWeight: '800',
        color: Colors.onSurface,
        lineHeight: 40,
        letterSpacing: -0.5,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 17,
        color: Colors.onSurface,
        opacity: 0.8,
        lineHeight: 24,
        marginBottom: 40,
    },
    formContainer: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 13,
        fontWeight: '700',
        color: Colors.onSurface,
        opacity: 0.8,
        marginBottom: 8,
    },
    passwordHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    forgotPassword: {
        fontSize: 13,
        fontWeight: '700',
        color: Colors.tertiary,
    },
    input: {
        backgroundColor: Colors.surfaceContainerHighest,
        paddingHorizontal: 20,
        height: 56,
        fontSize: 16,
        color: Colors.onSurface,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    inputFocused: {
        backgroundColor: Colors.surfaceContainerHighest,
        borderColor: Colors.primary, // Accent color when focused
    },
    buttonSpacing: {
        marginTop: 12,
    },
    buttonPrimaryOverride: {
        borderRadius: 28, // Pill-shaped
        height: 56,
        backgroundColor: Colors.primary,
    },
    buttonSecondaryOverride: {
        borderRadius: 28, // Pill-shaped
        height: 56,
        backgroundColor: Colors.onPrimary, // White button
        borderWidth: 0, // No border, rely on visual structure
        shadowColor: "rgba(0, 0, 0, 0.05)",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 2, // Android shadow
    },
    buttonSecondaryText: {
        color: Colors.primary,
        fontWeight: '700',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 32,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.surfaceContainer, // soft gray
    },
    dividerText: {
        marginHorizontal: 16,
        fontSize: 12,
        color: Colors.onSurface,
        opacity: 0.5,
        fontWeight: '600',
    },
    footer: {
        paddingTop: 30,
        alignItems: 'center',
    },
    footerText: {
        textAlign: 'center',
        fontSize: 13,
        color: Colors.onSurface,
        opacity: 0.6,
        lineHeight: 22,
    },
    footerLink: {
        textDecorationLine: 'underline',
        color: Colors.onSurface,
        opacity: 0.8,
    },
});