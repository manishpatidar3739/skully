import React from "react";
import { Text, TouchableOpacity, View, Image, ImageBackground, ListRenderItem, StatusBar, GestureResponderEvent } from "react-native";
import { HEADER_POSTER } from "../../../../theme/constantImages";
import { colors } from "../../../../theme/colors";
import LisitngsView from "./Listings";
import PaymentView from "./Payment";
import styles from "./styles";
import strings from "../../../../components/locales";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import LinearGradient from "react-native-linear-gradient";
import { Alert } from "react-native";
import { FlatList } from "react-native";

interface SellScreenViewInterface {
  handleBankAddress: ((event: GestureResponderEvent) => void) | undefined;
  handleRecentSales: any;
  handlePayouts: ListRenderItem<number> | null | undefined;
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
  draftListing: readonly any[] | null | undefined;
  handledraftListing: ListRenderItem<any> | null | undefined;
  userData: any;
  handleLogout: any;
  handleSelectTab(arg0: number): void;
  selectedTab: number;
  soldItems: any;
  handleSeeAll: any;
  handlesoldItems: any;
  activeListings: any;
  handleactiveListings: any;
  likesData: any;
}

const SellScreenView = (props: SellScreenViewInterface) => {
  console.log("🚀 ~ file: sellscreen.tsx:48 ~ SellScreenView ~ props.selectedTab:", props.selectedTab)

  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <LinearGradient colors={[
          'rgba(0, 0, 0, 0.7)',
          'rgba(0, 0, 0, 1)',
          'rgba(0, 0, 0, 1)']
        }>
          <ImageBackground style={styles.mainImageHeaderBack} source={HEADER_POSTER} >
            <Text style={styles.youtStoreText}>{strings.yourStoreLabel}</Text>
          </ImageBackground>
        </LinearGradient>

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
            draftListing={props.draftListing}
          />
        }
        {props.selectedTab == 2 &&
          <PaymentView
            handleNewListing={props.handleNewListing}
            handlePayouts={props.handlePayouts}
            handleRecentSales={props.handleRecentSales}
            handleBankAddress={props.handleBankAddress}
          />
        }
      </View>

    </View>
  );
};
export default SellScreenView;
