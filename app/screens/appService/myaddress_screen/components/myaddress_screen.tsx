
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, FlatList, ImageBackground } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Header from "../../../../components/Header";
import { ADD_ADDRESS_ICON, ADD_ADDRESS_ICON_PLUS, BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";

const MyAddressScreen = (props: any) => {
  return (
    <View style={styles.mainContainer} >
      <View style={styles.headerContainer}>
        <Header
          HeaderText={''}
          leftImg={false}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.backIconContainer}>
          <View style={styles.headerImageView}>
            <TouchableOpacity onPress={props.handlebackButton}>
              <Image style={styles.backIconStyle} source={BACK_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.headerTextView}>
            <Text style={styles.headerMainText}>{strings.myAddressLabel}</Text>
          </View>
        </View>
        <View style={{ flex: 1, width: '100%' }}>
          <View style={{ flex: 3.8 }}>
            <FlatList
              data={[1, 2, 3]}
              renderItem={props.handleAddressItem}
              contentContainerStyle={{ marginTop: verticalScale(10) }}
            />
          </View>
          <View style={{ flex: 2.2, paddingTop: verticalScale(20) }}>
            <TouchableOpacity onPress={props.handleAddAddress} style={styles.addNewAddressView}>
              <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
                <Image resizeMode="contain" style={styles.addAddressImageStyle} source={ADD_ADDRESS_ICON_PLUS} />
              </ImageBackground>
              <View>
              <Text style={styles.addNewAddressText}>Add New Address</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default MyAddressScreen;
