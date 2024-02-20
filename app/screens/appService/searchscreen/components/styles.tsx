import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import { Platform } from "react-native";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1
    },
    firstContainerStyle: {
        flex: 0.6,
        justifyContent: 'flex-end',
        backgroundColor: colors.primaryThemeGradient,
        // paddingHorizontal: verticalScale(10),
        // paddingHorizontal: verticalScale(10),
        paddingBottom: verticalScale(8),

    },
    secondContainer: {
        flex: 5.4,
        backgroundColor: colors.primaryThemeGradient,
    },
    mainInputContainer: {
        borderColor: colors.darkGreyColor,
        width: '100%',
        borderWidth: 1.3,
        bottom: verticalScale(10),
        height: verticalScale(42),
        paddingVertical: Platform.OS == 'ios' ? 13 : 0
    },
    rightIconStylesInput: {
        height: verticalScale(20),
        width: verticalScale(20),
    },
    borderStyles: {
        width: '90%',
        height: 1.5,
        marginVertical: verticalScale(10),
        marginHorizontal: verticalScale(20),
        alignSelf: 'center'
    },
    flatListContentStyle: {
        paddingHorizontal: verticalScale(20),
    },
    listContain: {
        margin: verticalScale(5)
    },
    nofilterData: {
        fontFamily: fonts.heavy,
        fontSize: verticalScale(16),
        textAlign: 'center',
        color: colors.blackCommonColor,
    },
    imageMainContain: {
        height: DimensionsScale.width * 0.3 - verticalScale(10),
    },
    mainHatImageStyle: {
        width: DimensionsScale.width * 0.3 - 10,
        height: DimensionsScale.width * 0.3 - 10,
        borderRadius: verticalScale(8),
    },
    likeIconStyle: {
        width: verticalScale(22),
        height: verticalScale(22),
    },
    touchlikeIconStyle: {
        width: verticalScale(30),
        height: verticalScale(30),
        position: 'absolute',
        right: 0,
        top: 10
    },
    contentMainTitle: {
        fontSize: verticalScale(13),
        color: colors.blackCommonColor,
        fontFamily: fonts.light,
        lineHeight: 20,
        paddingTop: verticalScale(5),
        textTransform: 'capitalize',
        width: verticalScale(100)
    },
    hatPriceStyle: {
        fontSize: verticalScale(15),
        color: colors.blackCommonColor,
        fontFamily: fonts.heavy
    },
    contentTextContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: verticalScale(20),
        paddingVertical: verticalScale(15),
    },
    contentTitleStyle: {
        fontSize: verticalScale(16),
        fontFamily: fonts.heavy,
        color: colors.blackCommonColor,
    },
    seeAllContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    seeAllTextStyle: {
        fontSize: verticalScale(14),
        color: colors.primaryRedColor,
        fontFamily: fonts.light
    },
    seeAllIconStyle: {
        width: verticalScale(16),
        height: verticalScale(16),
        tintColor: colors.primaryRedColor
    },
    lookinForNewMainContain: {
        marginBottom: verticalScale(5),
        marginTop: verticalScale(5),
    },
    rightArrowStyle: {
        width: verticalScale(25),
        height: verticalScale(25),
        position: 'absolute',
        right: 10,
        bottom: 10
    },
    descrptnView: {
        zIndex: 999,
        position: 'absolute',
        left: verticalScale(10),
        top: verticalScale(5)
    },
    mainContainerLookingOffer: {
        position: 'absolute',
    },
    offerMainBoldHeading: {
        fontSize: verticalScale(20),
        fontFamily: fonts.heavy,
        color: colors.commonWhiteColor,
        textTransform: 'capitalize'
    },
    offerUpToText: {
        fontSize: verticalScale(11),
        fontFamily: fonts.light,
        color: colors.commonWhiteColor,
        width: '50%'
    },
    hatImageLookingFor: {
        width: DimensionsScale.width * 0.4 + 10,
        height: DimensionsScale.width * 0.4 + 10,
        borderRadius: verticalScale(8)
    },
    deletModalMainContainer: {
        height: Platform.OS == 'ios' ? '95%' : '98%',
        backgroundColor: colors.secondaryThemeColor,
        borderTopLeftRadius: verticalScale(10),
        borderTopRightRadius: verticalScale(10),
        justifyContent: 'flex-end'
    },
    firstModalContainer: {
        flex: 0.2,
        padding: verticalScale(20),
        alignItems: 'flex-start',
        flexDirection: 'row',
    },
    modalSecondContainer: {
        flex: 4.8,
    },
    buttonContainer: {
        flex: 1,
        paddingHorizontal: verticalScale(20)
    },
    filterSelectedItemContainer: {
        borderRadius: verticalScale(24),
        flexDirection: 'row',
        marginLeft: 5,
        borderWidth: 1,
        alignItems: 'center',
        borderColor: colors.inputLabelColor,
        height: verticalScale(24),
        paddingHorizontal: verticalScale(5),
    },
    filterCrossImage: {
        width: verticalScale(16),
        height: verticalScale(16)
    },
    filterButtonMain: {
        marginVertical: 0,
        width: '35%',
        alignSelf: 'flex-start',
        paddingVertical: verticalScale(10),
        flexDirection: 'row',
        alignItems: 'center',
    },
    filterSelectedText: {
        fontFamily: fonts.light,
        paddingLeft: 4,
        fontSize: verticalScale(12),
        color: colors.blackCommonColor
    },
    filterFlatListContentStyle: {
        paddingHorizontal: verticalScale(15),
    },
});

export default styles;
