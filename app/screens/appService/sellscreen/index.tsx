import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, TouchableOpacity, Text, View } from 'react-native';
import SellScreenView from "./components/sellscreen";
import styles from "./components/styles";
import { CHECKED_TERMS_ICON, CLOSE_ICON, HAT1_IMAGE, LINE_IMAGE, PAYMENT_SUCCESS, SEE_ALL_ARROW, UN_CHECKED_TERMS_ICON } from "../../../theme/constantImages";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import { colors } from "../../../theme/colors";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { verticalScale } from "../../../utils/scale";
import { apiCall, isUploadedByCurrentUser } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import apiEndPoints from "../../../utils/apiEndPoints";
import ImageLoader from "../../../components/ImageLoader/imageloader";

const SellScreen = (props:any) => {
  const params = props?.route?.params;
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isTermsAndCondition, setIsTermsAndCondition] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [soldItemLabel, setSoldItemLabel] = useState('');
  const [activeLisitingLabel, setActiveLisitingLabel] = useState('');
  const [draftListingLabel, setDraftListingLabel] = useState('');
  const { userData }: any = useContext(UserContext);
  const [termsAndConfitionModal, setTermsAndConfitionModal] = useState(false);
  const [isSellerPolicy, setIsSellerPolicy] = useState(false);
  const isFocused = useIsFocused();
  const [soldItems, setSoldItems] = useState([]);
  const [draftListing, setDraftListing] = useState([]);
  const [activeListings, setactiveListings] = useState([]);
  const [publishedHat, setpublishedHat] = useState([]);
  const [publishedHatsLabel, setPublishedHatsLabel] = useState('');

  useEffect(() => {
    handleList();
  }, [isFocused]);

  async function handleList() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.GET_CREATE_SELLER_HATS, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          setSoldItems(res?.data?.data?.sold_and_fullfilled);
          setactiveListings(res?.data?.data?.active_listing);
          setpublishedHat(res?.data?.data?.published);
          setDraftListing(res?.data?.data?.drafted);
          setSoldItemLabel(res?.data?.metadata?.section_names?.your_store_page_sold_hats);
          setActiveLisitingLabel(res?.data?.metadata?.section_names?.your_store_page_active_listing)
          setDraftListingLabel(res?.data?.metadata?.section_names?.your_store_page_draft_listing);
          setPublishedHatsLabel(res?.data?.metadata?.section_names?.other_user_profile_page_published_hats)
        }
      } catch (error: any) {
        setIsLoading(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  useEffect(() => {
    setTimeout(() => {
      setTermsAndConfitionModal(false);
    }, 1500);
  }, [])

  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };

  function handleSelectTab(params: number) {
    setSelectedTab(params);
  };

  function handleSelectSoldItems(item: any) {
    navigation.navigate("ListingPreview", { data: item, navType: 'Listings' })
  };

  function handlesoldItems({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleSelectSoldItems(item)} style={styles.listContain}>
        <View>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
          <View style={{ position: 'absolute', bottom: 15, left: 0, right: 0, top: 0, justifyContent: 'flex-end', alignItems: 'center' }}>
            {item?.attributes?.fullfillment_status == "fullfilled" && <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>}
            {item?.attributes?.fullfillment_status == "unfullfilled" && <View style={[styles.statusTextViewStyle, { backgroundColor: '#FDA9A9' }]}>
              <Text style={[styles.statusTextStyle, { color: colors.commonRedColor }]}>Unfulfilled</Text>
            </View>}
          </View>
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handledraftListing({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleActiveListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };


  function handleActiveListing(params: any) {
    navigation.navigate("ListPreviewUpdate", { data: params, navType: 'Listings' })
  }

  function handleactiveListings({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleActiveListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        {/* <View style={{ position: 'absolute', left: 10, right: 0, top: 10,bottom:0, justifyContent: 'flex-start', alignItems: 'flex-start' }}>
            {item?.attributes?.hat_brand_name  && <View style={{
               borderRadius: verticalScale(20),
               justifyContent:'center',
               alignItems:'center' ,
               padding:3
            }}>
              <Text style={{
                 fontFamily: fonts.heavy, 
                 color: colors.commonWhiteColor, 
                 fontSize: verticalScale(10),
                 textTransform:'capitalize'
              }}>{item.attributes.hat_brand_name}</Text>
            </View>}
          </View> */}
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };
  function handlepublishedHat({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleActiveListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(90) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleSeeAll(data: any, title: any) {
    if (data[0]?.attributes?.uploaded_by_id == userData?.data?.data?.id) {
        const transformedArray = data.map((item: any) => {
          if (item.attributes.uploaded_by_id !== undefined) {
            const { uploaded_by_id, ...restOfAttributes } = item.attributes;
            return {
              attributes: {
                uploaded_by: {
                  id: uploaded_by_id,
                },
                ...restOfAttributes, // Merge the remaining attributes
              },
              id: item.id,
              type: item.type,
            };
          }
          return item;
        });
      navigation.navigate("SeeAllScreen", { data: transformedArray, title: title })
    } else {
      navigation.navigate("SeeAllScreen", { data: data, title: title })
    }
  };

  function handleNewListing() {
    navigation.navigate("CreateNewListing")
  };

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
  };

  function handleRecentSales() {
    return (
      <TouchableOpacity onPress={() => handleRecentItem()} style={styles.recentItemView}>
        <View style={styles.hatRecentSaleView}>
          <Image style={styles.hatImageStyles} source={HAT1_IMAGE} />
        </View>
        <View style={styles.recentSaleTextContainer}>
          <View style={styles.recentSalesUserView}>
            <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>Buyer - </Text> Mohit@10</Text>
            <View style={styles.seeAllTextView}>
              <Text style={styles.paymentSuccessText}>$200.00</Text>
              <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
            </View>
          </View>
          <View style={styles.statusContainer}>
            <View>
              <Text style={styles.dateGreyTextStyle}>Playboy x UM - baseball</Text>
              <Text style={styles.cardLastDigitNumberStyle}>22/08/2023</Text>
            </View>
            <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  function handlePuchaseData() {
    return (
      <TouchableOpacity onPress={() => handlePurchaseItem()} style={styles.recentItemView}>
        <View style={styles.hatRecentSaleView}>
          <Image style={styles.hatImageStyles} source={HAT1_IMAGE} />
        </View>
        <View style={styles.recentSaleTextContainer}>
          <View style={styles.recentSalesUserView}>
            <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>Saler - </Text> Mohit@10</Text>
            <View style={styles.seeAllTextView}>
              <Text style={styles.paymentSuccessText}>$200.00</Text>
              <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
            </View>
          </View>
          <View style={styles.statusContainer}>
            <View>
              <Text style={styles.dateGreyTextStyle}>Playboy x UM - baseball</Text>
              <Text style={styles.cardLastDigitNumberStyle}>22/08/2023</Text>
            </View>
            <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  function handleBankAddress() {
    // navigation.navigate("AddNewAddress")
    // navigation.navigate("MyAddressScreen")
  };

  function handleDefaultCard() {
    navigation.navigate("CardDetails")
  };

  function handleBankDetails() {
    navigation.navigate("BankAccountList")
  };

  function handleRecentItem() {
    // navigation.navigate("PurchaseOrderDetails")
    navigation.navigate("SoldOrderDetails")
  };
  function handlePurchaseItem() {
    navigation.navigate("PurchaseOrderDetails")
  };

  function handleVerifyAccount() {
    navigation.navigate("VerifyAccount")
  };
  function handleEarningSeeAll() {
    // navigation.navigate("PaymentHistory")
  };

  function handleChecked(params: any) {
    if (params == 1) {
      setIsTermsAndCondition(!isTermsAndCondition)
    } else {
      setIsSellerPolicy(!isSellerPolicy)
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <SellScreenView
        handleLogout={handleLogout}
        handleSelectTab={handleSelectTab}
        selectedTab={selectedTab}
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
        isLoading={isLoading}
        handleRecentSales={handleRecentSales}
        handleNewListing={handleNewListing}
        handleBankAddress={handleBankAddress}
        handleDefaultCard={handleDefaultCard}
        handleBankDetails={handleBankDetails}
        handleEarningSeeAll={handleEarningSeeAll}
        soldItemLabel={soldItemLabel}
        activeLisitingLabel={activeLisitingLabel}
        draftListingLabel={draftListingLabel}
        handlepublishedHat={handlepublishedHat}
        publishedHat={publishedHat}
        handlePuchaseData={handlePuchaseData}
        publishedHatsLabel={publishedHatsLabel}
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
                <TouchableOpacity onPress={() => handleChecked(1)}>
                  <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isTermsAndCondition ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4.8, alignItems: 'flex-start' }}>
                <Text style={styles.readTermsOfServicesStyle}>{strings.readTermsOfServicesLabel}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', marginTop: verticalScale(5) }}>
              <View style={{ flex: 1.2, alignItems: 'flex-end' }}>
                <TouchableOpacity onPress={() => handleChecked(2)}>
                  <Image style={{ width: verticalScale(15), height: verticalScale(15), top: 2 }} source={isSellerPolicy ? CHECKED_TERMS_ICON : UN_CHECKED_TERMS_ICON} />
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
