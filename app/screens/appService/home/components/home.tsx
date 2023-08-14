import React from "react";
import { ScrollView, Text, View, Image, FlatList, ListRenderItem, Keyboard, TouchableOpacity } from "react-native";
import styles from "./styles";
import { verticalScale } from "../../../../utils/scale";
import RNTextInput from "../../../../components/Input/RNTextInput";
import { SEE_ALL_ARROW, SEARCH_ICON, CART_IMAGE, LINE_IMAGE } from "../../../../theme/constantImages";
import Slider from "../../../../components/Slider/Slider";

interface HomeViewInterface {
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
          <View style={styles.headerFirstContainer}>
            <RNTextInput
              mainContainerInput={styles.mainInputContainer}
              editable={true}
              rightImage={SEARCH_ICON}
              placeholder="Search"
              keyboardType="default"
              showRightImage={true}
              style={{
                width: '82%',
              }}
              notValidWithFormik={true}
              rightIconStyle={styles.rightIconStylesInput}
            />
          </View>
          <View style={styles.headerSecondContainer}>
            <Image style={styles.cartStyle} source={CART_IMAGE} />
          </View>
        </View>
        <View style={styles.mainBodyContainer}>
          <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <Slider
            imageArray={[1, 2, 3]}
            handleDetails={() => console.log("test")}
          />
            <View onStartShouldSetResponder={() => true} style={styles.homeContain}>
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Most Popular Hats</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>See All </Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </View>
              </View>
              <FlatList
                data={props.mostPopular}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={styles.flatListContentStyle}
                renderItem={props.handleMostPopularHats}
              />
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Your Likes</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>See All </Text>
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
                <Text style={styles.contentTitleStyle}>What are you looking for?</Text>
              </View>
              <FlatList
                data={props.lookingForData}
                numColumns={2}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={{
                  justifyContent: "center",
                  alignItems: "center",
                }}
                renderItem={props.handleLookingForItem}
              />
              <Image style={styles.borderStyles} source={LINE_IMAGE} />
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>Other Option</Text>
                <View style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>See All </Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </View>
              </View>
              <FlatList
                data={props.otherOption}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(_item, index) => `_key${index.toString()}`}
                contentContainerStyle={[styles.flatListContentStyle, { paddingBottom: verticalScale(20) }]}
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
