import React from "react";
import { ScrollView, Text, View, Image, FlatList, ListRenderItem, Keyboard, TouchableOpacity } from "react-native";
import styles from "./styles";
import { SEE_ALL_ARROW, CART_IMAGE, LINE_IMAGE, SEARCH_ICON_HEADER, CROSS_ICON, CROSS_MODAL_ICON, CLOSE_ICON } from "../../../../theme/constantImages";
import Slider from "../../../../components/Slider/Slider";
import strings from "../../../../components/locales";
import Header from "../../../../components/Header";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { fonts } from "../../../../theme/Fonts";
import { verticalScale } from "../../../../utils/scale";

interface HomeViewInterface {
  isSearching: any;
  handleSearch: any;
  mostPopular: readonly any[] | null | undefined;
  handleMostPopularHats: ListRenderItem<any> | null | undefined;
  yourLikes: readonly any[] | null | undefined;
  handleYourLikes: ListRenderItem<any> | null | undefined;
  lookingForData: readonly any[] | null | undefined;
  handleLookingForItem: ListRenderItem<any> | null | undefined;
  otherOption: readonly any[] | null | undefined;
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
          {props.isSearching ?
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
            /> :
            <Header
              leftImg={SEARCH_ICON_HEADER}
              isLeftHeaderText={false}
              noMiddleLabel={true}
              RightImage={CART_IMAGE}
              handleBackButton={props.handleSearch}
            />
          }
          {/* <View style={styles.headerFirstContainer}>
          
          </View>
          <View style={styles.headerSecondContainer}>
            <Image style={styles.cartStyle} source={CART_IMAGE} />
          </View> */}
        </View>
        <View style={styles.mainBodyContainer}>
          <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
            <Slider
              imageArray={[1, 2, 3]}
              handleDetails={() => console.log("test")}
            />
            <View onStartShouldSetResponder={() => true} style={[styles.homeContain, { marginTop: verticalScale(15) }]}>
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Most Popular Hats</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </View>
              </View>
              <FlatList
                data={props.mostPopular}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                renderItem={props.handleMostPopularHats}
                numColumns={3}
                columnWrapperStyle={styles.flatListContentStyle}
              />
              <Image style={styles.borderStyles} source={LINE_IMAGE} />

              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>What are you looking for?</Text>
              </View>
              <FlatList
                data={props.lookingForData}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                columnWrapperStyle={styles.flatListContentStyle}
                renderItem={props.handleLookingForItem}
              />
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Your Likes</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </View>
              </View>
              <FlatList
                data={props.yourLikes}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={styles.flatListContentStyle}
                renderItem={props.handleYourLikes}
              />
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Other Option</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}></Text>
                </View>
              </View>
              <FlatList
                data={props.otherOption}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={[styles.flatListContentStyle, { paddingBottom: 20 }]}
                renderItem={props.handleOtherOption}
              />
            </View>
          </ScrollView>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default HomeView;
