import React, { LegacyRef } from "react";
import { Image, Text, View, ScrollView, FlatList, Animated, GestureResponderEvent } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, HAT1_IMAGE, HAT6_IMAGE, LIKE_IMAGE_ICON, LINE_IMAGE } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import ImageLoader from "../../../../components/ImageLoader/imageloader";


interface ListingPreviewInterface {
  handleSalesReceipt: ((event: GestureResponderEvent) => void) | undefined;
  hatDetail: readonly any[] | null | undefined;
  currentIndex: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  sellerHatDetail: any;
  saleHatDetail: any;
  imageArray: any;
  params: any;
  handleFullFillItem: any;
  handleConfirmPublish: any;
}
const ListingPreviewView = (props: ListingPreviewInterface) => {

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Header
          HeaderText={strings.listingPreviewLabel}
          leftImg={BACK_ICON}
          isGoBack={true}
        />
      </View>
      <View style={styles.secondContainer}>
        <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          {props.params.isSales ?
            <>
              <View style={styles.container}>
                <FlatList
                  ref={props.flatListRef}
                  onViewableItemsChanged={props.onViewRef.current}
                  viewabilityConfig={props.viewConfigRef.current}
                  data={props?.imageArray?.length > 0 ? props?.imageArray : [{}]}
                  renderItem={({ item, index }) => props.renderItem(item, index)}
                  keyExtractor={(item, index) => index.toString()}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  pagingEnabled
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
                    { useNativeDriver: false }
                  )} /><View style={styles.indicatorContainer}>
                  <View style={styles.currentIndexView}>
                    <Text style={styles.currentIndexLabel}>{props?.currentIndex + 1}/{props?.imageArray?.length}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.mainContentContainer}>
                <View style={styles.priceNameView}>
                  <View>
                    <Text style={[styles.capNameText, { width: verticalScale(230) }]}>{props?.saleHatDetail?.attributes?.item_title}</Text>
                    {props?.saleHatDetail?.attributes?.shipping_amount ? <Text style={[styles.sizeTextStyle, { paddingTop: 10 }]}>Shipping Price: {props?.saleHatDetail?.attributes?.shipping_amount}</Text> : null}
                  </View>
                  <View>
                    <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>{props?.saleHatDetail?.attributes?.amount}</Text>
                  </View>
                </View>
                <View style={{ paddingVertical: verticalScale(10) }}>
                  <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                    {props?.saleHatDetail?.attributes?.item_description}
                  </Text>
                  {props?.saleHatDetail?.attributes?.shipping_address && <Text style={styles.largeTextStyle}>
                    {strings.deliveryAddressLabel}
                  </Text>}
                  <View style={{}}>
                    <Text style={[styles.priceDetailTextStyle, { width: '75%',textTransform:'capitalize' }]}>{props?.saleHatDetail?.attributes?.shipping_address?.fullname}</Text>
                    <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>{props?.saleHatDetail?.attributes?.shipping_address?.line1}</Text>
                    {props?.saleHatDetail?.attributes?.shipping_address?.line2 && <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 0, paddingBottom: 5 }]}>{props?.saleHatDetail?.attributes?.shipping_address?.line2}</Text>}
                    <Text style={styles.priceDetailTextStyle}>{props?.saleHatDetail?.attributes?.shipping_address?.city}  • {props?.saleHatDetail?.attributes?.shipping_address?.pincode}  • {props?.saleHatDetail?.attributes?.shipping_address?.state}</Text>
                    <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, paddingTop: verticalScale(20) }]}>{props?.saleHatDetail?.attributes?.shipping_address?.phone_number}</Text>
                  </View>

                </View>
                <FlatList
                  data={props?.hatDetail}
                  numColumns={2}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
                  renderItem={({ item }: any) => {
                    return (
                      <View style={styles.sizeViewContainer}>
                        <Text style={styles.sizeTextStyle}>
                          {item?.keyname}
                        </Text>
                        <Text style={styles.largeTextStyle}>
                          {item?.detail}
                        </Text>
                      </View>
                    )
                  }}
                />
                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                {props?.params?.navType == 'Listings' ?
                  props?.saleHatDetail?.attributes?.fullfillment_status == 'fullfilled' ?
                    <Button
                      buttonText={'Sales Receipt'}
                      style={styles.buttonStyle}
                      isButtonDisabled={true}
                      onPress={props.handleSalesReceipt}
                      loading={false}
                    />
                    :
                    <Button
                      buttonText={strings.fullfillItemLabel}
                      style={styles.buttonStyle}
                      isButtonDisabled={true}
                      onPress={props.handleFullFillItem}
                      loading={false}
                    />
                  :
                  <>
                    <View style={{ paddingHorizontal: verticalScale(30) }}>
                      <Text style={styles.descrptionStyles}>In publishing this listing, you agree to our Terms & Condition and Privacy Policy</Text>
                    </View>
                    <Button
                      buttonText={strings.confirmPublishLabel}
                      style={styles.buttonStyle}
                      onPress={props.handleConfirmPublish}
                    />
                  </>
                }
              </View>
            </>
            :
            <>
              <View style={styles.container}>
                {props?.params?.navType == 'Listings' ?
                  <View>
                    <View style={styles.imageSliderContainer}>
                      {props?.sellerHatDetail?.attributes?.publish_status == 'sold' || props?.sellerHatDetail?.attributes?.publish_status == 'fullfilled' && <View style={{ backgroundColor: '#FDA9A94D', zIndex: 9999, position: 'absolute', left: 0, right: 0, bottom: 0, top: 0, alignItems: 'center', justifyContent: 'center' }} >
                        <View style={styles.statusTextViewStyle}>
                          <Text style={styles.statusTextStyle}>{'Sold'}</Text>
                        </View>
                      </View>}
                      <ImageLoader mainImageStyle={styles.imageSliderContainer} source={{ uri: props?.sellerHatDetail?.attributes?.picture_url }} />
                    </View>
                  </View>
                  :
                  <>
                    <FlatList
                      ref={props.flatListRef}
                      onViewableItemsChanged={props.onViewRef.current}
                      viewabilityConfig={props.viewConfigRef.current}
                      data={props?.imageArray?.length > 0 ? props?.imageArray : [{}]}
                      renderItem={({ item, index }) => props.renderItem(item, index)}
                      keyExtractor={(item, index) => index.toString()}
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      pagingEnabled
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
                        { useNativeDriver: false }
                      )} /><View style={styles.indicatorContainer}>
                      <View style={styles.currentIndexView}>
                        <Text style={styles.currentIndexLabel}>{props?.currentIndex + 1}/{props?.imageArray?.length}</Text>
                      </View>
                    </View></>}
              </View>
              <View style={styles.mainContentContainer}>
                <View style={styles.priceNameView}>
                  <Text style={[styles.capNameText, { width: verticalScale(230) }]}>{props?.sellerHatDetail?.attributes?.title}</Text>
                  <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>{props?.sellerHatDetail?.attributes?.price}</Text>
                </View>
                <View style={{ paddingVertical: verticalScale(10) }}>
                  <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                    {props?.sellerHatDetail?.attributes?.description}
                  </Text>
                </View>
                <FlatList
                  data={props?.hatDetail}
                  numColumns={2}
                  showsHorizontalScrollIndicator={false}
                  scrollEnabled={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
                  renderItem={({ item }: any) => {
                    return (
                      <View style={styles.sizeViewContainer}>
                        <Text style={styles.sizeTextStyle}>
                          {item?.keyname}
                        </Text>
                        <Text style={styles.largeTextStyle}>
                          {item?.detail}
                        </Text>
                      </View>
                    )
                  }}
                />
                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                {props?.params?.navType == 'Listings' ?
                  props?.sellerHatDetail?.attributes?.fullfillment_status == 'fullfilled' ?
                    <Button
                      buttonText={'Sales Receipt'}
                      style={styles.buttonStyle}
                      isButtonDisabled={true}
                      onPress={props.handleSalesReceipt}
                      loading={false}
                    />
                    :
                    <Button
                      buttonText={strings.fullfillItemLabel}
                      style={styles.buttonStyle}
                      isButtonDisabled={true}
                      onPress={props.handleFullFillItem}
                      loading={false}
                    />
                  :
                  <>
                    <View style={{ paddingHorizontal: verticalScale(30) }}>
                      <Text style={styles.descrptionStyles}>In publishing this listing, you agree to our Terms & Condition and Privacy Policy</Text>
                    </View>
                    <Button
                      buttonText={strings.confirmPublishLabel}
                      style={styles.buttonStyle}
                      onPress={props.handleConfirmPublish}
                    />
                  </>
                }
              </View>
            </>
          }
        </ScrollView>
      </View>
    </View>
  );
};
export default ListingPreviewView;
