import React, { useState } from "react";
import { FlatList, GestureResponderEvent, Image, Keyboard, ListRenderItem, Platform, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";
import styles from "./styles";
import { BANK_ICON, BILLING_ADDRESS_ICON, DEFAULT_CARD_ICON, DROPDOWN_ICON, HAT1_IMAGE, IDENTIFY_ICON, LINE_IMAGE, NEW_LISTING_ICON, PAYMENT_BG_IMAGE, PAYMENT_SUCCESS, RIGHT_ARROW_PAYMENTS, SEE_ALL_ARROW, STRAIGHT_LINE_IMAGE, VERIFY_IMAGE, WITHDRAW_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import strings from "../../../../components/locales";
import { VictoryAxis, VictoryBar, VictoryChart, VictoryGroup, VictoryStack, VictoryTheme } from "victory-native";
import { DimensionsScale } from "../../../../theme/Dimensions";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { Dimensions } from "react-native";

interface PaymentInterface {
  handleWithdraw: ((event: GestureResponderEvent) => void) | undefined;
  handleSeeAllPayments: any;
  earningData: any;
  isLoading: any;
  recentSalesData: any;
  recentPurchaseData: any;
  soldData: any;
  walletBalanceSpending: any;
  handleFilterLabelModal(arg0: string): void;
  filterLabel: any;
  purchaseData: any;
  defaultBankLabelData: any;
  defaultCardLabelData: any;
  setWeeklyModal(arg0: boolean): void;
  handleFilterModal: ((event: GestureResponderEvent) => void) | undefined;
  weeklyModal: any;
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
  const COLORS = [
    '#A1E8A8',
    '#FC8267',
  ];
  const { width, height } = Dimensions.get('window');


  return (
    <TouchableOpacity
      activeOpacity={1} onPress={() => props.setWeeklyModal(false)} style={styles.mainContainer}>
      <View style={styles.mainContainer}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }} >
          <View style={{ flex: 1 }} onStartShouldSetResponder={() => true}>
            <View style={[styles.firstContainPayment, { height: verticalScale(200) }]}>
              <Image resizeMode="contain" style={styles.skullyBlanceCard} source={PAYMENT_BG_IMAGE} />
              <View style={styles.cardBalanceView}>
                <Text style={[styles.skullyBalanceText, { fontSize: verticalScale(16) }]}>Your Balance</Text>
                <Text style={{ marginVertical: verticalScale(8), fontFamily: fonts.heavy, color: colors.commonWhiteColor, fontSize: verticalScale(25) }}>{props?.walletBalanceSpending?.walletBalance}</Text>
                {/* <Text style={styles.skullyBalanceText}>Your growth increases by <Text style={{ fontFamily: fonts.heavy }}>24%</Text>from last month</Text> */}
                {/* <TouchableOpacity onPress={props.handleWithdraw} style={{backgroundColor:colors.primaryRedColor,paddingHorizontal:verticalScale(7),paddingVertical:verticalScale(4), borderRadius:3,marginVertical:10,bottom:5}}>
                  <Text style={{ fontFamily:fonts.light, fontSize:verticalScale(10), color:colors.commonWhiteColor }}>Withdraw</Text>
                </TouchableOpacity> */}
                <TouchableOpacity onPress={props.handleWithdraw} style={{backgroundColor:colors.primaryRedColor,paddingHorizontal:verticalScale(30),paddingVertical:verticalScale(10), borderRadius:3,marginVertical:10,bottom:5}}>
                  <Text style={{ fontFamily:fonts.light, fontSize:verticalScale(16), color:colors.commonWhiteColor }}>Withdraw</Text>
                </TouchableOpacity>
              </View>
              {/* <View style={styles.cardContainer}>
                <View style={{ paddingHorizontal: verticalScale(5), alignItems: 'center' }}>
                  <Text style={[styles.priceTextStyle, { color: '#6DC8E4' }]}>{props?.walletBalanceSpending?.income}</Text>
                  <Text style={styles.priceTextIncomeStyle}>Income</Text>
                </View>
                <Image resizeMode="contain" style={styles.lineStraightStyle} source={STRAIGHT_LINE_IMAGE} />
                <View style={{ paddingHorizontal: verticalScale(5), alignItems: 'center' }}>
                  <Text style={[styles.priceTextStyle, { color: '#FC8267' }]}>{props?.walletBalanceSpending?.spended}</Text>
                  <Text style={styles.priceTextIncomeStyle}>Expenses</Text>
                </View>
                <Image resizeMode="contain" style={styles.lineStraightStyle} source={STRAIGHT_LINE_IMAGE} />
                <View style={{ paddingHorizontal: verticalScale(5), alignItems: 'center' }}>
                  <Text style={[styles.priceTextStyle, { color: props?.walletBalanceSpending.isProfitNegative ? 'red' : '#6BC874' }]}>{props?.walletBalanceSpending?.profit}</Text>
                  <Text style={styles.priceTextIncomeStyle}>Profit</Text>
                </View>
                <Image resizeMode="contain" style={styles.lineStraightStyle} source={STRAIGHT_LINE_IMAGE} />
                <TouchableOpacity style={{ paddingHorizontal: verticalScale(5), alignItems: 'center' }}>
                  <Image resizeMode="contain" style={{ width: 20, height: 20 }} source={WITHDRAW_IMAGE} />
                  <Text style={styles.priceTextIncomeStyle}>Withdraw</Text>
                </TouchableOpacity>
              </View> */}
            </View>
            <View style={styles.secondContainPayment}>
              <View>
                {/* {props?.purchaseData?.length > 0 || props?.soldData.length > 0 && <View style={styles.payoutesContainer}>
                  <Text style={styles.payoutsTextStyle}>Analytics:</Text>
                  <TouchableOpacity onPress={props.handleFilterModal} style={[styles.seeAllTextView, { borderWidth: 1, borderColor: colors.primaryRedColor, paddingHorizontal: verticalScale(10), borderRadius: 5 }]}>
                    <Text style={styles.seeAllMainTextStyle} >{props.filterLabel}</Text>
                    <Image style={[styles.mainSeeAllImage, { left: 3 }]} source={DROPDOWN_ICON} />
                  </TouchableOpacity>
                  {props.weeklyModal && <View style={styles.mainMenuModalView}>
                    <TouchableOpacity onPress={() => props.handleFilterLabelModal('Weekly')} style={styles.menuOptionItem}>
                      <Text style={styles.menuOptionText}>{'Weekly'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => props.handleFilterLabelModal('Monthly')} style={styles.menuOptionItem}>
                      <Text style={styles.menuOptionText}>{'Monthly'}</Text>
                    </TouchableOpacity>
                  </View>}
                </View>} */}

                {/* {props?.soldData?.length > 0 || props?.purchaseData?.length > 0 ?
                  <>
                    <Text style={[styles.payoutsTextStyle, { paddingLeft: 20 }]}>Analytics:</Text>
                    <View style={{ paddingHorizontal: 0, alignItems: 'center' }}>
                      <VictoryChart
                        width={width}
                        // padding={90}
                        domainPadding={{ x: 120, y: 120 }}
                      >
                        <VictoryGroup
                          offset={22}
                        // animate={{
                        //   duration: 2000,
                        //   onLoad: { duration: 1000 }

                        // }}
                        >
                          {props?.purchaseData?.length > 0 && <VictoryBar
                            cornerRadius={2}
                            colorScale={[
                              '#A1E8A8',
                            ]}
                            data={props?.purchaseData}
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
                            barWidth={21}
                          />}
                          {props?.soldData?.length > 0 && <VictoryBar
                            cornerRadius={2}
                            colorScale={[
                              '#FC8267',
                            ]}
                            data={props?.soldData}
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
                            barWidth={21}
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
                  </>
                  : null}
                <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
                  {props?.purchaseData?.length > 0 && <View style={{ paddingRight: verticalScale(20), flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: '#A1E8A8', height: verticalScale(10), width: verticalScale(10), borderRadius: verticalScale(2) }} />
                    <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12), color: colors.blackCommonColor }}> Purchase price</Text>
                  </View>}
                  {props?.soldData?.length > 0 && <View style={{ paddingRight: verticalScale(20), flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: '#FC8267', height: verticalScale(10), width: verticalScale(10), borderRadius: verticalScale(2) }} />
                    <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(12), color: colors.blackCommonColor }}> Sold price</Text>
                  </View>}
                </View> */}

                {props?.recentPurchaseData?.length > 0 &&
                  <>
                    {/* <Image style={[styles.borderStyles]} source={LINE_IMAGE} /> */}
                    <View style={styles.payoutesContainer}>
                      <Text style={styles.payoutsTextStyle}>Recent Purchases</Text>
                      <TouchableOpacity onPress={() => props.handleSeeAllPayments(props.recentPurchaseData, 'Recent Purchases', 'isPurchase')} style={styles.seeAllTextView}>
                        <Text style={styles.seeAllMainTextStyle} >See All</Text>
                        <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
                      </TouchableOpacity>
                    </View>
                  </>
                }
                <FlatList
                  data={props.recentPurchaseData?.slice(0, 2)}
                  renderItem={props.handlePuchaseData}
                  contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
                />

                {props?.recentSalesData?.length > 0 &&
                  <>
                    <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
                    <View style={styles.payoutesContainer}>
                      <Text style={styles.payoutsTextStyle}>Recent Sales</Text>
                      <TouchableOpacity onPress={() => props.handleSeeAllPayments(props.recentSalesData, 'Recent Sales', 'isSales')} style={styles.seeAllTextView}>
                        <Text style={styles.seeAllMainTextStyle} >See All</Text>
                        <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
                      </TouchableOpacity>
                    </View>
                  </>
                }
                <FlatList
                  data={props.recentSalesData?.slice(0, 2)}
                  renderItem={props.handleRecentSales}
                  contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
                />
                {props.earningData.length > 0 &&
                  <>
                    <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
                    <View style={styles.payoutesContainer}>
                      <Text style={styles.payoutsTextStyle}>Earnings</Text>
                      <TouchableOpacity onPress={props.handleEarningSeeAll} style={styles.seeAllTextView}>
                        <Text style={styles.seeAllMainTextStyle} >See All</Text>
                        <Image style={styles.mainSeeAllImage} source={SEE_ALL_ARROW} />
                      </TouchableOpacity>
                    </View>
                  </>

                }

                <FlatList
                  data={props.earningData?.slice(0, 3)}
                  renderItem={props.handlePayouts}
                  contentContainerStyle={{ marginTop: verticalScale(10), width: '100%', paddingHorizontal: verticalScale(20) }}
                />
                <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
                {/* <Text style={[styles.payoutsTextStyle, { paddingHorizontal: verticalScale(20) }]}>{strings.settingLabel}</Text> */}
                {/* <View style={styles.mainPaymentSettingContainer}>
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
                      <View>
                        <Text style={styles.bankAccountTextStyle}>{strings.bankAccountLabel}</Text>
                        {props?.defaultBankLabelData && <Text style={[styles.bankAccountTextStyle, { color: colors.inputLabelColor, fontSize: verticalScale(12), fontFamily: fonts.light, textTransform: 'uppercase' }]}>A/C - {props?.defaultBankLabelData}</Text>}
                      </View>
                    </View>
                    <View style={styles.rightArrowContainer}>
                      <Image style={styles.rightIconStyle} source={RIGHT_ARROW_PAYMENTS} />
                    </View>
                  </TouchableOpacity>
                  <Image style={[styles.borderStyles]} source={LINE_IMAGE} />
                  <TouchableOpacity onPress={props.handleDefaultCard} style={styles.bankAccountContainer}>
                    <View style={styles.bankAccountImageContain}>
                      <Image style={styles.bankAccountimageStyle} source={DEFAULT_CARD_ICON} />
                      <View>
                        <Text style={styles.bankAccountTextStyle}>{strings.defaultCardLabel}</Text>
                        {props?.defaultCardLabelData && <Text style={[styles.bankAccountTextStyle, { color: colors.inputLabelColor, fontSize: verticalScale(12), fontFamily: fonts.light, textTransform: 'uppercase' }]}>{props?.defaultCardLabelData}</Text>}
                      </View>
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
                </View> */}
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
          </View>
        </ScrollView>
      </View>
    </TouchableOpacity>
  );
};

export default PaymentView;
