import React, { ReactNode } from "react";
import { View, Text, Image, ScrollView, ListRenderItem, FlatList, TouchableOpacity, GestureResponderEvent } from "react-native";
import { verticalScale } from "../../../../utils/scale";
import { LINE_IMAGE, SEE_ALL_ARROW, USER_ICON } from "../../../../theme/constantImages";
import styles from "./styles";
import strings from "../../../../components/locales";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import { colors } from "../../../../theme/colors";

interface AccountViewInterface {
  publishedHat: any;
  userData: any;
  handleSeeAll(activeListing: readonly any[] | null | undefined, arg1: string): void;
  longText: any;
  maxLength: any;
  toggleExpand: ((event: GestureResponderEvent) => void) | undefined;
  isExpanded: any;
  displayedContent: ReactNode;
  activeListing: any;
  handleactiveListing: ListRenderItem<any> | null | undefined;
  handlePublishedHat: ListRenderItem<any> | null | undefined;
  soldHat: any;
  publishedHatsLabel: any;
  activeLisitngLabel: any;
  soldHatsLabel: any;
  isLoading: any;
  handlesoldHat: ListRenderItem<any> | null | undefined;
}

const AccountView = (props: AccountViewInterface) => {
  return (
    <View style={{ flex: 1, paddingHorizontal: verticalScale(15), paddingTop: verticalScale(10) }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
      {props?.activeListing?.length > 0 &&
          <>
            <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.activeLisitngLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props.activeListing, props?.activeLisitngLabel)} style={styles.seeAllContainer}>
                <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>
          </>
        }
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
        <View style={{ alignItems: props?.activeListing?.length > 2 ? 'center' : 'flex-start' }}>
          <FlatList
            data={props?.activeListing?.slice(0, 6)}
            extraData={props?.activeListing}
            showsVerticalScrollIndicator={false}
            keyExtractor={(_item, index) => `_key${index.toString()}`}
            renderItem={props.handleactiveListing}
            numColumns={3}
          />
        </View>}
        {/* {props?.publishedHat?.length > 0 &&
          <>
            <Image style={styles.borderStyles} source={LINE_IMAGE} />
            <View style={styles.contentTextContainer}>
              <Text style={styles.contentTitleStyle}>{props?.publishedHatsLabel}</Text>
              <TouchableOpacity onPress={() => props.handleSeeAll(props.publishedHat, props?.publishedHatsLabel)} style={styles.seeAllContainer}>
                <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
                <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
              </TouchableOpacity>
            </View>
          </>}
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
          <View style={{ alignItems: props?.publishedHat?.length > 2 ? 'center' : 'flex-start' }}>
            <FlatList
              data={props?.publishedHat?.slice(0, 6)}
              extraData={props?.publishedHat}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              renderItem={props.handlePublishedHat}
              numColumns={3}
            />
          </View>} */}
     
        {props?.soldHat?.length > 0 &&
          <><Image style={styles.borderStyles} source={LINE_IMAGE} /><View style={styles.contentTextContainer}>
            <Text style={styles.contentTitleStyle}>{props?.soldHatsLabel}</Text>
            <TouchableOpacity onPress={() => props.handleSeeAll(props?.soldHat, props?.soldHatsLabel)} style={styles.seeAllContainer}>
              <Text style={styles.seeAllTextStyle}>{strings.seeAllText}</Text>
              <Image resizeMode="contain" style={styles.seeAllIconStyle} source={SEE_ALL_ARROW} />
            </TouchableOpacity>
          </View></>}
        <FlatList
          data={props?.soldHat?.slice(0, 6)}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_item, index) => `_key${index.toString()}`}
          numColumns={3}
          contentContainerStyle={{ alignSelf: props?.soldHat?.length > 2 ? 'center' : 'flex-start' }}
          renderItem={props.handlesoldHat}
        />
      </ScrollView>
    </View>
  );
};

export default AccountView;
