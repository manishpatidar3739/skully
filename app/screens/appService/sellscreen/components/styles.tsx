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
    paddingTop: verticalScale(40),
    backgroundColor: colors.primaryThemeGradient,
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
  },
  tabContainerStyle: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.darkGreyColor,
    justifyContent: 'space-between',
    marginHorizontal: verticalScale(25),
    paddingTop: verticalScale(10),
  },
  profileDetialView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: verticalScale(15),
  },
  profileViewContainer: {
    borderWidth: 1,
    borderRadius: verticalScale(50),
    width: verticalScale(95),
    height: verticalScale(95),
    justifyContent: 'center',
    alignItems: 'center',
  },
  userProfileStyle: {
    width: verticalScale(85),
    height: verticalScale(85),
    borderRadius: verticalScale(50)
  },
  reviewProfile: {
    width: verticalScale(40),
    height: verticalScale(40),
    justifyContent: 'center',
    alignItems: 'center'
  },
  helloUserTextStyle: {
    fontSize: verticalScale(16),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  borderStyles: {
    width: '90%',
    height: 1,
    alignSelf:'center',
    marginVertical: verticalScale(10),
  },
  userNameTextStyle: {
    fontSize: verticalScale(20),
    fontFamily: fonts.heavy,
    textTransform: 'capitalize'
  },
  userNameReviewTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(14),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  tabContain: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  listContain: {
    margin: verticalScale(5),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    fontFamily: fonts.normal,
    color: colors.blackCommonColor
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
    position: 'absolute',
    right: 10,
    top: 10
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(10),
    textTransform: 'capitalize',
    width: verticalScale(100),
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  likesFlatListContentStyle: {
    paddingHorizontal: verticalScale(15),
  },
  flatListContentStyle: {
    justifyContent: "center",
    alignItems: "center",
  },
  contentTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
  },
  seeAllIconStyle: {
    width: verticalScale(16),
    height: verticalScale(16),
    tintColor: colors.primaryRedColor
  },
  touchlikeIconStyle: {
    width: verticalScale(30),
    height: verticalScale(30),
    position: 'absolute',
    right: 0,
    top: 0
  },
  contentTitleStyle: {
    fontSize: verticalScale(16),
    fontFamily: fonts.heavy,
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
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
  // Reviews
  reviewMainContainer: {
    flex: 1,
    paddingHorizontal: verticalScale(20)
  },
  reviewContain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(20)
  },
  ratingTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(22),
    fontFamily: fonts.medium
  },
  rateProfileView: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  reviewCountContainer: {
    right: verticalScale(10)
  },
  reviewCountText: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(21),
    fontFamily: fonts.medium
  },
  reviewTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  rightArrowImage: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  mostRecentText: {
    paddingVertical: verticalScale(10),
    color: colors.blackCommonColor,
    fontSize: verticalScale(16),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4)
  },
  reviewsItemContainer: {
    flexDirection: 'row',
    paddingTop: verticalScale(10),
  },
  ratingReviewsContain: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  starRatingView: {
    paddingLeft: verticalScale(10),
    width: '88%'
  },
  dateTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(12),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(4),
  },
  reviewDescription: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.normal,
    paddingTop: verticalScale(10)
  },
  mainImageHeaderBack: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.secondaryTabColor
  },
  youtStoreText: {
    color: colors.commonWhiteColor,
    fontFamily: fonts.heavy,
    fontSize: verticalScale(20)
  },
  buttonContainer: {
    flex: 1,
    paddingHorizontal: verticalScale(20)
  },
  deletModalMainContainer: {
    height: verticalScale(390),
    backgroundColor: colors.commonWhiteColor,
  },
  firstContainPayment: {
    height: '13%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondContainPayment: {
    marginTop: verticalScale(30),
  },
  skullyBlanceCard: {
    height: DimensionsScale.height / 4,
    width: '100%',
    alignSelf: 'center'
  },
  cardBalanceView: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center'
  },
  skullyBalanceText: {
    fontFamily: fonts.light,
    color: colors.commonWhiteColor,
    fontSize: verticalScale(11)
  },
  createNewButtonStyle: {
    alignSelf: 'center',
    paddingVertical: verticalScale(11),
    width: '85%'
  },
  verifyButtonStyle: {
    alignSelf: 'center',
    paddingVertical: verticalScale(11),
    borderColor: colors.primaryRedColor,
    width: '85%'
  },
  payoutesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10),
    paddingBottom: 0,
    paddingHorizontal: verticalScale(20)
  },
  payoutsTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: colors.blackCommonColor,
    paddingTop: verticalScale(10),
  },
  seeAllTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllMainTextStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(12),
    color: colors.primaryRedColor
  },
  mainSeeAllImage: {
    width: verticalScale(14),
    height: verticalScale(14),
    tintColor: colors.primaryRedColor
  },
  payoutsItemStyle: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(95),
    padding: verticalScale(10),
    borderRadius: verticalScale(6),
    paddingHorizontal: verticalScale(10),
    marginVertical: verticalScale(5),
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  mainPayoutsCardStyle: {
    flexDirection: 'row'
  },
  paymentSuccessStyle: {
    width: verticalScale(20),
    height: verticalScale(20),
    top: verticalScale(10)
  },
  payoutsMainView: {
    paddingLeft: verticalScale(10)
  },
  payoutsViewSuccessContain: {
    flexDirection: 'row',
    width: '68%',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10)
  },
  paymentSuccessText: {
    fontFamily: fonts.heavy,
    color: colors.blackCommonColor
  },
  mainSeeAllPayoutsView: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 2,
    justifyContent: 'flex-end'
  },
  dateGreyTextStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12)
  },
  cardLastDigitNumberStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12),
    paddingVertical: verticalScale(5)
  },
  recentItemView: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(95),
    borderRadius: verticalScale(6),
    marginVertical: verticalScale(5),
    flexDirection: 'row',
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
  hatRecentSaleView: {
    flex: 1.2
  },
  hatImageStyles: {
    width: verticalScale(60),
    height: verticalScale(95),
    borderTopLeftRadius: verticalScale(6),
    borderBottomLeftRadius: verticalScale(6)
  },
  recentSaleTextContainer: {
    paddingLeft: verticalScale(10),
    flex: 4.8
  },
  recentSalesUserView: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10)
  },
  mainPaymentSettingContainer: {
    backgroundColor: colors.commonWhiteColor,
    padding: 10,
    borderRadius: verticalScale(6),
    marginVertical: verticalScale(10),
    marginHorizontal: verticalScale(20)
  },
  bankAccountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(5)
  },
  bankAccountImageContain: {
    flex: 5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankAccountTextStyle: {
    paddingLeft: verticalScale(10),
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  bankAccountimageStyle: {
    width: verticalScale(25),
    height: verticalScale(25)
  },
  rightArrowContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  rightIconStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  crossImageStyle: {
    width: verticalScale(18),
    height: verticalScale(18)
  },
  modalSecondContainer: {
    flex: 5.5,
    alignItems: 'center',
    paddingBottom: verticalScale(30),
  },
  welcomeTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(17),
    color: colors.blackCommonColor
  },
  termsandconditiontext: {
    fontFamily: fonts.light,
    fontSize: verticalScale(15),
    textAlign: 'center',
    paddingHorizontal: verticalScale(30),
    paddingVertical: verticalScale(15),
    color: colors.blackCommonColor

  },
  readTermsOfServicesStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(15),
    left: verticalScale(10),
    color: colors.blackCommonColor

  },
  termsOfServiceStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(15),
    color: colors.primaryRedColor,
    textAlign: 'center',
    paddingHorizontal: verticalScale(30),
    paddingVertical: verticalScale(5),
    textDecorationLine: 'underline'
  },
  firstModalContainer: {
    flex: 0.5,
    padding: 20,
    alignItems: 'flex-end',
  },
  cardContainer: {
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
    backgroundColor: colors.commonWhiteColor,
    width: '90%',
    borderRadius: verticalScale(10),
    padding: verticalScale(20),
    paddingVertical: verticalScale(12),
    position: 'absolute',
    bottom: -50,
    marginBottom: verticalScale(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  priceTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(16),
    color: '#6BC874',
    textAlign:'center'
  },
  skeletonStyle: {
    width: '90%',
    height: verticalScale(80),
    marginVertical: verticalScale(20),
    marginHorizontal:verticalScale(20),
    alignSelf: 'center'
  },
  priceTextIncomeStyle: {
    fontFamily: fonts.light,
    fontSize: verticalScale(12),
    color: colors.blackCommonColor
  },
  lineStraightStyle: {
    width: verticalScale(20),
    height: verticalScale(60)
  },
  statusTextViewStyle: {
    backgroundColor: '#A1E8A8', 
    width:verticalScale(60),
    height:verticalScale(18), 
    borderRadius: verticalScale(20),
    justifyContent:'center',
    alignItems:'center' 
  },
  statusTextStyle: {
    fontFamily: fonts.heavy, 
    color: colors.greenLabelColor, 
    fontSize: verticalScale(10)
  },
  statusContainer: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingRight: verticalScale(20)
  },
  mainMenuModalView: {
    width: verticalScale(90),
    position: 'absolute',
    right:10,
    top: -30,
    zIndex:99999,
    backgroundColor: colors.commonWhiteColor,
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
},
menuOptionItem: {
    paddingVertical: verticalScale(15),
    alignItems: 'center',
    justifyContent: 'center'
},
menuOptionText: {
    fontFamily: fonts.light,
    color: colors.blackCommonColor
}
});

export default styles;
