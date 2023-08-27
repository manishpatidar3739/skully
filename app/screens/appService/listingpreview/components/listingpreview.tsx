import React, { LegacyRef } from "react";
import { Image, Text, View, ScrollView, FlatList, Animated } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, LIKE_IMAGE_ICON, LINE_IMAGE } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";


interface ListingPreviewInterface {
  currentIndex: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  imageArray: any;
}
const ListingPreviewView = (props: ListingPreviewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Header
          HeaderText={strings.listingPreviewLabel}
          leftImg={BACK_ICON}
          isGoBack={true}
        />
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
            <View style={styles.heartContainer}>
              <Image resizeMode="contain" style={styles.likeImageStyle} source={LIKE_IMAGE_ICON} />
            </View>
            <View style={styles.indicatorContainer}>
              <View style={styles.currentIndexView} >
                <Text style={styles.currentIndexLabel}>{props?.currentIndex + 1}/{props?.imageArray?.length}</Text>
              </View>
            </View>
          </View>

          <View style={styles.mainContentContainer}>
            <View style={styles.priceNameView}>
              <Text style={styles.capNameText}>Orange Trilby Hat</Text>
              <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>$ 240.00</Text>
            </View>
            <View style={{ paddingVertical: verticalScale(10) }}>
              <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                Realtor Embroidered Adjustable Dad Hat, Real Estate Agent Hat, Unstructured Six Panel Baseball Cap, Multiple Colors
              </Text>
            </View>
            <View style={styles.capMainContentContain}>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.sizeLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  Large
                </Text>
              </View>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.colorLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  Pink
                </Text>
              </View>
            </View>
            <View style={styles.capMainContentContain}>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.styleLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  Vintage
                </Text>
              </View>
              <View style={styles.sizeViewContainer}>
                <Text style={styles.sizeTextStyle}>
                  {strings.conditionLabel}
                </Text>
                <Text style={styles.largeTextStyle}>
                  God
                </Text>
              </View>
            </View>
            <Image style={styles.borderStyles} source={LINE_IMAGE} />
            <View style={{ paddingHorizontal: verticalScale(30) }}>
              <Text style={styles.descrptionStyles}>In publishing this listing, you agree to our Terms & Condition and Privacy Policy</Text>
            </View>
            <Button
              buttonText={strings.confirmPublishLabel}
              style={styles.buttonStyle}
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default ListingPreviewView;
