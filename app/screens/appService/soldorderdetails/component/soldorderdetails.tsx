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

interface SoldOrderDetailsScreenInterface {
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
  handleDefaultCard: ((event: GestureResponderEvent) => void) | undefined;
}

const SoldOrderDetailsScreen = (props: SoldOrderDetailsScreenInterface) => {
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
            <View style={{ alignItems: 'center', paddingBottom: verticalScale(15) }}>
              <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14), color: colors.inputLabelColor }}>ORDER ID - <Text style={{ color: colors.secondaryTabColor, fontFamily: fonts.heavy }}>OD34ERDF56787</Text></Text>
            </View>
            <View>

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
              <Text style={{ color: colors.blackCommonColor, position: 'absolute', left: 20, top: -20, fontFamily: fonts.light, fontSize: verticalScale(14) }}>3 Items</Text>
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
            </View>
            </View>


          </View>
          <Image style={[styles.borderStyles,{marginVertical:30,marginBottom:20}]} source={LINE_IMAGE} />

          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.priceLabel}</Text>
          </View>
          <View style={styles.priceDetailContainer}>
            <View style={styles.priceDetailSecondContainer}>
              <Text style={styles.priceDetailTextStyle}>Price {'(3 Item)'}</Text>
              <Text style={styles.priceDetailTextStyle}>$ 200</Text>
            </View>
            <View style={styles.deliveryChargesContain}>
              <Text style={styles.priceDetailTextStyle}>Delivery Charges</Text>
              <Text style={styles.priceDetailTextStyle}>$ 200</Text>
            </View>
            <Image style={styles.lineStyles} source={LINE_IMAGE} />
            <View style={styles.deliveryChargesContain}>
              <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy }]}>{strings.totalAmountLabel}</Text>
              <Text style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, color: colors.greenLabelColor }]}>{'$ 200'}</Text>
            </View>
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.purchaseByLabel}</Text>
          </View>

          <View style={{ paddingHorizontal: verticalScale(20) }}>
            <View style={styles.purcehaseByView}>
              <View style={{ flexDirection: 'row' }}>
                <Image source={HAT1_IMAGE} style={styles.userImageStyle} />
                <View style={{ paddingLeft: verticalScale(5) }}>
                  <Text numberOfLines={1} style={styles.userNameTextStyle}>Mohit soni</Text>
                  <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={4} onRate={(e: any) => { }} />
                </View>
              </View>
              <View style={styles.chatButtonStyle}>
                <Text style={styles.chatTextStyle}>Chat</Text>
              </View>
            </View>
            <View style={{ alignItems: 'flex-start', width: '100%' }}>
              <OrderTracking />
              <View style={[styles.chatButtonStyle, { width: verticalScale(115), position: 'absolute', right: 0, bottom: 0 }]}>
                <Text style={styles.chatTextStyle}>{strings.changeDateLabel}</Text>
              </View>
            </View>
          </View>

          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.deliveryAddressLabel}</Text>
          </View>
          <View style={styles.mainPaymentSettingContainer}>
            <Text numberOfLines={1} style={[styles.priceDetailTextStyle, { fontFamily: fonts.heavy, textTransform: 'capitalize', width: '50%', fontSize: verticalScale(15) }]}>{'Rahul Singh Rajput'}</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%', paddingTop: 5 }]}>{'2, Park St, Jaya Nagar, Ayappakkam'}</Text>
            <Text style={[styles.priceDetailTextStyle, { paddingVertical: 4 }]}>{'Chennai'}  • {'600056'}  • {'Tamil Nadu'}</Text>
            <Text style={[styles.priceDetailTextStyle, { width: '75%' }]}>{'India'}</Text>
            <Text style={[styles.priceDetailTextStyle, { paddingTop: verticalScale(20) }]}>{'+1-XXXXXXX'}</Text>
          </View>
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.priceDetailHeadingView}>
            <Text style={styles.priceDetailHeadingText}>{strings.transcationDetailsLabel}</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image style={{ width: verticalScale(14), height: verticalScale(14) }} source={INVOICE_ICON} />
              <Text style={styles.invoiceTextStyle}> {strings.invoiceLabel}</Text>
            </View>
          </View>
          <View style={[styles.priceDetailContainer, { marginBottom: verticalScale(20) }]}>
            <View style={styles.priceDetailSecondContainer}>
              <Text style={styles.priceDetailTextStyle}>Date</Text>
              <Text style={styles.priceDetailTextStyle}>23 Nov, 2023</Text>
            </View>
            <View style={styles.deliveryChargesContain}>
              <Text style={styles.priceDetailTextStyle}>Transaction ID</Text>
              <Text style={styles.priceDetailTextStyle}>325667644544</Text>
            </View>
            <View style={styles.deliveryChargesContain}>
              <Text style={styles.priceDetailTextStyle}>Payment Method</Text>
              <Text style={styles.priceDetailTextStyle}>Credit Card</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default SoldOrderDetailsScreen;
