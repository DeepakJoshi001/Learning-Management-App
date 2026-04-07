import { StyleSheet } from 'react-native';
import Dimens from '../components/ui/Dimensions'; // ✅ adjust path if needed

const {
    normalize,
    widthPercentageToDP: wp,
    heightPercentageToDP: hp,
} = Dimens;

export const buttonStyles = StyleSheet.create({
    /* ================= BASE BUTTON ================= */
    baseButton: {
        height: hp('7%'),
        borderRadius: normalize(10),
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: wp('6%'),
    },

    /* ================= VARIANTS ================= */
    primaryButton: {
        backgroundColor: '#2b3896',
    },

    secondaryButton: {
        backgroundColor: 'transparent',
        borderWidth: normalize(1),
        borderColor: 'rgba(43, 56, 150, 0.2)',
    },

    tertiaryButton: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        height: 'auto',
        paddingHorizontal: 0,
    },

    /* ================= SIZES ================= */
    smallButton: {
        height: hp('5%'),
        paddingHorizontal: wp('4%'),
    },

    mediumButton: {
        height: hp('6%'),
        paddingHorizontal: wp('6%'),
    },

    largeButton: {
        height: hp('7%'),
        paddingHorizontal: wp('8%'),
    },

    fullWidth: {
        width: '100%',
    },

    /* ================= TEXT ================= */
    baseText: {
        fontSize: normalize(16),
        fontWeight: '600',
    },

    smallText: {
        fontSize: normalize(14),
    },

    largeText: {
        fontSize: normalize(18),
    },

    primaryText: {
        color: '#ffffff',
    },

    secondaryText: {
        color: '#2b3896',
    },

    tertiaryText: {
        color: '#2b3896',
    },

    /* ================= ICON ================= */
    iconRight: {
        marginLeft: normalize(8),
        marginTop: normalize(2),
    },

    iconLeft: {
        marginRight: normalize(8),
    },

    /* ================= STATES ================= */
    disabled: {
        opacity: 0.6,
    },

    pressed: {
        opacity: 0.8,
    },

    loading: {
        opacity: 0.7,
    },
});