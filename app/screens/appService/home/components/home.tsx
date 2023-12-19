import React from "react";
import { ScrollView, Text, View, Image, FlatList, ListRenderItem, Keyboard, TouchableOpacity, Platform } from "react-native";
import styles from "./styles";
import { SEE_ALL_ARROW, CART_IMAGE, LINE_IMAGE, SEARCH_ICON_HEADER, CROSS_ICON, CROSS_MODAL_ICON, CLOSE_ICON } from "../../../../theme/constantImages";
import Slider from "../../../../components/Slider/Slider";
import strings from "../../../../components/locales";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";

interface HomeViewInterface {
  cartItemCount: any;
  handleDetail: any;
  handleSeeAll(mostPopular: readonly any[] | null | undefined, arg1: string): void;
  isSearching: any;
  hatWeeks: any;
  handleSearch: any;
  mostPopular: any;
  handleMostPopularHats: ListRenderItem<any> | null | undefined;
  yourLikes: any;
  handleYourLikes: ListRenderItem<any> | null | undefined;
  lookingForData: any;
  yourLikesLabel: any;
  handleLookingForItem: ListRenderItem<any> | null | undefined;
  otherOption: any;
  isLoading: any;
  lookingForYouLabel: any;
  otherOptionLabel: any;
  handleCart: any;
  mostPopularLabel: any;
  handleOtherOption: ListRenderItem<any> | null | undefined;
}
const HomeView = (props: HomeViewInterface) => {
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() => Keyboard.dismiss()}
      style={styles.homeContain}>
      <View style={styles.homeContain}>
        <View style={styles.mainHeaderContainer}>
          {/* {props.isSearching ?
            <RNTextInput
              mainContainerInput={styles.mainInputContainer}
              editable={true}
              rightImage={CLOSE_ICON}
              placeholder="Search Hat"
              keyboardType="default"
              showRightImage={true}
              style={{
                width: '82%',
                fontFamily: fonts.light
              }}
              handleRightImage={props.handleSearch}
              notValidWithFormik={true}
              rightIconStyle={styles.rightIconStylesInput}
            /> : */}
          <Header
            leftImg={SEARCH_ICON_HEADER}
            isLeftHeaderText={false}
            noMiddleLabel={true}
            RightImage={CART_IMAGE}
            onPressRightImage={props.handleCart}
            handleBackButton={props.handleSearch}
            leftHeaderContainer={{ flex: 1.5 }}
            rightHeaderContainer={{ flex: 1.5 }}
            MainHeadStyle={{ flex: 3 }}
            isCartCount={props?.cartItemCount > 0 ? props.cartItemCount : false}
          />
          {/* } */}
        </View>
        <View style={styles.mainBodyContainer}>
          <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            {props?.isLoading ?
              <FlatList
                data={[{}, {}]}
                numColumns={3}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                renderItem={() => {
                  return (
                    <SkeletonPlaceholder borderRadius={0}>
                      <View style={styles.imageSliderContainer}>
                        <View style={styles.imageSliderContainer} />
                        <View style={styles.overlay}>
                        </View>
                      </View>
                    </SkeletonPlaceholder>
                  )
                }}
              />
              :
              <Slider
                isLoading={props.isLoading}
                imageArray={props.hatWeeks}
                handleDetails={(item, index) => props?.handleDetail(item, index)}
              />}
            <View onStartShouldSetResponder={() => true} style={[styles.homeContain, { marginTop: verticalScale(15) }]}>
              {props?.mostPopular?.length > 0 && <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>{props?.mostPopularLabel}</Text>
                <TouchableOpacity onPress={() => props.handleSeeAll(props.mostPopular, props?.mostPopularLabel)} style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </TouchableOpacity>
              </View>}
              {props?.isLoading ?
                <View style={{ alignItems: 'center' }}>
                  <FlatList
                    data={[{}, {}, {}]}
                    numColumns={3}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    renderItem={() => {
                      return (
                        <SkeletonPlaceholder borderRadius={4}>
                          <TouchableOpacity style={styles.listContain}>
                            <View style={styles.imageMainContain}>
                              <View style={styles.mainHatImageStyle} />
                            </View>
                          </TouchableOpacity>
                        </SkeletonPlaceholder>
                      )
                    }}
                  />

                </View>
                :
                <View style={{ alignItems: props?.mostPopular.length > 2 ? 'center' : 'flex-start',paddingHorizontal: Platform.OS === 'ios' ? verticalScale(0) : verticalScale(20) }}>
                  <FlatList
                    data={props?.mostPopular?.slice(0, 6)}
                    extraData={props?.mostPopular}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    renderItem={props.handleMostPopularHats}
                    contentContainerStyle={{ paddingHorizontal: Platform.OS === 'ios' ?  verticalScale(20): 0 }}
                    numColumns={3}
                  />
                </View>
              }

              {props?.lookingForData?.length > 0 &&
                <>
                  <Image style={styles.borderStyles} source={LINE_IMAGE} />
                  <View style={styles.contentTextContainer}>
                    <Text style={styles.contentTitleStyle}>{props?.lookingForYouLabel}</Text>
                  </View>
                </>
              }
              {props?.isLoading ?
                <FlatList
                  data={[{}, {}, {}, {}]}
                  numColumns={2}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
                  renderItem={() => {
                    return (
                      <SkeletonPlaceholder borderRadius={4}>
                        <TouchableOpacity style={styles.lookinForNewMainContain}>
                          <View style={styles.hatImageLookingFor} />
                          <View style={styles.mainContainerLookingOffer} />
                        </TouchableOpacity>
                      </SkeletonPlaceholder>
                    )
                  }}
                />
                :
                <View style={{ alignItems: props?.lookingForData.length > 1 ? 'center' : 'flex-start', paddingLeft: props?.lookingForData.length > 1 ? 0 : 20 }}>
                  <FlatList
                    data={props?.lookingForData}
                    numColumns={2}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={(_item, index) => `_key${index.toString()}`}
                    // columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
                    renderItem={props.handleLookingForItem}
                  />
                </View>

              }
              {props?.yourLikes?.length > 0 &&
                <>
                  <Image style={styles.borderStyles} source={LINE_IMAGE} />
                  <View style={styles.contentTextContainer}>
                    <Text style={styles.contentTitleStyle}>{props?.yourLikesLabel}</Text>
                    <TouchableOpacity onPress={() => props.handleSeeAll(props.yourLikes, props?.yourLikesLabel)} style={styles.seeAllContainer}>
                      <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                      <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                    </TouchableOpacity>
                  </View>
                </>
              }
              {props?.isLoading ?
                <FlatList
                  data={[{}, {}]}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  contentContainerStyle={styles.flatListContentStyle}
                  renderItem={() => {
                    return (
                      <SkeletonPlaceholder borderRadius={4}>
                        <TouchableOpacity style={styles.listContain}>
                          <View style={styles.imageMainContain}>
                            <View style={styles.mainHatImageStyle} />
                          </View>
                        </TouchableOpacity>
                      </SkeletonPlaceholder>
                    )
                  }}
                />
                : <FlatList
                  data={props?.yourLikes}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  contentContainerStyle={styles.flatListContentStyle}
                  renderItem={props.handleYourLikes}
                  extraData={props?.yourLikes}
                />}

              {props?.otherOption?.length > 0 &&
                <>
                  <Image style={styles.borderStyles} source={LINE_IMAGE} />
                  <View style={styles.contentTextContainer}>
                    <Text style={styles.contentTitleStyle}>{props?.otherOptionLabel}</Text>
                    <View style={styles.seeAllContainer}>
                      <Text style={styles.seeAllTextStyle}></Text>
                    </View>
                  </View>
                </>
              }
              {props?.isLoading ?
                <FlatList
                  data={[{}, {}]}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  contentContainerStyle={styles.flatListContentStyle}
                  renderItem={() => {
                    return (
                      <SkeletonPlaceholder borderRadius={4}>
                        <TouchableOpacity style={styles.brandItemView}>
                          <View style={styles.imageMainContain}>
                            <View style={styles.otherOptionImage} />
                          </View>
                        </TouchableOpacity>
                      </SkeletonPlaceholder>
                    )
                  }}
                />
                :
                <FlatList
                  data={props.otherOption}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(_item, index) => `_key${index.toString()}`}
                  contentContainerStyle={[styles.flatListContentStyle, { paddingBottom: 20 }]}
                  renderItem={props.handleOtherOption}
                />}
            </View>
          </ScrollView>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(HomeView);

