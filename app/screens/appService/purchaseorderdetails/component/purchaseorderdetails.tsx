import React, { LegacyRef } from "react";
import { Animated, FlatList, GestureResponderEvent, ScrollView, Text, View, Image, TouchableOpacity } from "react-native";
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
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface PurchaseOrderDetailsInterface {
  isLoading: any;
  handleUser(): void;
  handleChat(): void;
  orderDetails: any;
  handleDownloadInvoice: ((event: GestureResponderEvent) => void) | undefined;
  handleCheckoutEdit: any;
  handleChangeAddress: ((event: GestureResponderEvent) => void) | undefined;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  hatArray: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  currentIndex: any;
  handleBankDetails: ((event: GestureResponderEvent) => void) | undefined;
}

const PurchaseOrderDetails = (props: PurchaseOrderDetailsInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          HeaderText={strings.purchaseOrderDetailsLabel}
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
                <Text style={{ color: colors.blackCommonColor, position: 'absolute', left: 20, top: -10, fontFamily: fonts.light, fontSize: verticalScale(14) }}>{props?.hatArray?.length} Items</Text>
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
                        bottom: verticalScale(20),
                      }}
                    />
                  );
                })}
              </View>}
            </View>

          </View>
          {!props.isLoading && <View style={{ alignItems: 'flex-start', width: '100%', paddingTop: verticalScale(30) }}>
            <OrderTracking hatArray={props.hatArray} orderstatus={props?.orderDetails?.attributes?.status} />
          </View>}


          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder>
            :
            <>
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.soldByLabel}</Text>
              </View>
              <View style={{ paddingHorizontal: verticalScale(20) }}>
                <View style={styles.purcehaseByView}>
                  <TouchableOpacity onPress={() => props.handleUser()} style={{ flexDirection: 'row' }}>
                    <ImageLoader mainImageStyle={[styles.userImageStyle]} source={{ uri: props?.orderDetails?.attributes?.sold_by?.attributes?.profile_picture_url }} />
                    <View style={{ paddingLeft: verticalScale(5) }}>
                      <Text numberOfLines={1} style={styles.userNameTextStyle}>{props?.orderDetails?.attributes?.sold_by?.attributes?.name}</Text>
                      <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={props?.orderDetails?.attributes?.sold_by?.attributes?.rating} onRate={(e: any) => { }} />
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => props.handleChat()} style={styles.chatButtonStyle}>
                    <Text style={styles.chatTextStyle}>Chat</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </>}

          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder>
            :
            <>
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.priceLabel}</Text>
              </View>
              <View style={styles.priceDetailContainer}>
                <View style={styles.priceDetailSecondContainer}>
                  <Text style={styles.priceDetailTextStyle}>Price {`(${props?.orderDetails?.attributes?.items_count} Item)`}</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.items_amount}</Text>
                </View>
                <View style={styles.deliveryChargesContain}>
                  <Text style={styles.priceDetailTextStyle}>Shipping Cost</Text>
                  <Text style={styles.priceDetailTextStyle}>{props?.orderDetails?.attributes?.shipping_amount}</Text>
                </View>

                {props?.orderDetails?.attributes?.tax_breakdown ? props?.orderDetails?.attributes?.tax_breakdown?.map((value: any) => {
                  return (
                    <View style={styles.deliveryChargesContain}>
                      <Text style={styles.priceDetailTextStyle}>{value?.display_name}</Text>
                      <Text style={styles.priceDetailTextStyle}>$ {value?.amount / 100}</Text>
                    </View>
                  )
                }) : null}

                <Image style={styles.lineStyles} source={LINE_IMAGE} />
                <View style={styles.deliveryChargesContain}>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{strings.totalAmountLabel}</Text>
                  <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>{props?.orderDetails?.attributes?.subtotal_amount}</Text>
                </View>
              </View>
            </>
          }

          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={styles.skeletonStyle} />
            </SkeletonPlaceholder>
            :
            <>
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.priceDetailHeadingView}>
                <Text style={styles.priceDetailHeadingText}>{strings.paymentsLabel}</Text>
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
          {/* <Image style={styles.borderStyles} source={LINE_IMAGE} />
          {props.isLoading ?
            <SkeletonPlaceholder borderRadius={4}>
              <View style={{
                 width: '90%',
                 height: verticalScale(40),
                 marginVertical: verticalScale(20),
                 marginHorizontal:verticalScale(20),
                 alignSelf: 'center'
              }} />
            </SkeletonPlaceholder>
            :    <Button onPress={props.handleDownloadInvoice} buttonText={strings.downloadInvoiceLabel} style={{ width: '50%', alignSelf: 'center', marginBottom: verticalScale(30) }} />} */}
        </ScrollView>
      </View>
    </View>
  );
};

export default PurchaseOrderDetails;
