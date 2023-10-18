import { I18nManager, StyleSheet } from 'react-native';
import { verticalScale } from '../../../../../utils/scale';
import { fonts } from '../../../../../theme/Fonts';
import { DimensionsScale } from '../../../../../theme/Dimensions';
import { colors } from '../../../../../theme/colors';

export const styles = StyleSheet.create({
  mainWrap: {
    justifyContent: 'center',
  },
  container: {
    flexShrink: 1,
    borderWidth: 0.5,
    borderColor: '#EEEEEE',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    elevation: 2,
  },
  flex1: {
    flex: 1,
  },
  flexShrink: {
    flexShrink: 1,
  },
  wrapTop: {
    justifyContent: 'flex-end',
  },
  dropdown: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderColor: '#CDCDCD',
    borderRadius: verticalScale(4),
    paddingHorizontal: verticalScale(8),
    height: verticalScale(20),
    flexDirection: 'row'
    
  },
  title: {
    fontSize: 16,
  },
  item: {
    alignItems:'center',
    justifyContent:'center',
    paddingVertical:8,
    borderBottomWidth:0.2,
    borderBottomColor: colors.secondaryGreyColor
  },
  textItem: {
    flex: 1,
    fontSize: verticalScale(13),
    fontFamily: fonts.medium,
    color:colors.blackCommonColor

  },
  icon: {
    width: 20,
    height: 20,
  },
  input: {
    borderWidth: 0.5,
    borderColor: '#DDDDDD',
    paddingHorizontal: 8,
    marginBottom: 8,
    margin: 6,
    height: 45,
  },
  fullScreen: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
