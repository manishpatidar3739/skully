import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, TouchableOpacity, Text, View, Linking, ActivityIndicator, Platform } from 'react-native';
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
import moment from "moment";
import { PRIVACY_POLICY, TERMS_OF_SERVICES } from "../../../services/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { WebView } from 'react-native-webview';
import { useAuth } from "../../../contexts/Auth";
import { showMessage } from "react-native-flash-message";
import { DimensionsScale } from "../../../theme/Dimensions";

const SellScreen = (props: any) => {
  const params = props?.route?.params;
  const navigation: any = useNavigation();
  const [selectedTab, setSelectedTab] = useState(1);
  const [isWithdraw, setWithDrawWarning] = useState(false);
  const [isTermsAndCondition, setIsTermsAndCondition] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [soldItemLabel, setSoldItemLabel] = useState('');
  const [activeLisitingLabel, setActiveLisitingLabel] = useState('');
  const [withdrawMessage, setWithdrawMessage] = useState('');
  const [draftListingLabel, setDraftListingLabel] = useState('');
  const { userData, setUserData, setIsGuest }: any = useContext(UserContext);
  const [termsAndConfitionModal, setTermsAndConfitionModal] = useState(false);
  const [isLoadingWebView, setIsLoadingWebView] = useState(false);
  const [isSellerPolicy, setIsSellerPolicy] = useState(false);
  const [webViewModal, setWebViewModal] = useState(false);
  const [showAttention, setShowAttention] = useState(false);
  const [weeklyModal, setWeeklyModal] = useState(false);
  const isFocused = useIsFocused();
  const [soldItems, setSoldItems] = useState([]);
  const [draftListing, setDraftListing] = useState([]);
  const [activeListings, setactiveListings] = useState([]);
  const [publishedHat, setpublishedHat] = useState([]);
  const [purchaseData, setPurchaseData] = useState<any>([]);
  const [soldData, setSoldData] = useState([]);
  const [recentPurchaseData, setRecentPurchaseData] = useState([]);
  const [earningData, setEarningData] = useState([]);
  const [recentSalesData, setRecentSalesData] = useState([]);
  const [defaultCardLabelData, setdefaultCardLabelData] = useState('');
  const [defaultBankLabelData, setdefaultBankLabelData] = useState('');
  const [isCheckWalletBalance, setIsCheckWalletBalance] = useState('');
  const [walletBalanceSpending, setWalletBalanceSpending] = useState({
    walletBalance: 0,
    spended: 0,
    profit: 0,
    income: 0,
    isProfitNegative: false
  });
  const [publishedHatsLabel, setPublishedHatsLabel] = useState('');
  const [filterLabel, setFilterLabel] = useState('Weekly');
  const [stripeOnBoard, setStripeOnBoard] = useState('');


  const { authData } = useAuth();

  useEffect(() => {
    if (authData) {
      setIsGuest(false)
    } else {
      setTimeout(() => {
        navigation.navigate("Guest")
      }, 2000);
    }
  }, []);

  useEffect(() => {
    handleList();
    // handlePayments();
    return () => {
      setSelectedTab(1);
    };
  }, [isFocused]);

  useEffect(() => {
    // handlePaymentCardBankList()
  }, [isFocused]);

  function formatLastFourDigits(number: any) {
    const numberAsString = number.toString();
    const lastFourDigits = numberAsString.slice(-4);
    const maskedNumber = "x".repeat(numberAsString.length - 4) + "-" + lastFourDigits;
    return maskedNumber;
  }

  async function handlePaymentCardBankList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.BANK_CARD_LIST_CREATE, null, header);
        if (res.status == 200) {
          const itemsWithDefaultForPurchase = res.data.data.filter((item: any) => item?.attributes?.default_for_sell);
          setdefaultCardLabelData(formatLastFourDigits(itemsWithDefaultForPurchase[0]?.attributes?.card_number))
        }
        const resbank = await apiCall('GET', apiEndPoints.BANK_LIST_CREATE, null, header);
        if (resbank.status == 200) {
          const itemsWithDefaultForPurchase = resbank?.data?.data.filter((item: any) => item?.attributes?.default_for_sell);
          setdefaultBankLabelData(formatLastFourDigits(itemsWithDefaultForPurchase[0]?.attributes?.account_number))
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }

  function convertToCurrencyFormat(originalValue: any) {
    const floatValue = parseFloat(originalValue.replace('$ ', ''));
    const roundedValue = floatValue.toFixed(2);
    const convertedValue = `$ ${roundedValue}`;
    return convertedValue;
  }

  async function handlePayments() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.PAYMENT_DATASOURCE, null, header);
        if (res.status == 200) {
          setIsLoading(false);
          let isProfitNegative = false;
          const value = res?.data?.profit; // sYour input string
          const numericValue = parseFloat(value.replace('$', ''));
          if (!isNaN(numericValue) && numericValue < 0) {
            isProfitNegative = true;
          } else {
            isProfitNegative = false;
          }
          const convertedProfitValue: any = convertToCurrencyFormat(res?.data?.profit);
          const convertedSpendValue: any = convertToCurrencyFormat(res?.data?.spended);
          const convertedIncomeValue: any = convertToCurrencyFormat(res?.data?.income);
          const convertedWalletValue: any = convertToCurrencyFormat(res?.data?.wallet_balance);
          setIsCheckWalletBalance(res?.data?.wallet_balance)
          setWalletBalanceSpending({
            walletBalance: convertedWalletValue,
            spended: convertedSpendValue,
            profit: convertedProfitValue,
            income: convertedIncomeValue,
            isProfitNegative: isProfitNegative
          });
          // @ts-ignore
          const sortedList: any = res?.data?.recent_purchases.slice().sort((a: any, b: any) => new Date(b.attributes.sold_at) - new Date(a.attributes.sold_at));
          setRecentPurchaseData(sortedList);
          setRecentSalesData(res?.data?.recent_sells);
          setEarningData(res?.data?.recent_earnings);
          // // Create an object to store unique dates
          // const uniqueDates: any = {};

          // // Filter the array to keep only objects with unique dates
          // const filteredPurchaseData = res?.data?.analytics?.purchase_data.filter((item: any) => {
          //   if (!uniqueDates[item.date]) {
          //     uniqueDates[item.date] = true;
          //     return true;
          //   }
          //   return false;
          // });

          // // Create an array with unique dates
          // const uniquePurchaseDates:any = [];
          // const filteredPurchaseData = res?.data?.analytics?.purchase_data.filter((item:any) => {
          //   if (!uniquePurchaseDates.includes(moment(item.date).format('DD MMM'))) {
          //     uniquePurchaseDates.push(moment(item.date).format('DD MMM'));
          //     return true;
          //   }
          //   return false;
          // });

          const uniquePurchaseDates: any = {};
          res?.data?.analytics?.purchase_data.forEach((item: any) => {
            const formattedDate = moment(item.date).format('DD MMM');
            if (!uniquePurchaseDates[formattedDate] || item.date > uniquePurchaseDates[formattedDate].date) {
              uniquePurchaseDates[formattedDate] = item;
            }
          });
          const filteredPurchaseData = Object.values(uniquePurchaseDates);

          const latestSoldData: any = {};
          res?.data?.analytics?.sold_data.forEach((item: any) => {
            const formattedDate = moment(item.date).format('DD MMM');
            if (!latestSoldData[formattedDate] || item.date > latestSoldData[formattedDate].date) {
              latestSoldData[formattedDate] = item;
            }
          });
          const filteredSoldData = Object.values(latestSoldData);


          const modifiedPurchaseData = filteredPurchaseData.map((item: any) => ({
            date: moment(item.date).format('DD MMM'),
            earnings: item.total_purchase,
          }));
          const modifiedSoldData = filteredSoldData.map((item: any) => ({
            date: moment(item.date).format('DD MMM'),
            earnings: item.total_sell,
          }));

          const purchaseArrdata: any[] = modifiedPurchaseData;
          const soldArrData: any[] = modifiedSoldData;
          // const purchaseArrdata: any[] = [
          //   { date: '04 Sep', earnings: "$10" },
          //   { date: '05 Sep', earnings: "$30" },
          //   { date: '06 Sep', earnings: "$44" },
          //   { date: '07 Sep', earnings: "$44" },
          //   { date: '08 Sep', earnings: "$50" },
          //   { date: '09 Sep', earnings: "$60" },
          //   { date: '10 Sep', earnings: "$46" },
          // ];
          // const soldArrData: any[] = [
          //   { date: '04 Sep', earnings: "$40" },
          //   { date: '05 Sep', earnings: "$32" },
          //   { date: '06 Sep', earnings: "$35" },
          //   { date: '07 Sep', earnings: "$28" },
          //   { date: '08 Sep', earnings: "$28" },
          //   { date: '09 Sep', earnings: "$30" },
          //   { date: '10 Sep', earnings: "$20" },
          // ];

          // Function to parse the earnings string to a number
          const parseEarnings = (earnings: string) => {
            return parseFloat(earnings.replace('$', ''));
          };

          // Convert the earnings strings to numbers
          const purchasedata: any = purchaseArrdata?.length > 0 && purchaseArrdata.map((item) => ({
            date: item.date,
            earnings: parseEarnings(item.earnings),
          }));

          const solddata: any = soldArrData?.length > 0 && soldArrData.map((item) => ({
            date: item.date,
            earnings: parseEarnings(item.earnings),
          }));
          if (purchasedata) {
            setPurchaseData(purchasedata)
          } else {
            setPurchaseData([])
          }
          if (solddata) {
            setSoldData(solddata)
          } else {
            setSoldData([])
          }
        }
      } catch (error: any) {
        setIsLoading(false);
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  async function handleList() {
    setIsLoading(true);
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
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
        // showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  useEffect(() => {
    setTimeout(() => {
      handleConfirmationModal()
    }, 1500);
  }, [])

  async function handleConfirmationModal() {
    if (userData?.data?.data?.attributes?.read_privacy_policy && userData?.data?.data?.attributes?.read_terms_of_services) {
      setTermsAndConfitionModal(false);
    } else {
      setTermsAndConfitionModal(true);
    }
  }

  async function handleLogout(params: any) {
    navigation.navigate("Settings");
  };

  function handleSelectTab(params: number) {
    handlePayments();
    setSelectedTab(params);
  };

  function handleSelectSoldItems(item: any) {
    navigation.navigate("ListingPreview", { data: item, navType: 'Listings', isSales: true })
  };

  function handlesoldItems({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleSelectSoldItems(item)} style={styles.listContain}>
        <View>
          <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.item_picture_url }} />
          <View style={{ position: 'absolute', bottom: 15, left: 0, right: 0, top: 0, justifyContent: 'flex-end', alignItems: 'center' }}>
            {item?.attributes?.fullfillment_status == "fullfilled" && <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>}
            {item?.attributes?.fullfillment_status == "unfullfilled" && <View style={[styles.statusTextViewStyle, { backgroundColor: '#FDA9A9' }]}>
              <Text style={[styles.statusTextStyle, { color: colors.commonRedColor }]}>Unfulfilled</Text>
            </View>}
          </View>
        </View>
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.item_title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.amount}</Text>
      </TouchableOpacity>
    )
  };

  function handledraftListing({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleDraftListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };


  function handleActiveListing(params: any) {
    navigation.navigate("ListPreviewUpdate", { data: params, navType: 'Listings' })
  }
  function handleDraftListing(params: any) {
    navigation.navigate("ListPreviewUpdate", { data: params, navType: 'Listings', isDraft: true })
  }

  function handleactiveListings({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleActiveListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };
  function handlepublishedHat({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handleActiveListing(item)} style={styles.listContain}>
        <ImageLoader mainImageStyle={styles.mainHatImageStyle} source={{ uri: item?.attributes?.picture_url }} />
        <Text numberOfLines={1} style={[styles.contentMainTitle, { width: verticalScale(100) }]}>{item?.attributes?.title}</Text>
        <Text style={styles.hatPriceStyle} >{item?.attributes?.price}</Text>
      </TouchableOpacity>
    )
  };

  function handleSeeAll(data: any, title: any,status:any) {
    if (data[0]?.attributes?.uploaded_by_id == userData?.data?.data?.id) {
      const transformedArray = data.map((item: any) => {
        if (item?.attributes?.uploaded_by_id !== undefined) {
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
      navigation.navigate("SeeAllScreen", { data: transformedArray, title: title, notFilteredIcon: true,status:status, otheruserID:userData?.data?.data.id })
    } else {
      navigation.navigate("SeeAllScreen", { data: data, title: title, notFilteredIcon: true,status:status, otheruserID:userData?.data?.data.id })
    }
  };

  function handleNewListing() {
    navigation.navigate("CreateNewListing")
  };

  function handlePayouts({ item, index }: any) {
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
                <Text style={styles.paymentSuccessText}>{item?.amount}</Text>
                {/* <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} /> */}
              </View>
            </View>
            <View style={styles.seeAllTextView}>
              <Text style={styles.dateGreyTextStyle}>{moment(item?.sold_at).format('MM/DD/YYYY')}</Text>
              {/* <Text style={styles.dateGreyTextStyle}> • </Text>
              <Text style={styles.dateGreyTextStyle}>Urban Shop</Text> */}
            </View>
            <Text style={styles.cardLastDigitNumberStyle}>XXXX-{item?.card_detail?.last4}</Text>
          </View>
        </View>
      </View>
    )
  };

  function handleRecentSales({ item, index }: any) {
    console.log("🚀 ~ handleRecentSales ~ item:", item)
    return (
      <TouchableOpacity onPress={() => handleSalesData(item, index)} style={styles.recentItemView}>
        <View style={styles.hatRecentSaleView}>
          <ImageLoader mainImageStyle={styles.hatImageStyles} source={{ uri: item?.attributes?.item_picture_url }} />
        </View>
        <View style={styles.recentSaleTextContainer}>
          <View style={styles.recentSalesUserView}>
            <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>Buyer - </Text>  {item?.attributes?.buyer_username}</Text>
            <View style={styles.seeAllTextView}>
              <Text style={styles.paymentSuccessText}>{item?.attributes?.total_sell_price}</Text>
              <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
            </View>
          </View>
          <View style={styles.statusContainer}>
            <View>
              <Text style={styles.dateGreyTextStyle}>{item?.attributes?.item_title}</Text>
              <Text style={styles.cardLastDigitNumberStyle}>{moment(item?.attributes?.sold_at).format('MM/DD/YYYY')}</Text>
            </View>
            {item?.attributes?.fullfillment_status == "fullfilled" && <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>}
            {item?.attributes?.fullfillment_status == "unfullfilled" && <View style={[styles.statusTextViewStyle, { backgroundColor: '#FDA9A9' }]}>
              <Text style={[styles.statusTextStyle, { color: colors.commonRedColor }]}>Unfulfilled</Text>
            </View>}
          </View>
        </View>
      </TouchableOpacity>
    )
  };

  function handlePuchaseData({ item, index }: any) {
    return (
      <TouchableOpacity onPress={() => handlePurchaseItem(item, index)} style={styles.recentItemView}>
        <View style={styles.hatRecentSaleView}>
          <ImageLoader mainImageStyle={styles.hatImageStyles} source={{ uri: item?.attributes?.item_picture_url }} />
        </View>
        <View style={styles.recentSaleTextContainer}>
          <View style={styles.recentSalesUserView}>
            <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>Seller - </Text> {item?.attributes?.seller_username}</Text>
            <View style={styles.seeAllTextView}>
              <Text style={styles.paymentSuccessText}>{item?.attributes?.total_sell_price}</Text>
              <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
            </View>
          </View>
          <View style={styles.statusContainer}>
            <View>
              <Text style={styles.dateGreyTextStyle}>{item?.attributes?.item_title}</Text>
              <Text style={styles.cardLastDigitNumberStyle}>{moment(item?.attributes?.sold_at).format('MM/DD/YYYY')}</Text>
            </View>
            {item?.attributes?.fullfillment_status == "fullfilled" && <View style={styles.statusTextViewStyle}>
              <Text style={styles.statusTextStyle}>Fullfilled</Text>
            </View>}
            {item?.attributes?.fullfillment_status == "unfullfilled" && <View style={[styles.statusTextViewStyle, { backgroundColor: '#FDA9A9' }]}>
              <Text style={[styles.statusTextStyle, { color: colors.commonRedColor }]}>Unfulfilled</Text>
            </View>}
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
    navigation.navigate("CardDetails", { navType: "isSales" })
  };

  function handleBankDetails() {
    navigation.navigate("BankAccountList", { navType: "isSales" })

  };

  function handleSalesData(item: any, index: any) {
    navigation.navigate("SoldOrderDetails", { data: item })
  };
  function handlePurchaseItem(item: any, index: any) {
    navigation.navigate("PurchaseOrderDetails", { data: item })
  };

  function handleVerifyAccount() {
    navigation.navigate("VerifyAccount")
  };
  function handleEarningSeeAll() {
    navigation.navigate("PaymentHistory", { data: earningData })
  };

  async function handleUpdateTermsAndCondition() {
    try {
      let formdata = new FormData();
      formdata.append("read_terms_of_services", true)
      formdata.append("read_privacy_policy", true)
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      try {
        const res = await apiCall('PUT', apiEndPoints.USER_SIGNUP, formdata, header);
        if (res.status == 200) {
          setShowAttention(true);
          setIsTermsAndCondition(false);
          setIsSellerPolicy(false);
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
        }
      } catch (error: any) {
        setShowAttention(false);
        setIsTermsAndCondition(false);
        setIsSellerPolicy(false);
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      console.log("error:", error)
      setShowAttention(false);
      setIsTermsAndCondition(false);
      setIsSellerPolicy(false);
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };


  function handleChecked(params: any) {
    if (params == 1) {
      setIsTermsAndCondition(!isTermsAndCondition)
    } else {
      setIsSellerPolicy(!isSellerPolicy)
    }
  };

  function handleFilterModal() {
    setWeeklyModal(!weeklyModal)
  }
  function handleFilterLabelModal(params: any) {
    setWeeklyModal(false);
    setFilterLabel(params)
  }

  function handleSeeAllPayments(data: any, title: any, status: any) {
    navigation.navigate("PurchaseSoldSeeAll", { data: data, title: title, status: status })
  };


  async function handleWithdraw() {
    const balanceString = isCheckWalletBalance;
    const numericBalance = parseFloat(balanceString.replace(/[^\d.-]/g, ''));
    if (numericBalance) {
      setIsLoadingWebView(true)
      setWebViewModal(true);
      setTimeout(() => {
        setIsLoadingWebView(false)
      }, 5000);
      try {
        const header = {
          "Content-Type": "multipart/form-data",
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const res = await apiCall('POST', apiEndPoints.STRIPE_WITHDRAW, null, header);
          if (res?.data?.success === true) {
            setIsLoadingWebView(false)
            setStripeOnBoard(res?.data?.data?.url)
          } else {
            setWebViewModal(false);
            // showCustomAlertMessage('Error', res?.data.errors[0], 'danger',"bottom");

            // showMessage({
            //   message: 'Warning',
            //   description: res?.data.errors[0],
            //   type: 'warning',
            //   position: 'bottom',
            //   duration: 4500,
            //   textStyle: { textAlign: 'left' },
            //   titleStyle: { textAlign: 'left' },
            //   color: '#FFFFFF',
            //   animated: true,
            //   style: [{
            //     height: verticalScale(150)
            //   }]
            // });
            setTimeout(() => {
              setWithDrawWarning(true);
              setWithdrawMessage(res?.data?.errors[0]);
            }, 1500);
            setIsLoading(false)
          }
        } catch (error: any) {
          setWebViewModal(false);
          setIsLoadingWebView(false)
          setTermsAndConfitionModal(false)
          showCustomAlertMessage('Error', error?.errors[0], 'danger');
        }
      } catch (error: any) {
        setWebViewModal(false);
        setIsLoadingWebView(false)
        setTermsAndConfitionModal(false)
        console.log("error:", error)
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    } else {
      showCustomAlertMessage('Error', 'Low balance for payment verification', 'danger');
    }
    //  navigation.navigate("PayoutScreen")
  };
  async function handleConfirmationModalAgree() {

    handleUpdateTermsAndCondition()
  };

  const handleTermsOfServices = (params: any) => {
    if (params == 1) {
      const url = TERMS_OF_SERVICES; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error) => {
          console.error('Failed to open link: ', error);
        });
    } else {
      const url = PRIVACY_POLICY; // Replace with your desired URL
      Linking.openURL(url)
        .then(() => {
          // Link opened successfully
        })
        .catch((error) => {
          console.error('Failed to open link: ', error);
        });
    }
  };

  async function handleOnBoardingProcess() {
    try {
      const header = {
        "Content-Type": "multipart/form-data",
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const res = await apiCall('POST', apiEndPoints.ONBOARDING_PROCESS, null, header);
      console.log("ONBOARDING_PROCESS handleOnBoardingProcess ~ res:", res)
      if (res.status == 200) {
        if (res.data.has_stripe_onboarding_completed) {
          setWebViewModal(false);
          navigation.navigate("PayoutScreen")
        } else {
          setWebViewModal(false);
          setTimeout(() => {
            setTimeout(() => {
              setWithDrawWarning(true);
              setWithdrawMessage('First complete onboarding process by signing into https://dashboard.stripe.com/login');
            }, 1500);
          }, 1000);
        }
      }
    } catch (error: any) {
      setWebViewModal(false);
      setIsLoadingWebView(false)
      setTermsAndConfitionModal(false)
      showCustomAlertMessage('Error', error?.errors[0], 'danger');
    }
  }

  async function handleStripeResponse(params: any) {
    // Regular expression to match the 'status' parameter
    try {
      if (params?.canGoBack) {
        const regex = /[\?&]status=([^&]+)/;
        const match = params?.url?.match(regex);
        if (match) {
          const status = match[1];
          if (status) {
            if (status == "return") {
              handleOnBoardingProcess();


            } else {
              setWebViewModal(false);
              showCustomAlertMessage('Error', 'Link has been expired, Please restart the process', 'danger');
            }
          }
        } else {
          console.log("Parameter 'status' not found in the URL");
        }
      }

    } catch (error) {
      console.log("error", error);
    }
  }

  const handleLinkPress = (url: any) => {
    Linking.openURL(url);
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
        setWeeklyModal={setWeeklyModal}
        isLoading={isLoading}
        handleRecentSales={handleRecentSales}
        handleNewListing={handleNewListing}
        walletBalanceSpending={walletBalanceSpending}
        handleBankAddress={handleBankAddress}
        handleDefaultCard={handleDefaultCard}
        earningData={earningData}
        handleBankDetails={handleBankDetails}
        handleEarningSeeAll={handleEarningSeeAll}
        soldItemLabel={soldItemLabel}
        activeLisitingLabel={activeLisitingLabel}
        draftListingLabel={draftListingLabel}
        handlepublishedHat={handlepublishedHat}
        weeklyModal={weeklyModal}
        publishedHat={publishedHat}
        handleFilterModal={handleFilterModal}
        handlePuchaseData={handlePuchaseData}
        publishedHatsLabel={publishedHatsLabel}
        filterLabel={filterLabel}
        handleSeeAllPayments={handleSeeAllPayments}
        handleWithdraw={handleWithdraw}
        purchaseData={purchaseData}
        soldData={soldData}
        recentSalesData={recentSalesData}
        recentPurchaseData={recentPurchaseData}
        handleFilterLabelModal={handleFilterLabelModal}
        defaultBankLabelData={defaultBankLabelData}
        defaultCardLabelData={defaultCardLabelData}
      />
      <Modal
        isVisible={termsAndConfitionModal}
        onBackdropPress={() => { setTermsAndConfitionModal(false), setShowAttention(false) }}
      >
        <View style={[styles.deletModalMainContainer, { height: showAttention ? Platform.OS == 'ios' ? '40%' : '45%' : Platform.OS == 'ios' ? '50%' : '60%'  }]}>
          <View style={styles.firstModalContainer}>
            <TouchableOpacity onPress={() => { setTermsAndConfitionModal(false), setShowAttention(false) }}>
              <Image style={styles.crossImageStyle} source={CLOSE_ICON} />
            </TouchableOpacity>
          </View>
          <View style={styles.modalSecondContainer}>
            {showAttention ?
            <>
              <Text style={[styles.termsandconditiontext, { fontSize: verticalScale(16) }]}><Text style={{ fontFamily: fonts.heavy }}>Attention Sellers! </Text>{`Please add your shipping cost in your Seller Policy, which can be accessed through your Profile in Settings. Your shipping rate will automatically be applied to all of your listings and can be adjusted or removed at any time.`}</Text>
              <Text style={[styles.termsandconditiontext, { fontSize: verticalScale(16),paddingVertical: verticalScale(0) }]}>{`Funds will not be available for withdrawal until orders are fulfilled & confirmed.`}</Text>
            </>
            
              :
              <>
                <Text style={styles.welcomeTextStyle}>{strings.welcomeLabel}</Text>
                <Text style={styles.termsandconditiontext}>{strings.termsAndConditions}</Text>
                <TouchableOpacity onPress={() => handleTermsOfServices(1)}>
                  <Text style={[styles.termsOfServiceStyle]}>{strings.termsofserviceslabel}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleTermsOfServices(2)}>
                  <Text style={[styles.termsOfServiceStyle]}>{strings.privacyPolicyLabel}</Text>
                </TouchableOpacity>

                <Image style={styles.borderStyles} source={LINE_IMAGE} />
                <View style={{ width: '100%', alignItems: 'center', marginVertical: verticalScale(10) }}>
                  <Button
                    buttonText={strings.agreeLabel}
                    buttonType={'primary'}
                    isButtonDisabled={isSellerPolicy && isTermsAndCondition ? false : true}
                    loading={isSellerPolicy && isTermsAndCondition ? false : true}
                    style={{ width: '45%' }}
                    onPress={() => handleConfirmationModalAgree()}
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
              </>
            }


          </View>
        </View>
      </Modal>

      <Modal
        isVisible={webViewModal}
        onBackdropPress={() => setWebViewModal(false)}
      >
        <View style={[styles.deletModalMainContainer, { height: '90%', width: '100%' }]}>
          {isLoadingWebView ?
            <View style={{ backgroundColor: 'rgba(0, 0, 0, 0.2)', flex: 1, position: 'absolute', zIndex: 9999, bottom: 0, top: 0, left: 0, right: 0, alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIndicator size="large" color={colors.primaryRedColor} />
            </View>
            :
            <WebView
              onNavigationStateChange={(e) => handleStripeResponse(e)}
              source={{ uri: stripeOnBoard }} style={{ flex: 1 }} />}
        </View>
      </Modal>

      <Modal
        isVisible={isWithdraw}
        onBackdropPress={() => setWithDrawWarning(false)}
        style={{ margin: 0, justifyContent: 'flex-end' }}
      >
        <View style={{ height: 140, width: '100%', justifyContent: 'flex-end' }}>
          <View style={{ height: '100%', backgroundColor: '#FF5733', paddingHorizontal: 20, paddingTop: 10 }}>
            <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(15), color: 'white' }}>
              {withdrawMessage.split(' ').map((word, index, array) => {
                const isLink = word.startsWith('https://') || word.startsWith('http://');
                return (
                  <React.Fragment key={index}>
                    {isLink ? (
                      <TouchableOpacity onPress={() => handleLinkPress(word)} activeOpacity={0.7}>
                        <Text style={{ color: '#d4ca48', textDecorationLine: 'underline' }}>{word}</Text>
                      </TouchableOpacity>
                    ) : (
                      <Text>{word}</Text>
                    )}
                    {index < array.length - 1 && <Text> </Text>}
                  </React.Fragment>
                );
              })}
            </Text>
          </View>
        </View>
      </Modal>


    </View>
  );
};
export default SellScreen;
