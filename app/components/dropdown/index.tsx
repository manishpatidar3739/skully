// @ts-ignore
import React, { ReactNode, useState } from 'react'
import { View, Text, StyleSheet, Image, Falsy, RecursiveArray, RegisteredStyle, TextStyle, ViewStyle } from 'react-native'
import { Dropdown, MultiSelect } from './components';
import { verticalScale } from '../../utils/scale';
import { colors } from '../../theme/colors';
import { DimensionsScale } from '../../theme/Dimensions';
import { fonts } from '../../theme/Fonts';
interface RNDropDownProps {
  mainContainerStyle?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
  textLabelStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
  dropDownLabelText?: ReactNode;
  dropDownMainStyle?: ViewStyle | Falsy | RegisteredStyle<ViewStyle> | RecursiveArray<ViewStyle | Falsy | RegisteredStyle<ViewStyle>> | readonly (ViewStyle | Falsy | RegisteredStyle<ViewStyle>)[];
  placeHolderMainStyle?: TextStyle | Falsy | RegisteredStyle<TextStyle> | RecursiveArray<TextStyle | Falsy | RegisteredStyle<TextStyle>> | readonly (TextStyle | Falsy | RegisteredStyle<TextStyle>)[];
  data_list?: any;
  placeholder?: string | undefined;
  renderSelectedItem(item: any): void | undefined;
  labelField?: any;
  valueField?: any;
  testID?: string | undefined;
  isMultiple?: any;
  isDropDownText?: any;
  notValidWithFormik?: any;
  isError?: any;
  selectedValueStyle?: any;
  dropDownImageStyle?: any;
}
const DropDownView = (props: RNDropDownProps) => {
  const [selected, setSelected] = useState([]);

  return (
    <View testID={props.testID} style={[styles.mainView, props.mainContainerStyle]} >
      {props.isMultiple &&
        <>
          {!props.isDropDownText &&
            <Text style={[styles.textStyle, props.textLabelStyle]}>{props.dropDownLabelText}</Text>
          }
          <MultiSelect
            style={[styles.dropdown, props.dropDownMainStyle]}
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
            itemTextStyle={{ color: colors.blackColorCode }}
            renderSelectedValues={(item: any) => props.renderSelectedItem(item)}
            onChange={(item: any) => {
              setSelected(item)
            }}
          />
        </>
      }
      {!props.isMultiple &&
        <>
          {!props.isDropDownText &&
            <Text style={[styles.textStyle, props.textLabelStyle]}>{props.dropDownLabelText}</Text>
          }
          <Dropdown
            style={[styles.dropdown, props.dropDownMainStyle]}
            selectedTextStyle={[styles.selectedTextStyle,props.selectedValueStyle]}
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
            onChange={(item: any) => {
              setSelected(item)
              props.renderSelectedItem(item)
            }}
          />
        </>
      }
    </View>
  )
}
const data = [
  { label: 'Item 1', value: '1' },
  { label: 'Item 2', value: '2' },
  { label: 'Item 3', value: '3' },
];
DropDownView.defaultProps = {
  placeholder: "Select item",
  data_list: data,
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
  },
  selectedTextStyle: {
    fontSize: verticalScale(14),
    color: colors.blackColorCode
  },
  iconStyle: {
    width: verticalScale(20),
    height: verticalScale(20),
    tintColor: colors.blackColorCode
  },
  placeholderStyle: {
    color: colors.blackColorCode,
    fontSize: verticalScale(15),
  },
  textStyle: {
    color: colors.commonGreyColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
},
});
export default React.memo(DropDownView)