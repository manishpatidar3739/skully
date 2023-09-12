import React, { LegacyRef } from "react";
import { Image, Text, View, ScrollView, FlatList, Animated, TouchableOpacity, GestureResponderEvent } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, CONTENT_LIKE, LIKE_IMAGE, LIKE_IMAGE_ICON, LINE_IMAGE, NO_IMAGE_PROFILE, SELLER_INFO, UN_LIKE_IMAGE, USER_ICON } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import StarRating from "../../../../components/RatingComponent/Rating";
import { BASEURL } from "../../../../services/config";


interface ContentDetailInterface {
  handleGoToCart: ((event: GestureResponderEvent) => void) | undefined;
  isAddedToCart: any;
  handleAddToCart: ((event: GestureResponderEvent) => void) | undefined;
  contentData: any;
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
        <View style={styles.middleContainer}>
          <Image style={styles.userImageStyle} source={props?.contentData?.attributes?.published_by?.profile_picture_url ? { uri: BASEURL + props?.contentData?.attributes?.published_by?.profile_picture_url } : NO_IMAGE_PROFILE} />
          <View style={styles.userViewStyle}>
            <Text style={styles.userNameStyle}>{props?.contentData?.attributes?.published_by?.name}</Text>
            <StarRating disable={true} starStyle={styles.starRatingStyle} totalStars={5} selectedStars={props?.contentData?.attributes?.published_by?.rating} onRate={(e: any) => { }} />
          </View>
        </View>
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
              data={props.imageArray.length > 0 ? props?.imageArray : [{}]}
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
              <Text style={styles.capNameText}>{props?.contentData?.attributes?.title}</Text>
              <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>{props?.contentData?.attributes?.price}</Text>
            </View>
            <View style={{ paddingVertical: verticalScale(5) }}>
              <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                {props?.contentData?.attributes?.description}
              </Text>
            </View>
            <View style={styles.capMainContentContain}>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.sizeLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  {props?.contentData?.attributes?.hat_size_name}
                </Text>
              </View>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.colorLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  {props?.contentData?.attributes?.hat_color_name}
                </Text>
              </View>
            </View>
            <View style={styles.capMainContentContain}>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.styleLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  {props?.contentData?.attributes?.hat_type_name}
                </Text>
              </View>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.conditionLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  {props?.contentData?.attributes?.hat_condition_name}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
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
            </View>
            <Image style={styles.borderStyles} source={LINE_IMAGE} />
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
                style={styles.buttonStyle}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default ContentDetailView;
