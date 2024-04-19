import React, { LegacyRef } from "react";
import { Animated, FlatList, GestureResponderEvent, ScrollView, Text, View, Image } from "react-native";
import Header from "../../../../components/Header";
import { BACK_ICON, HAT1_IMAGE, INVOICE_ICON, LINE_IMAGE } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import StarRating from "../../../../components/RatingComponent/Rating";
import OrderTracking from "../../../../components/OrderTracking/ordertracking";
import ImageLoader from "../../../../components/ImageLoader/imageloader";
import moment from "moment";
import { TouchableOpacity } from "react-native";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface SoldOrderDetailsScreenInterface {
  isLoading: any;
  handleUser(): void;
  handleChat(): void;
  handleChangeAddress: ((event: GestureResponderEvent) => void) | undefined;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  shippingAddress: any;
  hatArray: any;
  orderDetails: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  currentIndex: any;
  handleBankDetails: ((event: GestureResponderEvent) => void) | undefined;
}

const SoldOrderDetailsScreen = (props: SoldOrderDetailsScreenInterface) => {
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
          HeaderText={strings.soldOrderDetailsLabel}
          leftImg={BACK_ICON}
          isRightHeaderText={true}
          isGoBack={true}
          leftHeaderContainer={{ flex: 1.5 }}
          rightHeaderContainer={{ flex: 1.5 }}
          MainHeadStyle={{ flex: 3 }}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <View style={styles.container}>

            {!props.isLoading && <View style={{ alignItems: 'center', paddingBottom: verticalScale(15) }}>
              <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.inputLabelColor }}>ORDER ID - <Text style={{ color: colors.secondaryTabColor, fontFamily: fonts.heavy }}> {props?.orderDetails?.attributes?.ouid}</Text></Text>
            </View>}

            <View>
              {props.isLoading ?
                <SkeletonPlaceholder borderRadius={4}>
                  <View style={styles.skeletonStyle} />
                </SkeletonPlaceholder> :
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
                />}
              {!props.isLoading && <View style={styles.indicatorContainer}>
                <Text style={{ color: colors.blackCommonColor, position: 'absolute', left: 20, top: -20, fontFamily: fonts.light, fontSize: verticalScale(14) }}>{props?.hatArray?.length} Items</Text>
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
                        bottom: verticalScale(30),
                      }}
                    />
                  );
                })}
              </View>}
            </View>


          </View>
          <Image style={[styles.borderStyles, { marginVertical: 30, marginBottom: 20 }]} source={LINE_IMAGE} />

          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder> :
            <>
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.priceLabel}</Text>
              </View>
              <View style={styles.priceDetailContainer}>
                <View style={styles.priceDetailSecondContainer}>
                  <Text style={styles.priceDetailTextStyle}>Price {`(${props?.orderDetails?.attributes?.items_count} Item)`}</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.items_amount}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Shipping</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.shipping_amount}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Subtotal</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.total_amount_with_shipping}</Text>
                </View>
                 {props?.orderDetails?.attributes?.tax_breakdown ? props?.orderDetails?.attributes?.tax_breakdown?.map((value: any) => {
                  return (
                    <View style={styles.deliveryChargesContain}>
                      <Text style={styles.priceDetailTextStyle}>{value?.display_name}</Text>
                      <Text style={styles.priceDetailTextStyle}>$ {value?.amount / 100}</Text>
                    </View>
                  )
                }) : null}
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Transcation fee</Text>
                  <Text style={styles.priceDetailTextStyle}>− {props?.orderDetails?.attributes?.transaction_fee}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Skully fee</Text>
                  <Text style={styles.priceDetailTextStyle}>− {props?.orderDetails?.attributes?.application_fee}</Text>
                </View>
                <Image style={styles.lineStyles} source={LINE_IMAGE} />
                <View style={styles.deliveryChargesContain}>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{'Profit'}</Text>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>{props?.orderDetails?.attributes?.profit}</Text>
                </View>
              </View>
            </>
          }
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder> :
            <>
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.purchaseByLabel}</Text>
              </View>
              <View style={{ paddingHorizontal: verticalScale(20) }}>
                <View style={styles.purcehaseByView}>
                  <TouchableOpacity onPress={() => props.handleUser()} style={{ flexDirection: 'row' }}>
                    <ImageLoader mainImageStyle={[styles.userImageStyle]} source={{ uri: props?.orderDetails?.attributes?.purchased_by?.attributes?.profile_picture_url }} />
                    <View style={{ paddingLeft: verticalScale(5) }}>
                      <Text numberOfLines={1} style={styles.userNameTextStyle}>{props?.orderDetails?.attributes?.purchased_by?.attributes?.name}</Text>
                      <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={props?.orderDetails?.attributes?.purchased_by?.attributes?.rating} onRate={(e: any) => { }} />
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => props.handleChat()} style={styles.chatButtonStyle}>
                    <Text style={styles.chatTextStyle}>Chat</Text>
                  </TouchableOpacity>
                </View>
                <View style={{ alignItems: 'flex-start', width: '100%' }}>
                  <OrderTracking orderstatus={props?.orderDetails?.attributes?.status} />
                </View>
              </View>
            </>
          }

          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder> :
            <>
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.deliveryAddressLabel}</Text>
              </View>
              <View style={styles.priceDetailContainer}>
                <Text numberOfLines={1} style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, textTransform: 'capitalize', width: '50%' }]}>{props?.shippingAddress?.fullname}</Text>
                <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>{props?.shippingAddress?.line1}</Text>
                {props?.shippingAddress?.line2 && <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 0,paddingBottom:5 }]}>{props?.shippingAddress?.line2}</Text>}
                <Text style={styles.priceDetailTextStyle}>{props?.shippingAddress?.city}  • {props?.shippingAddress?.pincode}  • {props?.shippingAddress?.state}</Text>
                <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, paddingTop: verticalScale(20) }]}>{props?.shippingAddress?.phone_number}</Text>
              </View>
            </>
          }

          <Image style={styles.borderStyles} source={LINE_IMAGE} />

          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder> :
            <>
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.transcationDetailsLabel}</Text>
                {/* <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: verticalScale(14), height: verticalScale(14) }} source={INVOICE_ICON} />
                  <Text style={styles.invoiceTextStyle}> {strings.invoiceLabel}</Text>
                </View> */}
              </View>
              <View style={[styles.priceDetailContainer, { marginBottom: verticalScale(20) }]}>
                <View style={styles.priceDetailSecondContainer}>
                  <Text style={styles.priceDetailTextStyle}>Date</Text>
                  <Text style={styles.priceDetailTextStyle}>{moment(props?.orderDetails?.attributes?.payment_at).format('D MMMM YYYY')}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Transaction ID</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.transaction_id}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Payment Method</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.payment_method}</Text>
                </View>
              </View>
            </>
          }
        </ScrollView>
      </View>
    </View>
  );
};

export default SoldOrderDetailsScreen;
