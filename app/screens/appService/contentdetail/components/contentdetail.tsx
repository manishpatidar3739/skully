import React, { LegacyRef } from "react";
import { Image, Text, View, ScrollView, FlatList, Animated, TouchableOpacity, GestureResponderEvent } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, CART_IMAGE, LIKE_IMAGE, LINE_IMAGE, NO_IMAGE_PROFILE, SELLER_INFO, UN_LIKE_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import Button from "../../../../components/Button";
import StarRating from "../../../../components/RatingComponent/Rating";
import ImageLoader from "../../../../components/ImageLoader/imageloader";

interface ContentDetailInterface {
  productData: any;
  hatDetail: readonly any[] | null | undefined;
  handleGoToCart: ((event: GestureResponderEvent) => void) | undefined;
  isAddedToCart: any;
  handleAddToCart: ((event: GestureResponderEvent) => void) | undefined;
  contentData: any;
  handleBuyNow: any;
  isLoading: any;
  handlePurchaseReceipt: any;
  favourite: any;
  handleFvrtContent(id: any, arg1: boolean): void;
  params: any;
  handleSellerProfile: ((event: GestureResponderEvent) => void) | undefined;
  handleSellerInfo: ((event: GestureResponderEvent) => void) | undefined;
  handleBack: ((event: GestureResponderEvent) => void) | undefined;
  currentIndex: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  imageArray: any;
  purchaseReceiptList: any;
}

const ContentDetailView = (props: ContentDetailInterface) => {

  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <View style={styles.mainBackIconView}>
          <TouchableOpacity onPress={props.handleBack}>
            <Image style={styles.backIconStyle} source={BACK_ICON} />
          </TouchableOpacity>
        </View>
        <View style={[styles.middleContainer]}>
          <TouchableOpacity onPress={props.handleSellerProfile} >
            <ImageLoader mainImageStyle={styles.userImageStyle} source={props?.contentData?.attributes?.uploaded_by?.profile_picture_url ? { uri: props?.contentData?.attributes?.uploaded_by?.profile_picture_url } : NO_IMAGE_PROFILE} />
          </TouchableOpacity >
          <TouchableOpacity onPress={props.handleSellerProfile} style={[styles.userViewStyle]}>
            <Text style={styles.userNameStyle}>{props?.contentData?.attributes?.uploaded_by?.name}</Text>
            <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={props?.contentData?.attributes?.uploaded_by?.rating} onRate={(e: any) => { }} />
          </TouchableOpacity >
        </View>
        <TouchableOpacity onPress={props.handleGoToCart} style={styles.sellerInfoView}>
          <Image style={styles.backIconStyle} source={CART_IMAGE} />
          {props?.productData ? <View style={styles.cartItemCountContainer} >
            <Text style={styles.countTextStyle}>{props?.productData}</Text>
          </View> : null
          }
        </TouchableOpacity>
        <TouchableOpacity onPress={props.handleSellerInfo} style={styles.sellerInfoView}>
          <Image style={styles.backIconStyle} source={SELLER_INFO} />
        </TouchableOpacity>

      </View>
      <View style={styles.secondContainer}>
        <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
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
                { useNativeDriver: false },
              )}
            />
            {props?.favourite ?
              <TouchableOpacity style={styles.heartContainer} onPress={() => props.handleFvrtContent(props.params.id, false)}>
                <Image resizeMode="contain" style={styles.likeImageStyle} source={LIKE_IMAGE} />
              </TouchableOpacity> :
              <TouchableOpacity style={styles.heartContainer} onPress={() => props.handleFvrtContent(props.params.id, true)}>
                <Image resizeMode="contain" style={styles.likeImageStyle} source={UN_LIKE_IMAGE} />
              </TouchableOpacity>}
            <View style={styles.indicatorContainer}>
              <View style={styles.currentIndexView} >
                <Text style={styles.currentIndexLabel}>{props?.currentIndex + 1}/{props?.imageArray?.length}</Text>
              </View>
            </View>
          </View>
          <View style={styles.mainContentContainer}>
            <View style={styles.priceNameView}>
              <Text numberOfLines={1} style={[styles.capNameText, { width: verticalScale(230) }]}>{props?.contentData?.attributes?.title}</Text>
              <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>{props?.contentData?.attributes?.price}</Text>
            </View>
            <View style={{ paddingVertical: verticalScale(5) }}>
              <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                {props?.contentData?.attributes?.description}
              </Text>
            </View>
            <FlatList
              data={props?.hatDetail}
              numColumns={2}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
              scrollEnabled={false}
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
            {/* <View style={{ flexDirection: 'row' }}>
              <Button
                buttonText={strings.contactSellerLabel}
                buttonLabelStyle={styles.contactSellerButtonText}
                style={styles.contactSellerButton}
                buttonType={'tertiary'}
              />
              <Button
                buttonText={strings.sellerProfile}
                buttonLabelStyle={styles.contactSellerButtonText}
                style={styles.sellerProfileButton}
                onPress={props.handleSellerProfile}
                buttonType={'tertiary'}
              />
            </View> */}
            <Image style={styles.borderStyles} source={LINE_IMAGE} />

            {props.isLoading ?
                <></> :
                props?.contentData?.attributes?.available && <>
                  <View style={styles.addToCartContainer}>
                    {props?.isAddedToCart ?
                      <Button
                        buttonText={strings.goToCartLabel}
                        style={styles.buttonStyle}
                        onPress={props.handleGoToCart}
                        buttonType={'tertiary'}
                      /> :
                      <Button
                        buttonText={strings.addToCartLabel}
                        style={styles.buttonStyle}
                        onPress={props.handleAddToCart}
                        buttonType={'tertiary'}
                      />
                    }
                    <Button
                      buttonText={strings.buyNowLabel}
                      style={[styles.buttonStyle]}
                      loading={props?.isAddedToCart}
                      isButtonDisabled={true}
                      onPress={props.handleBuyNow}
                    />
                  </View>
                </>
            }
            {props.isLoading ?
              <></> :
              props?.contentData?.attributes?.my_purchased_quantity > 0 &&
              <Button
                buttonText={'Purchase Receipt'}
                style={[styles.buttonStyle, { alignSelf: 'center' }]}
                onPress={props.handlePurchaseReceipt}
              />}

          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default ContentDetailView;
