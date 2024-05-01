import React from "react";
import { Text, TouchableOpacity, View, ListRenderItem, GestureResponderEvent } from "react-native";
import { HEADER_POSTER } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import LisitngsView from "./Listings";
import PaymentView from "./Payment";
import styles from "./styles";
import strings from "../../../../components/locales";
import { fonts } from "../../../../theme/Fonts";
import LinearGradient from "react-native-linear-gradient";

interface SellScreenViewInterface {
  defaultBankLabelData: any;
  defaultCardLabelData: any;
  handleWithdraw: any;
  earningData: any;
  purchaseData: any;
  soldData: any;
  handleFilterLabelModal: (arg0: string) => void;
  filterLabel: any;
  setWeeklyModal: (arg0: boolean) => void;
  weeklyModal: any;
  handleBankDetails: any;
  handleDefaultCard: any;
  handleBankAddress: ((event: GestureResponderEvent) => void) | undefined;
  handleRecentSales: any;
  handleVerifyAccount: any;
  handlePayouts: ListRenderItem<number> | null | undefined;
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
  handleFilterModal: any;
  handlepublishedHat: any;
  draftListing: any;
  handleSeeAllPayments: any;
  handledraftListing: ListRenderItem<any> | null | undefined;
  userData: any;
  handleLogout: any;
  isLoading: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  soldItems: any;
  publishedHat: any;
  handleSeeAll: any;
  walletBalanceSpending: any;
  handlesoldItems: any;
  activeListings: any;
  handleactiveListings: any;
  handleEarningSeeAll: any;
  soldItemLabel: any;
  activeLisitingLabel: any;
  draftListingLabel: any;
  publishedHatsLabel: any;
  recentPurchaseData: any;
  recentSalesData: any;
  handlePuchaseData: any;
}

const SellScreenView = (props: SellScreenViewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        {/* <LinearGradient colors={[
          'rgba(0, 0, 0, 0.7)',
          'rgba(0, 0, 0, 1)',
          'rgba(0, 0, 0, 1)']
        }> */}
        {/* <ImageBackground style={styles.mainImageHeaderBack} source={HEADER_POSTER} > */}
        <View style={styles.mainImageHeaderBack} >
          <Text style={styles.youtStoreText}>{strings.yourStoreLabel}</Text>
        </View>
        {/* </ImageBackground> */}
        {/* </LinearGradient> */}
      </View>
      <View style={styles.secondContainer}>
        <View style={styles.tabContainerStyle}>
          <TouchableOpacity onPress={() => props.handleSelectTab(1)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 1 ? 1 : 0, borderBottomColor: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 1 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 1 ? fonts.heavy : fonts.light }]}>{strings.listingLabel}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => props.handleSelectTab(2)} style={[styles.tabContain, { borderBottomWidth: props.selectedTab == 2 ? 1 : 0, borderBottomColor: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor }]}>
            <Text style={[styles.tabTextStyle, { color: props.selectedTab == 2 ? colors.primaryRedColor : colors.blackCommonColor, fontFamily: props.selectedTab == 2 ? fonts.heavy : fonts.light }]}>{strings.paymentsLabel}</Text>
          </TouchableOpacity>
        </View>
        {props.selectedTab == 1 &&
          <LisitngsView
            soldItems={props.soldItems}
            handlesoldItems={props.handlesoldItems}
            activeListings={props.activeListings}
            handleactiveListings={props.handleactiveListings}
            handleSeeAll={props.handleSeeAll}
            userData={props.userData}
            handledraftListing={props.handledraftListing}
            handleNewListing={props.handleNewListing}
            isLoading={props.isLoading}
            draftListing={props.draftListing}
            soldItemLabel={props.soldItemLabel}
            activeLisitingLabel={props.activeLisitingLabel}
            draftListingLabel={props.draftListingLabel}
            publishedHat={props.publishedHat}
            publishedHatsLabel={props.publishedHatsLabel}
            handlepublishedHat={props.handlepublishedHat}
          />
        }
        {props.selectedTab == 2 &&
          <PaymentView
            handleNewListing={props.handleNewListing}
            weeklyModal={props.weeklyModal}
            handleFilterModal={props.handleFilterModal}
            setWeeklyModal={props.setWeeklyModal}
            handleDefaultCard={props.handleDefaultCard}
            handleWithdraw={props.handleWithdraw}
            walletBalanceSpending={props.walletBalanceSpending}
            filterLabel={props.filterLabel}
            handlePayouts={props.handlePayouts}
            handleVerifyAccount={props.handleVerifyAccount}
            handleRecentSales={props.handleRecentSales}
            handleBankDetails={props.handleBankDetails}
            handleBankAddress={props.handleBankAddress}
            handleEarningSeeAll={props.handleEarningSeeAll}
            handleSeeAllPayments={props.handleSeeAllPayments}
            handlePuchaseData={props.handlePuchaseData}
            handleFilterLabelModal={props.handleFilterLabelModal}
            purchaseData={props.purchaseData}
            soldData={props.soldData}
            earningData={props.earningData}
            recentPurchaseData={props.recentPurchaseData}
            recentSalesData={props.recentSalesData}
            isLoading={props.isLoading}
            defaultBankLabelData={props.defaultBankLabelData}
            defaultCardLabelData={props.defaultCardLabelData}
          />
        }
      </View>

    </View>
  );
};
export default SellScreenView;
