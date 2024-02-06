import React, { LegacyRef } from "react";
import { Image, Text, View, ScrollView, FlatList, Animated } from "react-native";
import styles from "./styles";
import strings from "../../../../components/locales";
import { BACK_ICON, BIN_IMAGE, EDIT_ICON_PREVIEW, LIKE_IMAGE_ICON, LINE_IMAGE } from "../../../../theme/constantImages";
import Header from "../../../../components/Header";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import ImageLoader from "../../../../components/ImageLoader/imageloader";

interface ListPreviewUpdateViewInterface {
  handleEditButton: any;
  hatDetail: readonly any[] | null | undefined;
  currentIndex: any;
  renderItem(item: any, index: number): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null;
  scrollX: any;
  flatListRef: LegacyRef<FlatList<any>> | undefined;
  onViewRef: any;
  viewConfigRef: any;
  sellerHatDetail: any;
  handleDeleteListing: any;
  imageArray: any;
  params: any;
  handleFullFillItem: any;
  handleConfirmPublish: any;
}
const ListPreviewUpdateView = (props: ListPreviewUpdateViewInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <Header
          HeaderText={strings.listingPreviewLabel}
          leftImg={BACK_ICON}
          isGoBack={true}
          RightImage={props?.sellerHatDetail?.attributes?.['any_sale?'] ? null : BIN_IMAGE}
          RightImage2={EDIT_ICON_PREVIEW}
          rightHeaderContainer={{ flex: props?.sellerHatDetail?.attributes?.['any_sale?'] ? 1 : 1.5 }}
          onPressRightImage={props.handleDeleteListing}
          onPressRightImage2={props.handleEditButton}
        />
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
                { useNativeDriver: false }
              )} />
            <View style={styles.indicatorContainer}>
              <View style={styles.currentIndexView}>
                <Text style={styles.currentIndexLabel}>{props?.currentIndex + 1}/{props?.imageArray?.length}</Text>
              </View>
            </View>
          </View>
          <View style={styles.mainContentContainer}>
            <View style={styles.priceNameView}>
              <Text numberOfLines={1} style={[styles.capNameText, { width: verticalScale(230) }]}>{props?.sellerHatDetail?.attributes?.title}</Text>
              <Text style={[styles.capNameText, { color: colors.greenLabelColor }]}>{props?.sellerHatDetail?.attributes?.price}</Text>
            </View>
            <View style={{ paddingVertical: verticalScale(10) }}>
              <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                {props?.sellerHatDetail?.attributes?.description}

              </Text>
            </View>
            {props?.params?.isDraft &&
              props?.sellerHatDetail?.attributes?.['any_sale?'] ?
              <Text style={[styles.currentIndexLabel, { color: colors.secondaryTabColor }]} >
                {"Note: This item has been purchased by a buyer and cannot be deleted"}
              </Text> : null}
            <FlatList
              data={props?.hatDetail}
              numColumns={2}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(_item, index) => `_key${index.toString()}`}
              columnWrapperStyle={{ justifyContent: 'center', alignItems: 'center' }}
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
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default ListPreviewUpdateView;
