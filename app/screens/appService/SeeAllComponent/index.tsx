import React, { useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { BACK_ICON, CHECKED_BOX, UN_CHECKED_BOX, UN_LIKE_IMAGE } from "../../../theme/constantImages";
import styles from "./component/styles";
import SeeAllComponent from "./component/seeallcomponent";
import { colors } from "../../../theme/colors";
import { verticalScale } from "../../../utils/scale";
import Button from "../../../components/Button";
import strings from "../../../components/locales";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";

const SeeAllView = (props: any) => {
  const data = props?.route?.params;
  const [isGridView, setIsGridView] = useState(false);
  const [filterModal, setFilterModal] = useState(false);


  function handleRenderData({ item }: any) {
    return (
      <View style={styles.listContain}>
        <View style={styles.imageMainContain}>
          <Image style={styles.mainHatImageStyle} source={item.image} />
          <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
        </View>
        <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
        <Text style={styles.hatPriceStyle} >{item.price}</Text>
      </View>
    )
  };

  function handleListData({ item }: any) {
    return (
      <View style={{ flex: 1, flexDirection: 'row', marginBottom: verticalScale(10), backgroundColor: colors.commonWhiteColor, borderRadius: verticalScale(6), paddingHorizontal: verticalScale(10), paddingVertical: verticalScale(10) }}>
        <View style={{ flex: 2 }}>
          <Image style={[styles.mainHatImageStyle, { height: verticalScale(115) }]} source={item.image} />
          <Image style={{
            width: verticalScale(22),
            height: verticalScale(22),
            position: 'absolute',
            right: 0,
            top: 10
          }} source={UN_LIKE_IMAGE} />
        </View>
        <View style={{ flex: 4, paddingHorizontal: verticalScale(20) }}>
          <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(15) }}>Orange Trilby Hat</Text>
          <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(10), paddingTop: 3 }}>Go full throttle with this modern five-panel baseball cap...</Text>
          <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(14), paddingVertical: verticalScale(9) }}>$ 45</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ justifyContent: 'center', alignItems: 'center', width: verticalScale(90), height: verticalScale(35), borderRadius: 6, backgroundColor: colors.primaryRedColor }}>
              <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(10), color: colors.commonWhiteColor }}>{strings.buyNowLabel}</Text>
            </View>
            <View style={{ justifyContent: 'center', alignItems: 'center', width: verticalScale(90), height: verticalScale(35), borderRadius: 6, borderWidth: 1 }}>
              <Text style={{ fontFamily: fonts.heavy, fontSize: verticalScale(10) }}>{strings.addToCartLabel}</Text>
            </View>
          </View>
        </View>
      </View>
    )
  };

  function handleListGridView() {
    setIsGridView(!isGridView);
  };
  const renderSectionHeader = (section: string) => {
    return (
      <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy }}>{section}</Text>
    )
  };


  const initialOption = [
    {
      title: "Colors",
      optionData: [
        { name: 'Red', checked: false },
        { name: 'Yellow', checked: false },
        { name: 'Green', checked: false },
        { name: 'Blue', checked: false },
        { name: 'Black', checked: false },
        { name: 'White', checked: false },
      ]
    },
    {
      title: "Size",
      optionData: [
        { name: 'Small', checked: false },
        { name: 'Medium', checked: false },
        { name: 'Large', checked: false },
        { name: 'X-Large', checked: false },
        { name: 'XX-Large', checked: false },
        { name: 'XXX-Large', checked: false },
      ]
    },
    {
      title: "Style/Type",
      optionData: [
        { name: 'Option 1', checked: false },
        { name: 'Option 2', checked: false },
        { name: 'Option 3', checked: false },
        { name: 'Option 4', checked: false },
        { name: 'Option 5', checked: false },
      ]
    },
    {
      title: "Condition",
      optionData: [
        { name: 'Option 1', checked: false },
        { name: 'Option 2', checked: false },
      ]
    },
    {
      title: "Brand",
      optionData: [
        { name: 'Option 1', checked: false },
        { name: 'Option 2', checked: false },
        { name: 'Option 3', checked: false },
        { name: 'Option 4', checked: false },
        { name: 'Option 5', checked: false },
        { name: 'Option 6', checked: false },
      ]
    },
  ];
  const [sections, setSections] = useState<any>(initialOption);

  const handleCheckboxToggle = (sectionIndex: string | number, itemIndex: string | number) => {
    const updatedOptions: any = [...sections];
    updatedOptions[sectionIndex].optionData[itemIndex].checked = !updatedOptions[sectionIndex].optionData[itemIndex].checked;
    setSections(updatedOptions);
  };

  const handleRenderItem = (item: any, sectionIndex: any, index: any) => {
    return (
      <TouchableOpacity activeOpacity={1} onPress={() => handleCheckboxToggle(sectionIndex, index)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingTop: verticalScale(10) }}>
          <Image resizeMode="contain" style={{ width: verticalScale(24), height: verticalScale(24) }} source={item.checked ? CHECKED_BOX : UN_CHECKED_BOX} />
          <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.light, paddingLeft: verticalScale(5) }}>{item.name}</Text>
        </View>
      </TouchableOpacity>
    )
  };

  function handleFilter() {
    setFilterModal(false);
  };
  function handleFilterModal() {
    setFilterModal(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <SeeAllComponent
        isGridView={isGridView}
        data={data}
        handleListGridView={handleListGridView}
        handleRenderData={handleRenderData}
        handleListData={handleListData}
        handleFilterModal={handleFilterModal}
      />


      <Modal
        isVisible={filterModal}
        style={{ margin: 0 }}
        onBackdropPress={() => setFilterModal(false)}
      >
        <View style={{ justifyContent: 'flex-end', height: '100%', backgroundColor: colors.primaryThemeGradient }}>
          <View style={styles.deletModalMainContainer}>
            <View style={styles.firstModalContainer}>
              <View style={{ flex: 2 }}>
                <TouchableOpacity onPress={() => setFilterModal(false)}>
                  <Image style={{ width: verticalScale(25), height: verticalScale(25) }} source={BACK_ICON} />
                </TouchableOpacity>
              </View>
              <View style={{ flex: 4 }}>
                <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy, fontSize: verticalScale(20) }}>Search by filter</Text>
              </View>
            </View>
            <View style={styles.modalSecondContainer}>
              <FlatList
                data={sections}
                horizontal={false}
                numColumns={2}
                contentContainerStyle={{ paddingHorizontal: verticalScale(10) }}
                columnWrapperStyle={{ justifyContent: 'space-between' }}
                keyExtractor={(section, sectionIndex) => sectionIndex.toString()}
                renderItem={(item) => {
                  return (
                    <View style={{ paddingHorizontal: 20, width: '60%' }}>
                      <View style={{ paddingTop: 15 }}>
                        {renderSectionHeader(item?.item?.title)}
                      </View>
                      {item?.item?.optionData.map((val: any, index: any) => handleRenderItem(val, item.index, index))}
                    </View>
                  )
                }}
              />
            </View>
            <View style={styles.buttonContainer}>
              <Button
                buttonText={strings.applyFilterLabel}
                buttonType={'primary'}
                onPress={handleFilter}
                style={{ marginTop: verticalScale(20) }}
              />
            </View>
          </View>

        </View>
      </Modal>

    </View>
  );
};
export default SeeAllView;
