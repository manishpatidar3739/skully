import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { LINE_IMAGE, NEW_LISTING_ICON, SEE_ALL_ARROW, } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import Button from "../../../../components/Button";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { DimensionsScale } from "../../../../theme/Dimensions";
import { fonts } from "../../../../theme/Fonts";
import { colors } from "../../../../theme/colors";

interface ListingsInterface {
  publishedHat: any;
  handleNewListing: ((event: GestureResponderEvent) => void) | undefined;
  handledraftListing: ListRenderItem<any> | null | undefined;
  draftListing: any;
  userData: any;
  handlepublishedHat: any;
  isLoading: any;
  publishedHatsLabel: any;
  handleSeeAll(soldItems: readonly any[] | null | undefined, arg1: string): void;
  soldItems: any;
  handlesoldItems: ListRenderItem<any> | null | undefined;
  activeListings: any;
  handleactiveListings: ListRenderItem<any> | null | undefined;
  soldItemLabel: any;
  activeLisitingLabel: any;
  draftListingLabel: any;
}

const Listings = (props: ListingsInterface) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15), paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>

        <View>
          {props?.soldItems?.length > 0 &&
            <>
              <View style={styles.contentTextContainer}>
                <Text style={styles.contentTitleStyle}>{props?.soldItemLabel}</Text>
                {/* <TouchableOpacity onPress={() => props.handleSeeAll(props.soldItems, props?.soldItemLabel)} style={styles.seeAllContainer}>
                  <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                  <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
                </TouchableOpacity> */}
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
            :
            <FlatList
              data={props.soldItems}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handlesoldItems}
              horizontal={true}
              ListEmptyComponent={() => {
                return (
                   <View style={{height:verticalScale(110),width:DimensionsScale.width,alignItems:'center',justifyContent:'center'}}>
                   <Text style={{fontFamily:fonts.heavy,fontSize:verticalScale(16),color:colors.blackCommonColor}}>Sold item not available</Text>
                 </View>
                )
              }}
              contentContainerStyle={{ paddingBottom: verticalScale(10) }}
            />}
        </View>
        {props?.activeListings?.length > 0 &&
          <>
            <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
            <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.activeLisitingLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props?.activeListings, props?.activeLisitingLabel)} style={styles.seeAllContainer}>
                <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>
          </>
        }
        {props?.isLoading ?
          <View style={{ alignItems: 'center' }}>
            <FlatList
              data={[{}, {}, {}, {}, {}, {}]}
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
          <FlatList
            data={props?.activeListings?.slice(0, 6)}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            numColumns={3}
            ListEmptyComponent={() => {
              return (
                 <View style={{height:verticalScale(110),width:DimensionsScale.width,alignItems:'center',justifyContent:'center'}}>
                 <Text style={{fontFamily:fonts.heavy,fontSize:verticalScale(16),color:colors.blackCommonColor}}>Active listing not available</Text>
               </View>
              )
            }}
            contentContainerStyle={{ paddingBottom: verticalScale(10) }}
            renderItem={props.handleactiveListings}
          />}

{/* {props?.publishedHat?.length > 0 &&
          <>
            <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
            <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.publishedHatsLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props?.publishedHat, props?.publishedHatsLabel)} style={styles.seeAllContainer}>
                <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>
          </>
        } */}

        {/* {props?.isLoading ?
          <View style={{ alignItems: 'center' }}>
            <FlatList
              data={[{}, {}, {}, {}, {}, {}]}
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
          <FlatList
            data={props?.publishedHat?.slice(0, 6)}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            numColumns={3}
            ListEmptyComponent={() => {
              return (
                 <View style={{height:verticalScale(110),width:DimensionsScale.width,alignItems:'center',justifyContent:'center'}}>
                 <Text style={{fontFamily:fonts.heavy,fontSize:verticalScale(16),color:colors.blackCommonColor}}>Published listing not available</Text>
               </View>
              )
            }}
            contentContainerStyle={{ paddingBottom: verticalScale(10) }}
            renderItem={props.handlepublishedHat}
          />} */}

        {props?.draftListing?.length > 0 &&
          <>
            <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
            <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.draftListingLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props.draftListing, props?.draftListingLabel)} style={styles.seeAllContainer}>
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
          :
          <FlatList
            data={props.draftListing}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={props.handledraftListing}
            ListEmptyComponent={() => {
              return (
                <View style={{height:verticalScale(120),width:DimensionsScale.width,alignItems:'center',justifyContent:'center'}}>
                  <Text style={{fontFamily:fonts.heavy,fontSize:verticalScale(16),color:colors.blackCommonColor}}>Draft listing not available</Text>
                </View>
              )
            }}
          />}
        <View style={{ marginVertical: verticalScale(15) }}>
          <Button
            buttonText={strings.createListing}
            buttonType={'primary'}
            leftBtnImage={true}
            leftIconStyle={{ top: verticalScale(1) }}
            leftIconImage={NEW_LISTING_ICON}
            onPress={props.handleNewListing}
            style={{ width: '85%', alignSelf: 'center', paddingVertical: verticalScale(12) }}
          />
        </View>


      </ScrollView>
    </View>
  );
};

export default Listings;
