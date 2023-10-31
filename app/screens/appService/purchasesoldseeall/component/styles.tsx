import { Dimensions, StyleSheet } from "react-native";
import { Platform } from "react-native";
import { colors } from "../../../../theme/colors";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { DimensionsScale } from "../../../../theme/Dimensions";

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
  },
  secondContainer: {
    flex: 5.4,
    backgroundColor: colors.primaryThemeGradient,
    paddingTop: verticalScale(20),
  },
  listContain: {
    margin: verticalScale(5),
  },
  tabTextStyle: {
    fontSize: verticalScale(17),
    fontFamily: fonts.normal
  },
  imageMainContain: {
    height: DimensionsScale.width * 0.3 - verticalScale(10),
  },
  mainHatImageStyle: {
    width: DimensionsScale.width * 0.3 - verticalScale(12),
    height: DimensionsScale.width * 0.3 - verticalScale(15),
    borderRadius: verticalScale(8)
  },
  mainListHatImageStyle: {
    width: DimensionsScale.width * 0.3 - 10,
    height: DimensionsScale.width * 0.3 - 10,
    borderRadius: verticalScale(8)
  },
  likeIconStyle: {
    width: verticalScale(22),
    height: verticalScale(22),
    position: 'absolute',
    right: 5,
    top: 5
  },
  contentMainTitle: {
    fontSize: verticalScale(13),
    color: colors.blackCommonColor,
    fontFamily: fonts.light,
    lineHeight: 20,
    paddingTop: verticalScale(5),
    width: verticalScale(100),
    textTransform:'capitalize'
  },
  hatPriceStyle: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    fontFamily: fonts.heavy
  },
  likesFlatListContentStyle: {
    paddingHorizontal: verticalScale(25),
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
  listDataView: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: verticalScale(10),
    backgroundColor: colors.commonWhiteColor,
    borderRadius: verticalScale(6),
    paddingHorizontal: verticalScale(20),
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(5)
  },
  likeUnLikeImage: {
    width: verticalScale(22),
    height: verticalScale(22),
    position: 'absolute',
    right: 5,
    top: 5
  },
  contentSecondData: {
    width: '70%',
    paddingLeft: verticalScale(10),
    height: DimensionsScale.width * 0.3 - verticalScale(10),
  },
  contentTitle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    textTransform: 'capitalize'
  },
  contentDescription: {
    fontFamily: fonts.light,
    fontSize: verticalScale(12),
    paddingTop: verticalScale(3),
    color: colors.blackCommonColor
  },
  touchlikeIconStyle: {
    width: verticalScale(30),
    height: verticalScale(30),
    position: 'absolute',
    right: 0,
    top: 0,
  },
  priceTextStyle: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(14),
    paddingVertical: verticalScale(2),
    paddingBottom: verticalScale(18),
    color: colors.blackCommonColor
  },
  addToCarytMainView: {
    flexDirection: 'row',
    bottom: verticalScale(10),
  },
  buyNowView: {
    justifyContent: 'center',
    alignItems: 'center',
    width: verticalScale(90),
    height: verticalScale(35),
    borderRadius: 6,
    backgroundColor: colors.primaryRedColor
  },
  buyNowText: {
    fontFamily: fonts.heavy,
    fontSize: verticalScale(10),
    color: colors.commonWhiteColor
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
  profileStyle: {
    width: verticalScale(37),
    height: verticalScale(37)
  }, 
   borderStyles: {
    width: '100%',
    height: 1,
    marginHorizontal: verticalScale(15),
    alignSelf: 'center',
    marginVertical: verticalScale(10)
  },
  reviewProfile: {
    width: verticalScale(40),
    height: verticalScale(40),
    justifyContent: 'center',
    alignItems: 'center'
  },
  reviewDescription: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(13),
    fontFamily: fonts.light,
    paddingTop: verticalScale(10)
  },
  recentSaleTextContainer: {
    paddingLeft: verticalScale(10),
    flex: 4.8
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
  cardLastDigitNumberStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12),
    paddingVertical: verticalScale(5)
  },
  dateGreyTextStyle: {
    fontFamily: fonts.light,
    color: colors.inputLabelColor,
    fontSize: verticalScale(12)
  },
  seeAllTextView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  recentSalesUserView: {
    flexDirection: 'row',
    width: '95%',
    justifyContent: 'space-between',
    paddingVertical: verticalScale(10)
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
  userNameReviewTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(14),
    fontFamily: fonts.light,
    paddingTop: verticalScale(4)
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
  dateTextStyle: {
    color: colors.blackCommonColor,
    fontSize: verticalScale(12),
    fontFamily: fonts.light,
    paddingTop: verticalScale(4),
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

  recentItemView: {
    backgroundColor: colors.commonWhiteColor,
    height: verticalScale(95),
    borderRadius: verticalScale(6),
    marginVertical: verticalScale(5),
    marginHorizontal:verticalScale(20),
    flexDirection: 'row',
    elevation: 5,
    shadowColor: colors.primaryRedColor, // Shadow color
    shadowOffset: { width: 4, height: 1 }, // Shadow offset (x, y)
    shadowOpacity: 0.1, // Shadow opacity (0-1)
    shadowRadius: 4, // Shadow radius
  },
});

export default styles;
