import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { LINE_IMAGE, NEW_LISTING_ICON, SEE_ALL_ARROW, } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import Button from "../../../../components/Button";

interface ListingsInterface {
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
  handledraftListing: ListRenderItem<any> | null | undefined;
  draftListing: readonly any[] | null | undefined;
  userData: any;
  handleSeeAll(soldItems: readonly any[] | null | undefined, arg1: string): void;
  soldItems: readonly any[] | null | undefined;
  handlesoldItems: ListRenderItem<any> | null | undefined;
  activeListings: readonly any[] | null | undefined;
  handleactiveListings: ListRenderItem<any> | null | undefined;
}

const Listings = (props: ListingsInterface) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15), paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>

        <View>
          <View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>Sold Items</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props.soldItems, 'Sold Items')} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View>
          <FlatList
            data={props.soldItems}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={props.handlesoldItems}
            horizontal={true}
            contentContainerStyle={{paddingBottom:verticalScale(10)}}
          />
        </View>
        <Image style={styles.borderStyles} source={LINE_IMAGE} />

        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Active Listing</Text>
          <TouchableOpacity onPress={() => props.handleSeeAll(props.soldItems, 'Active Listing')} style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={props.activeListings}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          numColumns={3}
          contentContainerStyle={{paddingBottom:verticalScale(10)}}
          renderItem={props.handleactiveListings}
        />
        <Image style={styles.borderStyles} source={LINE_IMAGE} />
        <View style={styles.contentTextContainer}>
          <Text style={styles.contentTitleStyle}>Draft Listing</Text>
          <TouchableOpacity onPress={() => props.handleSeeAll(props.soldItems, 'Draft Listing')} style={styles.seeAllContainer}>
            <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
            <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
          </TouchableOpacity>
        </View>
        <FlatList
          data={props.draftListing}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          renderItem={props.handledraftListing}
        />
        <View style={{ marginVertical: verticalScale(15) }}>
          <Button
            buttonText={strings.createListing}
            buttonType={'primary'}
            leftBtnImage={true}
            leftIconStyle={{ top: verticalScale(1) }}
            leftIconImage={NEW_LISTING_ICON}
            onPress={props.handleNewListing}
            style={{ width: '85%', alignSelf: 'center', paddingVertical:verticalScale(12) }}
          />
        </View>


      </ScrollView>
    </View>
  );
};

export default Listings;
