import React from "react";
import { ImageBackground, ListRenderItem, Text, View } from "react-native";
import styles from "./styles";
import { PAYMENT_BG_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";

interface PaymentInterface {
}
const PaymentView = (props: PaymentInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={{ flex: 2, width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <ImageBackground resizeMode="contain" style={{ width: DimensionsScale.width * 1, height: DimensionsScale.width * 1 }} source={PAYMENT_BG_IMAGE}>
        
        </ImageBackground>
      </View>
      <View style={{ flex: 4 }}>

      </View>
    </View>
  );
};

export default PaymentView;
