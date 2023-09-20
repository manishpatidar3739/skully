
import React from "react";
import { Keyboard, TouchableOpacity, Text, View, Image, FlatList, ImageBackground, GestureResponderEvent, ListRenderItem, TouchableWithoutFeedback } from "react-native";
import strings from "../../../../components/locales";
import styles from "./styles";
import Header from "../../../../components/Header";
import { ADD_ADDRESS_ICON, ADD_ADDRESS_ICON_PLUS, BACK_ICON } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import { ScrollView } from "react-native";
import { DimensionsScale } from "../../../../theme/Dimensions";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface MyAddressScreenInterface {
  isLoading: any;
  loading: any;
  handleDeliverHere: any;
  setMenuModal(arg0: boolean): void;
  handlebackButton: ((event: GestureResponderEvent) => void) | undefined;
  addressList: readonly any[] | null | undefined;
  handleAddressItem: ListRenderItem<any> | null | undefined;
  handleAddAddress: ((event: GestureResponderEvent) => void) | undefined;

}
const MyAddressScreen = (props: MyAddressScreenInterface) => {
  const MyFooter = React.memo(() => {
    return (
      <TouchableOpacity onPress={props.handleAddAddress} style={styles.addNewAddressView}>
        <ImageBackground resizeMode="contain" style={styles.imageBackGroundStyle} source={ADD_ADDRESS_ICON} >
          <Image resizeMode="contain" style={styles.addAddressImageStyle} source={ADD_ADDRESS_ICON_PLUS} />
        </ImageBackground>
        <View>
          <Text style={styles.addNewAddressText}>Add New Address</Text>
        </View>
      </TouchableOpacity>
    )
  });

  return (
    <TouchableWithoutFeedback onPress={() => props.setMenuModal(false)} style={styles.mainContainer} >
      <View onStartShouldSetResponder={() => true} style={styles.mainContainer}>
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
            <ScrollView bounces={false} style={{ flex: 1, width: '100%' }} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
              <View onStartShouldSetResponder={() => true} style={{ flex: 1, width: '100%' }}>
                {props.isLoading ? <FlatList
                  data={[{}, {}, {}]}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  showsVerticalScrollIndicator={false}
                  renderItem={() => {
                    return (
                      <SkeletonPlaceholder backgroundColor={colors.secondaryThemeColor} borderRadius={4}>
                        <View style={{ width: DimensionsScale.width * 0.9, height: verticalScale(120), marginVertical: 20 }} />
                      </SkeletonPlaceholder>
                    )
                  }}
                /> :
                  <FlatList
                    data={props.addressList}
                    renderItem={props.handleAddressItem}
                    contentContainerStyle={{ marginTop: verticalScale(10) }}
                    ListFooterComponent={MyFooter}
                    ListEmptyComponent={() => {
                      return (
                        <View style={{ height: 20, alignItems: 'center' }}>
                          <Text style={{ fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: 18 }}>No address found !!</Text>
                        </View>
                      )
                    }}
                  />}
              </View>
            </ScrollView>
            {/* <Button loading={props.loading} onPress={props.handleDeliverHere} buttonText={'Deliver Here'} style={{ marginBottom: verticalScale(20) }} /> */}
          </View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default MyAddressScreen;
