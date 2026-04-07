import { StyleSheet, Platform } from 'react-native';
import { Colors } from '../constants/theme';
import Dimens from '../components/ui/Dimensions';

const { normalize: n, widthPercentageToDP: wp, heightPercentageToDP: hp } = Dimens;

export const registerStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: Colors.surfaceBright,
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: wp('6%'),
        paddingBottom: hp('4%'),
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Platform.OS === 'ios' ? n(10) : n(30),
        marginBottom: n(24),
    },
    logoText: {
        fontSize: n(18),
        fontWeight: '800',
        color: Colors.primary,
        letterSpacing: -0.5,
    },
    logoCircle: {
        width: n(28),
        height: n(28),
        borderRadius: n(14),
        backgroundColor: Colors.surfaceContainerHighest,
    },
    content: {
        flex: 1,
        justifyContent: 'flex-start',
    },
    academicGateway: {
        fontSize: n(12),
        fontWeight: '700',
        color: Colors.tertiary,
        letterSpacing: 2,
        marginBottom: n(12),
        textTransform: 'uppercase',
    },
    title: {
        fontSize: n(32),
        fontWeight: '800',
        color: Colors.onSurface,
        lineHeight: n(38),
        letterSpacing: -0.5,
        marginBottom: n(12),
    },
    subtitle: {
        fontSize: n(16),
        color: Colors.onSurface,
        opacity: 0.8,
        lineHeight: n(24),
        marginBottom: n(36),
    },
    formContainer: {
        width: '100%',
    },
    inputGroup: {
        marginBottom: n(20),
    },
    label: {
        fontSize: n(13),
        fontWeight: '700',
        color: Colors.onSurface,
        opacity: 0.8,
        marginBottom: n(8),
    },
    input: {
        backgroundColor: Colors.surfaceContainerLow,
        paddingHorizontal: n(20),
        height: n(56),
        fontSize: n(15),
        color: Colors.onSurface,
        borderRadius: n(12),
        borderWidth: 1,
        borderColor: 'transparent',
    },
    inputFocused: {
        backgroundColor: Colors.surfaceContainerLow,
        borderColor: Colors.primary,
    },
    dropdownContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    dropdownText: {
        fontSize: n(15),
        color: Colors.onSurface,
    },
    buttonPrimaryOverride: {
        borderRadius: n(28),
        height: n(56),
        backgroundColor: Colors.primary,
        marginTop: n(24),
    },
    loginRedirectContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: n(24),
    },
    loginRedirectText: {
        color: Colors.onSurface,
        opacity: 0.8,
        fontSize: n(14),
    },
    loginRedirectLink: {
        color: Colors.primary,
        fontWeight: '700',
        fontSize: n(14),
        marginLeft: n(6),
    },
    footerContainer: {
        alignItems: 'center',
        marginTop: n(48),
        marginBottom: n(20),
    },
    dividerLine: {
        width: '100%',
        height: n(1),
        backgroundColor: Colors.surfaceContainer,
        marginBottom: n(24),
    },
    footerContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    footerSquare: {
        width: n(16),
        height: n(16),
        borderRadius: n(4),
        backgroundColor: '#b0b0b0',
        marginRight: n(10),
    },
    footerText: {
        fontSize: n(11),
        fontWeight: '700',
        color: '#9ca3af',
        letterSpacing: 1,
    },
});
