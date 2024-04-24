import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, ImageBackground, Text, TouchableOpacity, View } from "react-native";
import { BACK_ICON, CHECKED_BOX, HAT1_IMAGE, LIKE_IMAGE, LINE_IMAGE, SEE_ALL_ARROW, UN_CHECKED_BOX, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import Button from "../../../components/Button";
import strings from "../../../components/locales";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import { BASEURL } from "../../../services/config";
import { UserContext } from "../../../utils/UserContext";
import { apiCall, isUploadedByCurrentUser } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { DimensionsScale } from "../../../theme/Dimensions";
import PurchaseSoldSeeAll from "./component/purchasesoldseeall";
import ImageLoader from "../../../components/ImageLoader/imageloader";
import moment from "moment";
import StarRating from "../../../components/RatingComponent/Rating";

const PurchaseSoldSeeAllView = (props: any) => {
  const data = props?.route?.params;
  const isFocused = useIsFocused();
  const navigation: any = useNavigation();
  const [isGridView, setIsGridView] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [renderdata, setRenderdata] = useState(data?.data);
  const { userData }: any = useContext(UserContext);
  const [sections, setSections] = useState<any>([]);


  function handleDetail(item: any) {
    if (isUploadedByCurrentUser(item, userData)) {
      navigation.navigate("ListPreviewUpdate", { data: item, navType: 'Listings' })
    } else {
      navigation.push("ContentDetail", { data: item })
    }
  };


  function handleGoToCart() {
    navigation.navigate("CartScreen")
  };


  function handlePurchaseItem(item: any, index: any) {
    if (data.status == 'isPurchase') {
      navigation.navigate("PurchaseOrderDetails", { data: item })
    } else {
      navigation.navigate("SoldOrderDetails", { data: item })
    }
  };
  function handleListData({ item, index }: any) {
    return (
      <>
        <TouchableOpacity onPress={() => handlePurchaseItem(item, index)} style={styles.recentItemView}>
          <View style={styles.hatRecentSaleView}>
            <ImageLoader mainImageStyle={styles.hatImageStyles} source={{ uri: item?.attributes?.item_picture_url }} />
          </View>
          <View style={styles.recentSaleTextContainer}>
            <View style={styles.recentSalesUserView}>
              <Text style={styles.paymentSuccessText}><Text style={{ fontFamily: fonts.light }}>{data.status == 'isPurchase' ? 'Seller' : 'Buyer'} - </Text> {item?.attributes?.seller_username}</Text>
              <View style={styles.seeAllTextView}>
                <Text style={styles.paymentSuccessText}>{item?.attributes?.total_sell_price}</Text>
                <Image style={[styles.mainSeeAllImage, { tintColor: colors.blackCommonColor }]} source={SEE_ALL_ARROW} />
              </View>
            </View>
            <View style={styles.statusContainer}>
              <View>
              <Text numberOfLines={1} style={[styles.dateGreyTextStyle,{width:verticalScale(150)}]}>{item?.attributes?.item_title}</Text>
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
      </>
    )
  }

  function handleListGridView() {
    setIsGridView(false);
  };
  function handleIsListGridView() {
    setIsGridView(true);
  };
  const renderSectionHeader = (section: string) => {
    return (
      <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy }}>{section}</Text>
    )
  };


  const handleCheckboxToggle = (sectionIndex: string | number, itemIndex: string | number) => {
    const updatedOptions: any = [...sections];
    updatedOptions[sectionIndex].data[itemIndex].checked = !updatedOptions[sectionIndex].data[itemIndex].checked;
    setSections(updatedOptions);
  };

  function handleFilterModal() {
    setFilterModal(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <PurchaseSoldSeeAll
        isGridView={isGridView}
        data={data}
        isLoading={isLoading}
        handleListGridView={handleListGridView}
        handleIsListGridView={handleIsListGridView}
        handleListData={handleListData}
        handleFilterModal={handleFilterModal}
        renderdata={renderdata}
      />
    </View>
  );
};
export default PurchaseSoldSeeAllView;
