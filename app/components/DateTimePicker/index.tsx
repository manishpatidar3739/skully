import { StyleSheet, Text, View, Platform, TouchableOpacity, Image, Modal } from 'react-native';

import DateTimePickerModal from "react-native-modal-datetime-picker";
import { useState } from 'react';
import { DimensionsScale } from '../../theme/Dimensions';
import { colors } from '../../theme/colors';
import { CALENDER_ICON, CLOCK_ICON } from '../../theme/constantImages';
import moment from 'moment';
import { verticalScale } from '../../utils/scale';
import { fonts } from '../../theme/Fonts';
import strings from '../locales';

interface RNDatePickerProps {
  pickerContainer?: any,
  renderDate?: any,
  renderTime?: any,
  isDatePicker?: any,
  isTimePicker?: any,
  textDatePicker?:any,
  textlabelStyle?: any,
  error?: any,
  maximumDate?: any,
  value?: any,
}

export default function DateTimePicker(props: RNDatePickerProps) {

  const { pickerContainer, renderDate, renderTime, isDatePicker, isTimePicker, textDatePicker, textlabelStyle, error,maximumDate } = props;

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
    console.log("date",date)
    setTime(date);
    renderTime(date);
    hideTimePicker();
  };

  return (
    <>
    <View style={{
       width: "100%",
       paddingHorizontal:15
    }}>
      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        onConfirm={handleDateConfirm}
        onCancel={hideDatePicker}
        maximumDate={maximumDate}
        {...props}
      />
      <DateTimePickerModal
        isVisible={isTimePickerVisible}
        mode="time"
        maximumDate={maximumDate}
        onConfirm={handleTimeConfirm}
        onCancel={hideTimePicker}
        {...props}
      />
      {isDatePicker &&
       <View>
        <Text style={[styles.textstyle, textlabelStyle]}>
          {textDatePicker}
        </Text>
         <View style={[styles.pickerMainContain]}>
          <TouchableOpacity onPress={showDatePicker} style={[styles.pickerContainer, pickerContainer]}>
            <Text style={styles.selectedDateTimeStyle}>{date ? moment(date).format('MM/DD/YYYY') : props.value}</Text>
          </TouchableOpacity>
          {/* <Image style={styles.pickerIconStyle} source={CALENDER_ICON} /> */}
        </View>
       </View>
      }
      {isTimePicker &&
        <View style={[styles.pickerMainContain]}>
          <TouchableOpacity onPress={showTimePicker} style={[styles.pickerContainer, pickerContainer]}>
            <Text style={styles.selectedDateTimeStyle}>{time ? moment(time).format("hh:mm A"): 'Select time'}</Text>
          </TouchableOpacity>
          <Image style={styles.pickerIconStyle} source={CLOCK_ICON} />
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
    color: "red",
    marginLeft: 7,
    marginTop: 4,
    fontFamily: fonts.medium,
},
  textstyle:{
    color: "#000",
    paddingVertical: verticalScale(6),
    fontWeight:"bold",
    fontFamily: fonts.medium,
  },
  datePicker: {
    justifyContent: 'center',
    alignItems: 'flex-start',
    display: 'flex',
  },
  pickerContainer: {
    // width: DimensionsScale.width * 0.3,
    // paddingHorizontal: 10,
    // backgroundColor: 'transparent',
    // borderColor: colors.commonGreyColor,
    // height: 44,
    // justifyContent: 'center',
    // alignItems: 'center',
    // borderWidth: 2,
    // borderRadius: 7,

    paddingLeft: verticalScale(20),
    fontSize: verticalScale(18),
    fontWeight: 'bold',
    color: colors.blackColorCode,
    borderWidth: 2,
    borderColor: colors.commonGreyColor,
    borderRadius: 7,
    flexDirection: "row",
    alignItems: "center",
  },
  selectedDateTimeStyle: {
    fontSize: verticalScale(18),
    fontWeight: 'bold',
    color: colors.bluePrimary,
  },
  pickerIconStyle: {
    width: 20,
    height: 20,
    left: 10,
    tintColor: '#4B5C6B'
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

