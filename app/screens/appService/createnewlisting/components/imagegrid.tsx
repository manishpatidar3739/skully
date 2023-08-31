import React, { ReactNode, useState } from "react";
import { Image, Text, TouchableOpacity, View, FlatList, ListRenderItem } from "react-native";
import styles from "./styles";
import { CLOSE_ICON, HAT3_IMAGE } from "../../../../theme/constantImages";
import { verticalScale } from "../../../../utils/scale";
import { colors } from "../../../../theme/colors";
import { fonts } from "../../../../theme/Fonts";
import Button from "../../../../components/Button";
import strings from "../../../../components/locales";

interface ImageGridInterface {
  handleImageData(): void;
  selectedCount: ReactNode;
  photosList: any;
  renderImageGridItem: ListRenderItem<any> | null | undefined;
  formatData(data: any, numColumns: any): readonly any[] | null | undefined;
  handleBack: any
}

const ImageGridView = (props: ImageGridInterface) => {
  return (
    <View style={styles.mainContainer}>
      <View style={styles.imageHeaderContainer}>
        <View>
          <Text style={{
            fontSize: verticalScale(19),
            color: colors.blackCommonColor,
            fontFamily: fonts.heavy
          }}>Image</Text>
          <Text style={{
            fontSize: verticalScale(14),
            color: colors.blackCommonColor,
            fontFamily: fonts.light
          }}>Select up to 4 image</Text>
        </View>
        <TouchableOpacity onPress={props.handleBack}>
          <Image style={{ width: verticalScale(16), height: verticalScale(16) }} source={CLOSE_ICON} />
        </TouchableOpacity>
      </View>
      <View style={styles.imageSecondContainer}>
        <FlatList
          data={props.formatData(props.photosList, 3)}
          style={styles.containerImageGrid}
          renderItem={props.renderImageGridItem}
          numColumns={3}
          ListEmptyComponent={() => {
            return(
              <View>
              <Text style={{fontFamily:fonts.light,textAlign:'center',paddingTop:verticalScale(30)}}>There is no image in gallery</Text>
              </View>
            )
          }}
        />
      </View>
      <View style={styles.footerContainer}>
        <View style={{ flex: 3.5 }}>
          <View style={styles.currentIndexView} >
            <Text style={styles.currentIndexLabel}>{props.selectedCount}/{props.photosList?.length}</Text>
          </View>
        </View>
        <View style={{ flex: 2.5, alignItems: 'flex-end' }}>
          <Button
            buttonText={strings.selectLabel}
            style={styles.buttonStyle}
            onPress={() => props.handleImageData()}
          />
        </View>
      </View>
    </View>
  );
};
export default ImageGridView;
