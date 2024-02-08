import { Dimensions, StyleSheet } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";

export const windowWidth = Dimensions.get("window").width;
export const windowHeight = Dimensions.get("window").height;
const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  headerContainer: {
    flex: 0.7,
    flexDirection: 'row',
    paddingBottom: verticalScale(15),
    backgroundColor: colors.primaryThemeGradient,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  imageHeaderContainer: {
    flex: 0.7,
    flexDirection: 'row',
    paddingBottom: verticalScale(15),
    backgroundColor: colors.primaryThemeGradient,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: verticalScale(20),
  },
  secondContainer: {
    flex: 5.3,
    backgroundColor: colors.primaryThemeGradient,
  },
  imageSecondContainer: {
    flex: 4.6,
    backgroundColor: colors.primaryThemeGradient,
  },
  footerContainer: {
    flex: 0.7,
    backgroundColor: colors.secondaryTabColor,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: verticalScale(20)
  },
  mobileMainContainer: {
    width: "100%",
    marginVertical: 4,
  },
  mobileNumberlabel: {
    color: colors.blackCommonColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  mainMobileContain: {
    flexDirection: 'row',
    borderWidth: 1.3,
    borderRadius: verticalScale(6),
  },
  mobileCodeView: {
    // flex: 1,
    flexDirection: 'row',
    height: verticalScale(42),
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: verticalScale(10),
  },
  countryCodeText: {
    fontSize: verticalScale(14),
    color: colors.darkGreyColor,
    fontFamily: fonts.heavy,
  },
  mobileContainLineView: {
    width: 1.2,
    height: '100%',
  },
  textInputMobileView: {
    flex: 1,
    justifyContent: 'center'
  },
  mobileNumberTextInput: {
    fontSize: verticalScale(15),
    color: colors.blackCommonColor,
    flexDirection: "row",
    alignItems: "center",
    fontFamily: fonts.light,
    paddingLeft: verticalScale(10),
    height: verticalScale(42),
    justifyContent: "center",
    marginTop: verticalScale(3),
  },
  error: {
    fontSize: verticalScale(14),
    color: colors.commonRedColor,
    marginLeft: 7,
    marginTop: verticalScale(7),
    fontFamily: fonts.medium,
  },
  dropdownContainer: {
    paddingHorizontal: 20,
    width: '95%',
    paddingVertical: verticalScale(5)
  },
  boxContainer: {
    flexDirection: 'row',
    width: '100%',
    alignItems:'center',
    justifyContent:'center'
  },
  buttonContainer: {
    flex: 3,
    marginVertical: verticalScale(10)
  },
  buttonStyle: {
    paddingHorizontal: 20,
    width: '95%'
  },
  buttonConfirmStyle: {
    paddingHorizontal: 20,
    width: '52%',
  },
  imageUploadView: {
    flex: 1.5,
    paddingHorizontal: verticalScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: verticalScale(30)
  },
  uploadSquareContainer: {
    paddingLeft: 10,
    height: '100%',
    width: '100%',
    paddingVertical: verticalScale(15),
    marginBottom: 10,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.inputLabelColor,
    borderRadius: 5,
    borderTopColor: colors.inputLabelColor,
    alignItems: 'center',
    justifyContent: 'center'
  },
  imageUploadStyle: {
    width: verticalScale(88),
    height: verticalScale(88)
  },
  imageUploadDescripton: {
    color: colors.darkGreyColor,
    fontSize: verticalScale(12),
    paddingTop: verticalScale(35),
    fontFamily: fonts.light
  },
  mainFormikContainer: {
    paddingHorizontal: verticalScale(20),
    flex: 4.5,
    paddingTop: verticalScale(20)
  },
  uploadStyle: {
    width: '45%',
    alignSelf: 'center'
  },
  currentIndexView: {
    height: verticalScale(30),
    borderRadius: verticalScale(20),
    backgroundColor: colors.commonWhiteColor,
    alignItems: 'center',
    opacity: 0.7,
    justifyContent: 'center',
    width: verticalScale(40)
  },
  currentIndexLabel: {
    fontFamily: fonts.light,
    fontSize: verticalScale(14),
    color: colors.blackCommonColor
  },
  containerImageGrid: {
    flex: 1,
    marginVertical: verticalScale(10),
    marginHorizontal: verticalScale(10)
  },
  itemGrid: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    marginVertical: verticalScale(3)
  },
  itemInvisible: {
    backgroundColor: 'transparent',
  },

  innerItem: {
    flex: 1,
    position: 'absolute',
    zIndex: 999,
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    backgroundColor: colors.primaryRedColor,
    opacity: 0.5
  },
  tickContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },

  flatListContentStyle: {
    justifyContent: "space-between",
  },
  listContain: {
    margin: verticalScale(5)
  },
  imageMainContain: {
    height: verticalScale(95)
  },
  mainHatImageStyle: {
    width: verticalScale(120),
    height: verticalScale(117),
    borderRadius: verticalScale(6)
  },

  deletModalMainContainer: {
    height: verticalScale(390),
    backgroundColor: colors.commonWhiteColor,
  },
  firstModalContainer: {
    flex: 0.5,
    padding: 20,
    alignItems: 'flex-end',
  },
  firstContainPayment: {
    height: '13%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondContainPayment: {
    marginTop: verticalScale(30),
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
  borderStyles: {
    width: '90%',
    height: 1,
    alignSelf:'center',
    marginVertical: verticalScale(10),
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
    marginBottom: verticalScale(15),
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
},



box: {
  height: verticalScale(110),
  width: verticalScale(110),
  borderWidth: 0.5,
  borderRadius: 5,
  justifyContent: 'center',
  alignItems: 'center',
  borderColor:colors.blackCommonColor
},
itemText: {
  color: 'white',
  fontSize: 20,
}
});

export default styles;
