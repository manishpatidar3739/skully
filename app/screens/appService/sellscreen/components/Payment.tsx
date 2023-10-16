import React from "react";
import { FlatList, GestureResponderEvent, Image, ListRenderItem, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";
import { BANK_ICON, BILLING_ADDRESS_ICON, DEFAULT_CARD_ICON, DROPDOWN_ICON, HAT1_IMAGE, IDENTIFY_ICON, LINE_IMAGE, NEW_LISTING_ICON, PAYMENT_BG_IMAGE, PAYMENT_SUCCESS, RIGHT_ARROW_PAYMENTS, SEE_ALL_ARROW, STRAIGHT_LINE_IMAGE, VERIFY_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import strings from "../../../../components/locales";
import { VictoryAxis, VictoryBar, VictoryChart, VictoryGroup, VictoryStack } from "victory-native";
import { DimensionsScale } from "../../../../theme/Dimensions";

interface PaymentInterface {
  handlePuchaseData: ListRenderItem<number> | null | undefined;
  handleEarningSeeAll: ((event: GestureResponderEvent) => void) | undefined;
  handleVerifyAccount: ((event: GestureResponderEvent) => void) | undefined;
  handleBankDetails: ((event: GestureResponderEvent) => void) | undefined;
  handleDefaultCard: ((event: GestureResponderEvent) => void) | undefined;
  handleBankAddress: ((event: GestureResponderEvent) => void) | undefined;
  handleRecentSales: ListRenderItem<number> | null | undefined;
  handlePayouts: ListRenderItem<number> | null | undefined;
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
}

const PaymentView = (props: PaymentInterface) => {

  const data: any[] = [
    { date: '04 Sep', earnings: "$50" },
    { date: '05 Sep', earnings: "$30" },
    { date: '06 Sep', earnings: "$44" },
    { date: '07 Sep', earnings: "$44" },
    { date: '08 Sep', earnings: "$50" },
    { date: '09 Sep', earnings: "$46" },
  ];

  const data1:any[] = [
    { date: '04 Sep', earnings: "$40" },
    { date: '05 Sep', earnings: "$32" },
    { date: '06 Sep', earnings: "$28" },
    { date: '07 Sep', earnings: "$28" },
    { date: '08 Sep', earnings: "$01" },
    { date: '09 Sep', earnings: "$20" },
  ];
  
  // Function to parse the earnings string to a number
  const parseEarnings = (earnings: string) => {
    return parseFloat(earnings.replace('$', ''));
  };

  // Convert the earnings strings to numbers
  const parsedData = data?.length > 0 && data.map((item) => ({
    date: item.date,
    earnings: parseEarnings(item.earnings),
  }));

  const parsedData1 = data1?.length > 0 && data1.map((item) => ({
    date: item.date,
    earnings: parseEarnings(item.earnings),
  }));

  const COLORS = [
    '#A1E8A8',
    '#FC8267',
  ];

  return (
    <View style={styles.mainContainer}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }} >
        <View style={styles.firstContainPayment}>
          <Image resizeMode="contain" style={styles.skullyBlanceCard} source={PAYMENT_BG_IMAGE} />
          <View style={styles.cardBalanceView}>
            <Text style={[styles.skullyBalanceText, { fontSize: verticalScale(16) }]}>Your Balance</Text>
            <Text style={{ marginVertical: verticalScale(8), fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(25) }}>$400.00</Text>
            <Text style={styles.skullyBalanceText}>Your growth increases by <Text style={{ fontFamily: fonts.heavy }}>24%</Text>from last month</Text>
          </View>
          <View style={styles.cardContainer}>
            <View style={{ paddingHorizontal: verticalScale(10) }}>
              <Text style={styles.priceTextStyle}>$200.00</Text>
              <Text style={styles.priceTextIncomeStyle}>Income</Text>
            </View>
            <Image resizeMode="contain" style={styles.lineStraightStyle} source={STRAIGHT_LINE_IMAGE} />
            <View style={{ paddingHorizontal: verticalScale(10) }}>
              <Text style={[styles.priceTextStyle, { color: '#FC8267' }]}>$200.00</Text>
              <Text style={styles.priceTextIncomeStyle}>Spended</Text>
            </View>
            <Image resizeMode="contain" style={styles.lineStraightStyle} source={STRAIGHT_LINE_IMAGE} />
            <View style={{ paddingHorizontal: verticalScale(10) }}>
              <Text style={[styles.priceTextStyle, { color: '#6DC8E4' }]}>$200.00</Text>
              <Text style={styles.priceTextIncomeStyle}>Profit</Text>
            </View>
          </View>
        </View>
        <View style={styles.secondContainPayment}>
          <View>
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Analytics:</Text>
              <TouchableOpacity style={[styles.seeAllTextView, { borderWidth: 1, borderColor: colors.primaryRedColor, paddingHorizontal: verticalScale(10), borderRadius: 5 }]}>
                <Text style={styles.seeAllMainTextStyle} >Weekly</Text>
                <Image style={[styles.mainSeeAllImage, { left: 3 }]} source={DROPDOWN_ICON} />
              </TouchableOpacity>
            </View>

            <View style={{ paddingHorizontal: 0, alignItems: 'center' }}>
              <VictoryChart width={parsedData || parsedData1 ? DimensionsScale.width / 0.8 : DimensionsScale.width / 1 }>
                <VictoryGroup
                  offset={26}
                // animate={{
                //   duration: 2000,
                //   onLoad: { duration: 1000 }
                // }}
                >
                 {parsedData && <VictoryBar
                    cornerRadius={2}
                    colorScale={COLORS}
                    data={parsedData}
                    x="date"
                    labels={({ datum }) => '$' + datum._y} // Display earnings as labels
                    y="earnings"
                    style={{
                      labels: {
                        fill: colors.blackCommonColor, // Text color
                        fontSize: verticalScale(10), // Font size
                        fontFamily: fonts.light
                      },
                    }}
                    barWidth={24}
                  />}
                 {parsedData1 && <VictoryBar
                    cornerRadius={2}
                    colorScale={COLORS}
                    data={parsedData1}
                    x="date"
                    labels={({ datum }) => '$' + datum._y} // Display earnings as labels
                    y="earnings"
                    style={{
                      labels: {
                        fill: colors.blackCommonColor, // Text color
                        fontSize: verticalScale(10), // Font size
                        fontFamily: fonts.light
                      },
                    }}
                    barWidth={24}
                  />}
                </VictoryGroup>
                <VictoryAxis
                  crossAxis={false}
                  style={{
                    axis: { stroke: 'none' }, // Hide the x-axis line
                    ticks: { stroke: 'none' }, // Hide the x-axis ticks
                    tickLabels: {
                      fill: colors.blackCommonColor, // Text color
                      fontSize: verticalScale(12), // Font size
                      fontFamily: fonts.light
                    }, // Adjust the font size of the tick labels
                  }}
                />
              </VictoryChart>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
              <View style={{ paddingRight: verticalScale(20), flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ backgroundColor: '#A1E8A8', height: verticalScale(10), width: verticalScale(10), borderRadius: verticalScale(2) }} />
                <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12), color: colors.blackCommonColor }}> Selling price</Text>
              </View>
              <View style={{ paddingRight: verticalScale(20), flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ backgroundColor: '#FC8267', height: verticalScale(10), width: verticalScale(10), borderRadius: verticalScale(2) }} />
                <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12), color: colors.blackCommonColor }}> Buying price</Text>
              </View>
            </View>

            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Recent Purchase</Text>
              <View style={styles.seeAllTextView}>
                <Text style={styles.seeAllMainTextStyle} >See All</Text>
                <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <FlatList
              data={[1, 2]}
              renderItem={props.handlePuchaseData}
              contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Recent Sales</Text>
              <View style={styles.seeAllTextView}>
                <Text style={styles.seeAllMainTextStyle} >See All</Text>
                <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <FlatList
              data={[1, 2]}
              renderItem={props.handleRecentSales}
              contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <View style={styles.payoutesContainer}>
              <Text style={styles.payoutsTextStyle}>Earnings</Text>
              <TouchableOpacity onPress={props.handleEarningSeeAll} style={styles.seeAllTextView}>
                <Text style={styles.seeAllMainTextStyle} >See All</Text>
                <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={[1, 2, 3]}
              renderItem={props.handlePayouts}
              contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
            />
            <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
            <Text style={[styles.payoutsTextStyle, { paddingHorizontal: verticalScale(20) }]}>{strings.settingLabel}</Text>
            <View style={styles.mainPaymentSettingContainer}>
              <TouchableOpacity onPress={props.handleVerifyAccount} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={[styles.bankAccountimageStyle]} source={VERIFY_IMAGE} />
                  <Text style={styles.bankAccountTextStyle}>{strings.verifyYourIdentityLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
              <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
              <TouchableOpacity onPress={props.handleBankDetails} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={[styles.bankAccountimageStyle, { tintColor: colors.bankIconColor }]} source={BANK_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
              <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
              <TouchableOpacity onPress={props.handleDefaultCard} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={styles.bankAccountimageStyle} source={DEFAULT_CARD_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.defaultCardLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
              <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
              <TouchableOpacity onPress={props.handleBankAddress} style={styles.bankAccountContainer}>
                <View style={styles.bankAccountImageContain}>
                  <Image style={styles.bankAccountimageStyle} source={BILLING_ADDRESS_ICON} />
                  <Text style={styles.bankAccountTextStyle}>{strings.billingAddressLabel}</Text>
                </View>
                <View style={styles.rightArrowContainer}>
                  <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                </View>
              </TouchableOpacity>
            </View>
            <View style={{ marginVertical: verticalScale(15) }}>
              <Button
                buttonText={strings.createListing}
                buttonType={'primary'}
                leftBtnImage={true}
                leftIconStyle={{ top: verticalScale(1) }}
                leftIconImage={NEW_LISTING_ICON}
                onPress={props.handleNewListing}
                style={{ width: '85%', alignSelf: 'center', paddingVertical: verticalScale(12) }}
              />
            </View>
          </View>
        </View>
      </ScrollView>

    </View>

  );
};

export default PaymentView;
