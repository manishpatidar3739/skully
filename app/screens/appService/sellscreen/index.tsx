import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, TouchableOpacity, Text, View } from 'react-native';

import SellScreenView from "./components/sellscreen";
import styles from "./components/styles";
import { CHECKED_TERMS_ICON, CLOSE_ICON, HAT1_IMAGE, HAT2_IMAGE, HAT3_IMAGE, HAT4_IMAGE, HAT5_IMAGE, HAT6_IMAGE, HAT_IMAGE, LINE_IMAGE, PAYMENT_SUCCESS, SEE_ALL_ARROW, UN_CHECKED_TERMS_ICON, UN_LIKE_IMAGE, USER_ICON, USER_ICON_TAB_BAR } from "../../../theme/constantImages";
import { useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { verticalScale } from "../../../utils/scale";

const SellScreen = () => {
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isChecked, setIsChecked] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const { userData }: any = useContext(UserContext);
  const [termsAndConfitionModal, setTermsAndConfitionModal] = useState(false);
  const [likesData, setLikesData] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [soldItems, setsoldItems] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [draftListing, setdraftListing] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [activeListings, setactiveListings] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);


  useEffect(() => {
    setTimeout(() => {
      setTermsAndConfitionModal(false);
    }, 1500);
  }, [])

  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };
  async function handleNotification(params: any) {
    navigation.navigate("NotificationList");
  };

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };

  function handlesoldItems({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle}>{item.price}</Text>
      </View>
    )
  };
  function handledraftListing({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle}>{item.price}</Text>
      </View>
    )
  };
  function handleactiveListings({ item, index }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle} >{item.price}</Text>
      </View>
    )
  }

  function handleSeeAll(data: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title })
  }
  function handleNewListing() {
    navigation.navigate("CreateNewListing")
  }
  function handlePayouts() {
    return (
      <View style={styles.payoutsItemStyle}>
        <View style={styles.mainPayoutsCardStyle}>
          <Image style={styles.paymentSuccessStyle} source={PAYMENT_SUCCESS} />
          <View style={styles.payoutsMainView}>
            <View style={styles.payoutsViewSuccessContain}>
              <View style={{ flex: 4 }}>
                <Text style={styles.paymentSuccessText}>Payment Successful</Text>
              </View>
              <View style={styles.mainSeeAllPayoutsView}>
                <Text style={styles.paymentSuccessText}>$200.00</Text>
                <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <View style={styles.seeAllTextView}>
              <Text style={styles.dateGreyTextStyle}>22/08/2023</Text>
              <Text style={styles.dateGreyTextStyle}> • </Text>
              <Text style={styles.dateGreyTextStyle}>Urban Shop</Text>
            </View>
            <Text style={styles.cardLastDigitNumberStyle}>XXXX-3456</Text>
          </View>
        </View>
      </View>
    )
  }
  function handleRecentSales() {
    return (
      <View style={styles.recentItemView}>
        <View style={styles.hatRecentSaleView}>
          <Image style={styles.hatImageStyles} source={HAT1_IMAGE} />
        </View>
        <View style={styles.recentSaleTextContainer}>
          <View style={styles.recentSalesUserView}>
            <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>Sale to</Text> Mohit@10</Text>
            <View style={styles.seeAllTextView}>
              <Text style={styles.paymentSuccessText}>$200.00</Text>
              <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
            </View>
          </View>
          <Text style={styles.dateGreyTextStyle}>Playboy x UM - baseball</Text>
          <Text style={styles.cardLastDigitNumberStyle}>22/08/2023</Text>
        </View>
      </View>
    )
  };
  function handleBankAddress() {
    navigation.navigate("MyAddressScreen")
  };
  function handleDefaultCard() {
    navigation.navigate("CardDetails")
  };
  function handleBankDetails() {
    navigation.navigate("BankAccountList")
  };
  function handleVerifyAccount() {
    navigation.navigate("VerifyAccount")
  };
  function handleChecked() {
    setIsChecked(!isChecked)
  };
  return (
    <View style={{ flex: 1 }}>
      <SellScreenView
        handleLogout={handleLogout}
        handleSelectTab={handleSelectTab}
        selectedTab={selectedTab}
        likesData={likesData}
        handleVerifyAccount={handleVerifyAccount}
        soldItems={soldItems}
        handlesoldItems={handlesoldItems}
        activeListings={activeListings}
        handleactiveListings={handleactiveListings}
        userData={userData}
        handledraftListing={handledraftListing}
        draftListing={draftListing}
        handleSeeAll={handleSeeAll}
        handlePayouts={handlePayouts}
        handleRecentSales={handleRecentSales}
        handleNewListing={handleNewListing}
        handleBankAddress={handleBankAddress}
        handleDefaultCard={handleDefaultCard}
        handleBankDetails={handleBankDetails}
      />
      <Modal
        isVisible={termsAndConfitionModal}
        onBackdropPress={() => setTermsAndConfitionModal(false)}
      >
        <View style={styles.deletModalMainContainer}>
          <View style={styles.firstModalContainer}>
            <TouchableOpacity onPress={() => setTermsAndConfitionModal(false)}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalSecondContainer}>
            <Text style={styles.welcomeTextStyle}>{strings.welcomeLabel}</Text>
            <Text style={styles.termsandconditiontext}>{strings.termsAndConditions}</Text>
            <Text style={[styles.termsOfServiceStyle]}>{strings.termsofserviceslabel}</Text>
            <Text style={[styles.termsOfServiceStyle]}>{strings.privacyPolicyLabel}</Text>

            <Image style={styles.borderStyles} source={LINE_IMAGE} />
            <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(10) }}>
              <Button
                buttonText={strings.agreeLabel}
                buttonType={'primary'}
                style={{ width: '45%' }}
                onPress={() => setTermsAndConfitionModal(false)}
              />
            </View>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 1.2, alignItems: 'flex-end' }}>
                <TouchableOpacity onPress={() => handleChecked()}>
                  <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isChecked ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4.8, alignItems: 'flex-start' }}>
                <Text style={styles.readTermsOfServicesStyle}>{strings.readTermsOfServicesLabel}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row',marginTop:verticalScale(5) }}>
              <View style={{ flex: 1.2, alignItems: 'flex-end' }}>
                <TouchableOpacity onPress={() => handleChecked()}>
                  <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isChecked ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4.8, alignItems: 'flex-start' }}>
                <Text style={styles.readTermsOfServicesStyle}>{strings.readPrivacyPolicyLabel}</Text>
              </View>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
};
export default SellScreen;
