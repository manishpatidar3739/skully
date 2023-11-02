import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useState } from 'react';
import { colors } from '../../theme/colors';
import { CALENDER_ICON, CLOCK_ICON } from '../../theme/constantImages';
import moment from 'moment';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import Button from '../Button';
import { Appearance } from 'react-native';

interface RNDatePickerProps {
  pickerContainer?: any,
  renderDate?: any,
  renderTime?: any,
  isDatePicker?: any,
  isTimePicker?: any,
  textDatePicker?: any,
  textlabelStyle?: any,
  error?: any,
  maximumDate?: any,
  value?: any,
  handleCancel?: any,
  notValidWithFormik?: any,
  MainCalenderIcon?: any,
  selectedDateStyle?: any,
  selecteddate?: any,
}

export default function DateTimePicker(props: RNDatePickerProps) {
  const { pickerContainer, renderDate, selectedDateStyle, selecteddate, MainCalenderIcon, notValidWithFormik, renderTime, isDatePicker, isTimePicker, textDatePicker, textlabelStyle, error, maximumDate } = props;
  const [isDatePickerVisible, setDatePickerVisibility] = useState(false);
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const showDatePicker = () => {
    setDatePickerVisibility(true);
  };
  const showTimePicker = () => {
    setTimePickerVisibility(true);
  };

  const hideDatePicker = () => {
    // handleCancel()
    setDatePickerVisibility(false);
  };
  const hideTimePicker = () => {
    setTimePickerVisibility(false);
  };

  const handleDateConfirm = (date: any) => {
    setDate(date);
    renderDate(date);
    hideDatePicker();
  };
  const handleTimeConfirm = (date: any) => {
    setTime(date);
    renderTime(date);
    hideTimePicker();
  };
  const colorScheme = Appearance.getColorScheme();
  console.log("🚀 ~ file: index.tsx:64 ~ DateTimePicker ~ colorScheme:", colorScheme)

  return (
    <>
      <View style={{
        width: "100%",
      }}>
        <DateTimePickerModal
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleDateConfirm}
          onCancel={hideDatePicker}
          maximumDate={maximumDate}
          date={selecteddate}
          isDarkModeEnabled={colorScheme == 'dark' ? true : false}
          {...props}
        />
        <DateTimePickerModal
          isVisible={isTimePickerVisible}
          mode="time"
          textColor={colors.blackCommonColor}
          maximumDate={maximumDate}
          onConfirm={handleTimeConfirm}
          onCancel={hideTimePicker}
          isDarkModeEnabled={colorScheme == 'dark' ? true : false}
          {...props}
        />
        {isDatePicker &&
          <View style={{ marginVertical: 4 }}>
            <Text style={[styles.textstyle, textlabelStyle]}>
              {textDatePicker}
            </Text>
            <View style={[styles.pickerMainContain]}>
              <TouchableOpacity onPress={showDatePicker} style={[styles.pickerContainer, pickerContainer, { borderColor: notValidWithFormik ? colors.darkGreyColor : props.error.length > 0 ? colors.commonRedColor : colors.commonWhiteColor }]}>
                <Text style={[styles.selectedDateTimeStyle, selectedDateStyle]}>{date ? moment(date).format('MM/DD/YYYY') : props.value}</Text>
                <Image style={[styles.pickerIconStyle, MainCalenderIcon]} source={CALENDER_ICON} />
              </TouchableOpacity>
            </View>
          </View>
        }
        {isTimePicker &&
          <View style={{ marginVertical: 4 }}>
            <Text style={[styles.textstyle, textlabelStyle]}>
              {textDatePicker}
            </Text>
            <View style={[styles.pickerMainContain]}>
              <TouchableOpacity onPress={showTimePicker} style={[styles.pickerContainer, pickerContainer, { borderColor: props.error.length > 0 ? 'red' : colors.commonWhiteColor }]}>
                <Text style={[styles.selectedDateTimeStyle, selectedDateStyle]}>{time ? moment(time).format("hh:mm A") : 'Select time'}</Text>
                <Image style={[styles.pickerIconStyle, , MainCalenderIcon]} source={CLOCK_ICON} />
              </TouchableOpacity>
            </View>
          </View>
        }
        {
          props.error.length > 0 &&
          <Text style={styles.error}>{error}</Text>
        }
      </View>

    </>
  );
}
DateTimePicker.propTypes = {
}
const styles = StyleSheet.create({
  pickerMainContain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  error: {
    fontSize: verticalScale(15),
    color: colors.commonRedColor,
    marginLeft: 7,
    marginTop: verticalScale(7),
    fontFamily: fonts.medium,
  },
  textstyle: {
    color: colors.commonWhiteColor,
    paddingVertical: verticalScale(8),
    fontFamily: fonts.medium,
    fontSize: verticalScale(15)
  },
  datePicker: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    display: 'flex',
  },
  pickerContainer: {
    paddingLeft: verticalScale(20),
    height: verticalScale(45),
    fontSize: verticalScale(18),
    // paddingTop: verticalScale(3),
    color: colors.darkGreyColor,
    borderWidth: 1.3,
    borderColor: colors.commonWhiteColor,
    borderRadius: verticalScale(6),
    flexDirection: "row",
    alignItems: "center",
  },
  selectedDateTimeStyle: {
    fontSize: verticalScale(15),
    color: colors.darkGreyColor,
    fontFamily: fonts.light,
  },
  pickerIconStyle: {
    width: verticalScale(25),
    height: verticalScale(25),
    tintColor: colors.commonWhiteColor,
    position: 'absolute',
    right: verticalScale(15)
  },
  modalContainer: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '80%',
    position: 'absolute',
    bottom: 0,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff',
    marginTop: 80,
    marginLeft: 40,
  },
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  }
});

