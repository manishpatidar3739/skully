import React from "react";
import { StyleSheet } from "react-native";
import OTPInputView from "@twotalltotems/react-native-otp-input";
import { verticalScale } from "../../utils/scale";
import { colors } from "../../theme/colors";

interface MyProps {
  onChangeOtpCode: (val: string) => void;
  onOtpCodeFilled?: (val: string) => void;
  code: string;
  touchedOtp: boolean | undefined;
  validOtp: string;
}

export default function OtpComponent(props: MyProps) {
  return (
    <OTPInputView
      style={{
        // height: verticalScale(9),
      }}
      selectionColor={colors.commonWhiteColor}
      keyboardType={"number-pad"}
      onCodeChanged={(code: string) =>
        props?.onChangeOtpCode(code)
      }
      code={props?.code}
      pinCount={6}
      autoFocusOnLoad={false}
      codeInputFieldStyle={{
        height: verticalScale(48),
        width: verticalScale(35),
        borderColor:
          props.touchedOtp &&
            props.code !== props.validOtp
            ? colors.commonRedColor
            : colors.commonWhiteColor,
        borderRadius: 6,
        // borderBottomWidth: 1,
        textAlign: "center",
        borderWidth: 1,
        fontSize: verticalScale(14),
        fontWeight: "500",
        color: colors.commonWhiteColor,
        backgroundColor: colors.secondaryButtonColor,
        shadowColor: "#000000",
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowRadius: 2,
        shadowOpacity: 0.1,
        elevation: 1,
      }}
      codeInputHighlightStyle={
        styles.underlineStyleHighLighted
      }
      onCodeFilled={(code: string) => {
        props.onOtpCodeFilled!(code);
      }}
    />
  );
}
const styles = StyleSheet.create({
  underlineStyleHighLighted: {
    borderColor: colors.primaryRedColor,
  },
});
