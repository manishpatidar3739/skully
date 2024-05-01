import React, { LegacyRef } from "react";
import { Animated, FlatList, GestureResponderEvent, ScrollView, Text, View } from "react-native";
import Header from "../../../../components/Header";
import { ADD_ICON, BACK_ICON, BANK_ICON, CHECKOUT_EDIT, DEFAULT_CARD_ICON, LINE_IMAGE, RIGHT_ARROW_PAYMENTS, SEE_ALL_ARROW } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { Image } from "react-native";
import { fonts } from "../../../../theme/Fonts";
import { TouchableOpacity } from "react-native";
import Button from "../../../../components/Button";
import AnimatedLottieView from "lottie-react-native";
import { NO_SHIPPING } from "../../../../theme/lottiejson";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";

interface CheckoutScreenInterface {
  defaultCardLabelData: any;
  handlePurchase: ((event: GestureResponderEvent) => void) | undefined;
  handleCheckoutEdit: any;
  handleChangeAddress: ((event: GestureResponderEvent) => void) | undefined;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  taxDetails: any;
  viewConfigRef: any;
  hatArray: any;
  checkoutDetail: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  isTaxLoading: any;
  currentIndex: any;
  defaultBankLabelData: any;
  shippingAddress: any;
  isPurchaseEnable: any;
  handleBankDetails: ((event: GestureResponderEvent) => void) | undefined;
  handleDefaultCard: ((event: GestureResponderEvent) => void) | undefined;
}


const CheckoutScreen = (props: CheckoutScreenInterface) => {
  function convertToCurrencyFormat(originalValue: any) {
    if (originalValue) {
      const floatValue = parseFloat(originalValue.replace('$ ', ''));
      const roundedValue = floatValue.toFixed(2);
      const convertedValue = `$ ${roundedValue}`;
      return convertedValue;
    }
  }

  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.checkoutLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
          RightImage={CHECKOUT_EDIT}
          onPressRightImage={props.handleCheckoutEdit}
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
              data={props?.hatArray?.length > 0 ? props?.hatArray : [{}]}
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
            {props?.checkoutDetail?.attributes ?
              <>
                <View style={styles.priceDetailSecondContainer}>
                  <Text style={styles.priceDetailTextStyle}>Price ({props?.checkoutDetail?.attributes?.item_count} Items)</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.checkoutDetail?.attributes?.items_total_price ? convertToCurrencyFormat(props?.checkoutDetail?.attributes?.items_total_price) : ""}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Shipping</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.checkoutDetail?.attributes?.shipping_price}</Text>
                </View>
              </>
              :
              <SkeletonPlaceholder borderRadius={4}>
                <View style={{ width: DimensionsScale.width / 1.1, height: verticalScale(20), marginTop: 20 }} />
              </SkeletonPlaceholder>}

            {props?.isTaxLoading ?
              <SkeletonPlaceholder borderRadius={4}>
                <View style={{ width: DimensionsScale.width / 1.1, height: verticalScale(20), marginTop: 20 }} />
              </SkeletonPlaceholder> :
              props?.taxDetails?.tax_breakdown?.map((value: any) => {
                return (
                  <View style={styles.deliveryChargesContain}>
                    <Text style={styles.priceDetailTextStyle}>{value?.tax_rate_details?.display_name}</Text>
                    <Text style={styles.priceDetailTextStyle}>$ {value?.amount / 100}</Text>
                  </View>
                )
              })
            }

            <Image style={styles.lineStyles} source={LINE_IMAGE} />

            {props?.isTaxLoading ?
              <SkeletonPlaceholder borderRadius={4}>
                <View style={{ width: DimensionsScale.width / 1.1, height: verticalScale(20), marginTop: 20 }} />
              </SkeletonPlaceholder> :
              props?.taxDetails?.display_total_amount ?
                <View style={styles.deliveryChargesContain}>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{strings.totalLabel}</Text>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>{props?.taxDetails?.display_total_amount}</Text>
                </View> :
                <View style={styles.deliveryChargesContain}>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{strings.totalLabel}</Text>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>{props?.checkoutDetail?.attributes?.total_price ? convertToCurrencyFormat(props?.checkoutDetail?.attributes?.total_price) : ""}</Text>
                </View>
            }
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.shipToLabel}:</Text>
            <TouchableOpacity onPress={props.handleChangeAddress} style={styles.shipsToView}>
              <Text style={styles.changeTextStyle}>{strings.changeLabel}</Text>
              <Image style={styles.changeIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          {props?.shippingAddress ? <View style={styles.priceDetailContainer}>
            <Text numberOfLines={1} style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, textTransform: 'capitalize', width: '50%' }]}>{props?.shippingAddress?.fullname}</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>{props?.shippingAddress?.line1}</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 0, paddingBottom: 5 }]}>{props?.shippingAddress?.line2}</Text>
            <Text style={styles.priceDetailTextStyle}>{props?.shippingAddress?.city}  • {props?.shippingAddress?.pincode}  • {props?.shippingAddress?.state}</Text>
            {/* <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>{props?.shippingAddress?.country}</Text> */}
            <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, paddingTop: verticalScale(20) }]}>{props?.shippingAddress?.phone_number}</Text>
          </View> :
            <View style={[styles.priceDetailContainer, { alignItems: 'center' }]}>
              <AnimatedLottieView
                autoPlay
                loop
                style={{ width: verticalScale(80), height: verticalScale(80) }}
                source={NO_SHIPPING} />
            </View>
          }
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          {/* 
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.selectPaymentMethodLabel}</Text>
          </View>
          <View style={styles.mainPaymentSettingContainer}>
            <TouchableOpacity onPress={props.handleBankDetails} style={styles.bankAccountContainer}>
              <View style={styles.bankAccountImageContain}>
                <Image style={[styles.bankAccountimageStyle, { tintColor: colors.bankIconColor }]} source={BANK_ICON} />
                <View>
                <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
               {props?.defaultBankLabelData && <Text style={[styles.bankAccountTextStyle, { color: colors.inputLabelColor, fontSize: verticalScale(12), fontFamily: fonts.light, textTransform: 'uppercase' }]}>A/C - {props?.defaultBankLabelData}</Text>}
                </View>
              </View>
              <View style={styles.rightArrowContainer}>
                <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
              </View>
            </TouchableOpacity>
            <Image style={[styles.borderStyles, { marginTop: 0 }]} source={LINE_IMAGE} />
            <TouchableOpacity onPress={props.handleDefaultCard} style={styles.bankAccountContainer}>
              <View style={styles.bankAccountImageContain}>
                <Image style={styles.bankAccountimageStyle} source={DEFAULT_CARD_ICON} />
                <View>
                  <Text style={styles.bankAccountTextStyle}>{strings.defaultCardLabel}</Text>
               {props.defaultCardLabelData && <Text style={[styles.bankAccountTextStyle, { color: colors.inputLabelColor, fontSize: verticalScale(12), fontFamily: fonts.light, textTransform: 'uppercase' }]}>{props?.defaultCardLabelData}</Text>}
                </View>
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
          </View> */}
          <Button
            buttonText={strings.purchaseLabel}
            onPress={props.handlePurchase}
            loading={props?.isPurchaseEnable}
            isButtonDisabled={props?.isPurchaseEnable}
            style={{ width: '90%', alignSelf: 'center', marginVertical: verticalScale(20) }}
          />
        </ScrollView>
      </View>
    </View>
  );
};

export default CheckoutScreen;
