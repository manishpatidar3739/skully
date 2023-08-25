import React from "react";
import { View, FlatList, ListRenderItem, Text, ScrollView, Platform, TouchableOpacity, Pressable, GestureResponderEvent } from "react-native";
import { useNavigation } from "@react-navigation/native";
import styles from "./styles";
import { fonts } from "../../../../theme/Fonts";
import { SEARCH_ICON_HEADER, SEE_ALL_ARROW, CART_IMAGE, LINE_IMAGE } from "../../../../theme/constantImages";
import RNTextInput from "../../../../components/Input/RNTextInput";
import Header from "../../../../components/Header";
import strings from "../../../../components/locales";
import { Image } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";

interface SearchViewInterface {
  handleSeeAll(suggestedForYou: readonly any[] | null | undefined, arg1: string): void;
  handleSearchBar: ((event: GestureResponderEvent) => void) | undefined;
  recentViewed: readonly any[] | null | undefined;
  handleRecentViewed: ListRenderItem<any> | null | undefined;
  hatTypes: readonly any[] | null | undefined;
  handleHatTypes: ListRenderItem<any> | null | undefined;
  suggestedForYou: readonly any[] | null | undefined;
  handleSuggestedForYou: ListRenderItem<any> | null | undefined;

}
const SearchView = (props: SearchViewInterface) => {
  const navigation: any = useNavigation();
  return (
    <View style={styles.mainContainer}>
      <View style={styles.firstContainerStyle}>
        <Header
          leftImg={false}
          isLeftHeaderText={true}
          leftHeaderText={strings.searchLabel}
          noMiddleLabel={true}
          RightImage={CART_IMAGE}
        />
      </View>
      <View style={styles.secondContainer}>
        <View style={{ paddingHorizontal: verticalScale(20) }}>

          <TouchableOpacity style={{}} onPress={props.handleSearchBar}>
            <View pointerEvents='none'>
              <RNTextInput
                mainContainerInput={styles.mainInputContainer}
                editable={false}
                rightImage={SEARCH_ICON_HEADER}
                placeholder="Search by name"
                keyboardType="default"
                showRightImage={true}
                style={{
                  width: '82%',
                  fontFamily: fonts.light
                }}
                notValidWithFormik={true}
                rightIconStyle={styles.rightIconStylesInput}
              />
            </View>
          </TouchableOpacity>

        </View>
        <ScrollView bounces={false} contentContainerStyle={{ flexGrow: 1, paddingBottom: verticalScale(30) }} showsVerticalScrollIndicator={false}>
          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Suggested for You</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props.suggestedForYou, 'Suggested for You')} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={props.suggestedForYou}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={props.handleSuggestedForYou}
            numColumns={3}
            columnWrapperStyle={styles.flatListContentStyle}
          />
          <Image style={styles.borderStyles} source={LINE_IMAGE} />

          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Hat Types</Text>
          </View>
          <FlatList
            data={props.hatTypes}
            numColumns={2}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            columnWrapperStyle={styles.flatListContentStyle}
            renderItem={props.handleHatTypes}
          />
          <Image style={styles.borderStyles} source={LINE_IMAGE} />
          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Recent Viewed</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props.suggestedForYou, 'Recent Viewed')} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={props.recentViewed}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            contentContainerStyle={styles.flatListContentStyle}
            renderItem={props.handleRecentViewed}
          />
        </ScrollView>
      </View>
    </View>
  );
};

export default SearchView;
