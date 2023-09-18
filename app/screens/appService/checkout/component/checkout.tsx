import React, { LegacyRef } from "react";
import { Animated, FlatList, ScrollView, Text, View } from "react-native";
import Header from "../../../../components/Header";
import { ADD_ICON, BACK_ICON, BANK_ICON, BILLING_ADDRESS_ICON, CHECKOUT_EDIT, DEFAULT_CARD_ICON, LINE_IMAGE, RIGHT_ARROW_PAYMENTS, SEE_ALL_ARROW } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { Image } from "react-native";
import { fonts } from "../../../../theme/Fonts";
import { TouchableOpacity } from "react-native";
import Button from "../../../../components/Button";

interface CheckoutScreenInterface {
  handleChangeAddress: ((event: GestureResponderEvent) => void) | undefined;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  hatArray: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  currentIndex: any;
}

const CheckoutScreen = (props: CheckoutScreenInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.checkoutLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
          RightImage={CHECKOUT_EDIT}
          leftHeaderContainer={{ flex: 1.5 }}
          rightHeaderContainer={{ flex: 1.5 }}
          MainHeadStyle={{ flex: 3 }}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.container}>
            <FlatList
              ref={props.flatListRef}
              onViewableItemsChanged={props.onViewRef.current}
              viewabilityConfig={props.viewConfigRef.current}
              data={props.hatArray.length > 0 ? props?.hatArray : [{}]}
              renderItem={({ item, index }) => props.renderItem(item, index)}
              keyExtractor={(item, index) => index.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              contentContainerStyle={{}}
              onScroll={Animated.event(
                [
                  {
                    nativeEvent: {
                      contentOffset: {
                        x: props.scrollX,
                      },
                    },
                  },
                ],
                { useNativeDriver: false },
              )}
            />
            <View style={styles.indicatorContainer}>
              {props?.hatArray?.map((image: any, imageIndex: any) => {
                return (
                  <View
                    key={imageIndex}
                    style={{
                      height: props.currentIndex === imageIndex ? 10 : 8,
                      margin: 4,
                      width: props.currentIndex === imageIndex ? 10 : 8,
                      borderRadius: 5,
                      backgroundColor: props.currentIndex === imageIndex ? colors.secondaryThemeColor : colors.primaryThemeGradient,
                      opacity: props.currentIndex === imageIndex ? 2 : 0.6,
                      borderWidth: 1,
                      borderColor: colors.secondaryThemeColor,
                      bottom: 5,
                    }}
                  />
                );
              })}
            </View>

          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.priceLabel}</Text>
          </View>
          <View style={styles.priceDetailContainer}>
            <View style={styles.priceDetailSecondContainer}>
              <Text style={styles.priceDetailTextStyle}>Price (3 Items)</Text>
              <Text style={styles.priceDetailTextStyle}>$ 200.00</Text>
            </View>
            <View style={styles.deliveryChargesContain}>
              <Text style={styles.priceDetailTextStyle}>Delivery Charges</Text>
              <Text style={styles.priceDetailTextStyle}>$20.00</Text>
            </View>
            <Image style={styles.lineStyles} source={LINE_IMAGE} />
            <View style={styles.deliveryChargesContain}>
              <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{strings.totalLabel}</Text>
              <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>$20.00</Text>
            </View>
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.shipToLabel}:</Text>
            <TouchableOpacity onPress={props.handleChangeAddress} style={styles.shipsToView}>
              <Text style={styles.changeTextStyle}>{strings.changeLabel}</Text>
              <Image style={styles.changeIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <View style={styles.priceDetailContainer}>
            <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>Mohit@123</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>502 Becker Knolls, West Leopoldton California - 51087-9887</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>America</Text>
            <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, paddingTop: verticalScale(20) }]}>773-201-5616 x407</Text>
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.selectPaymentMethodLabel}</Text>
          </View>
          <View style={styles.mainPaymentSettingContainer}>
            <TouchableOpacity style={styles.bankAccountContainer}>
              <View style={styles.bankAccountImageContain}>
                <Image style={[styles.bankAccountimageStyle, { tintColor: colors.bankIconColor }]} source={BANK_ICON} />
                <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
              </View>
              <View style={styles.rightArrowContainer}>
                <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
              </View>
            </TouchableOpacity>
            <Image style={[styles.borderStyles, { marginTop: 0 }]} source={LINE_IMAGE} />
            <TouchableOpacity style={styles.bankAccountContainer}>
              <View style={styles.bankAccountImageContain}>
                <Image style={styles.bankAccountimageStyle} source={DEFAULT_CARD_ICON} />
                <Text style={styles.bankAccountTextStyle}>{strings.defaultCardLabel}</Text>
              </View>
              <View style={styles.rightArrowContainer}>
                <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
              </View>
            </TouchableOpacity>
            <Image style={[styles.borderStyles, { marginTop: 0 }]} source={LINE_IMAGE} />
            <TouchableOpacity style={styles.bankAccountContainer}>
              <View style={styles.bankAccountImageContain}>
                <Image style={[styles.bankAccountimageStyle, { tintColor: colors.blackCommonColor }]} source={ADD_ICON} />
                <Text style={styles.bankAccountTextStyle}>{strings.addNewLabel}</Text>
              </View>
              <View style={styles.rightArrowContainer}>
                <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
              </View>
            </TouchableOpacity>
          </View>
          <Button
            buttonText={strings.purchaseLabel}
            style={{ width: '90%', alignSelf: 'center', marginVertical: verticalScale(20) }}
          />
        </ScrollView>
      </View>
    </View>
  );
};

export default CheckoutScreen;
