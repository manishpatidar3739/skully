// @ts-ignore
import React, { ReactNode, useContext, useState } from 'react'
import { View, Text, StyleSheet, Image, Falsy, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle } from 'react-native'
import { Dropdown, MultiSelect } from './components';
import { verticalScale } from '../../utils/scale';
import { colors } from '../../theme/colors';
import { DimensionsScale } from '../../theme/Dimensions';
import { fonts } from '../../theme/Fonts';
import apiEndPoints from '../../utils/apiEndPoints';
import { apiCall } from '../../utils/httpClient';
import { UserContext } from '../../utils/UserContext';
import { showCustomAlertMessage } from '../showAlertMessage';

interface RNDropDownProps {
  mainContainerStyle?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
  textLabelStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
  dropDownLabelText?: ReactNode;
  dropDownMainStyle?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
  placeHolderMainStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
  data_list?: any;
  placeholder?: string | undefined;
  renderSelectedItem?:any;
  labelField?: any;
  valueField?: any;
  testID?: string | undefined;
  isMultiple?: any;
  isDropDownText?: any;
  notValidWithFormik?: any;
  isError?: any;
  dropDownImageStyle?: any;
  handleValue?: any;
  item?: any;
  currentValued?: any;
  handleCartListing?: any;
}

const DropDownView = (props: RNDropDownProps) => {
  const [selected, setSelected] = useState([]);
  const { productData, userData }: any = useContext(UserContext);

  async function handleQuantityUpdate(params: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "cart_item": { "quantity": params },
        "item_id": props.item.id
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.QUANTITY_UPDATE, data, header);
        if (res.status == 200) {
          props.handleCartListing();
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  return (
    <View testID={props.testID} style={[styles.mainView, props.mainContainerStyle]} >
          <Dropdown
            selectedTextStyle={styles.selectedTextStyle}
            iconStyle={[styles.iconStyle,props.dropDownImageStyle]}
            placeholderStyle={[styles.placeholderStyle, props.placeHolderMainStyle]}
            search={true}
            data={props.data_list}
             // @ts-ignore
            labelField={props.labelField}
             // @ts-ignore
            valueField={props.valueField}
            placeholder={props.placeholder}
            value={selected}
            isQTY={true}
            currentValued={{name:props.currentValued}}
            onChange={(values:any) =>{
              handleQuantityUpdate(values.name)
            }}
          />
    </View>
  )
}
DropDownView.defaultProps = {
  data_list: [],
  labelField: "label",
  valueField: "value",
  selected: [],
};
const styles = StyleSheet.create({
  mainView: {
    marginVertical: 4,
  },
  dropdown: {
    borderWidth: 1.3,
    borderColor:colors.darkGreyColor,
    borderRadius: verticalScale(6),
    paddingLeft: verticalScale(20),
    height:verticalScale(25),
    width:verticalScale(50)
  },
  selectedTextStyle: {
    fontSize: verticalScale(14),
    color: colors.commonRedColor
  },
  iconStyle: {
    width: verticalScale(6),
    height: verticalScale(6),
    tintColor: colors.commonRedColor
  },
  placeholderStyle: {
    color: colors.commonRedColor,
    fontSize: verticalScale(2),
  },
  textStyle: {
    color: colors.commonGreyColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
},
});
export default React.memo(DropDownView)