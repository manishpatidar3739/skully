import React, { useContext, useEffect, useState } from "react";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import SearchScreenView from "./components/searchscreen";
import { colors } from "../../../theme/colors";
import { HAT4_IMAGE, HAT_IMAGE, HAT6_IMAGE, RIGHT_ARROW, HAT1_IMAGE, HAT3_IMAGE, HAT2_IMAGE, HAT5_IMAGE, UN_LIKE_IMAGE, LINE_IMAGE, CROSS_ICON, BACK_ICON, CHECKED_BOX, UN_CHECKED_BOX } from "../../../theme/constantImages";
import SkeletonPlaceholder from "react-native-skeleton-placeholder";
import styles from "./components/styles";
import SearchingHats from "./components/searchinghats";
import { verticalScale } from "../../../utils/scale";
import { fonts } from "../../../theme/Fonts";
import Modal from "react-native-modal";
import Checkbox from "../../../components/Checkbox";
import strings from "../../../components/locales";
import Button from "../../../components/Button";
import { useNavigation } from "@react-navigation/native";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { UserContext } from "../../../utils/UserContext";

const SearchScreen = () => {
  const { userData }: any = useContext(UserContext);
  const navigation: any = useNavigation();
  const [isLoading, setIsLoading] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [showSearch, setShowSearch] = useState(0);
  const [filteredData, setFilteredData] = useState(false);
  const [filterModal, setFilterModal] = useState(false);
  const [suggestedForYou, setSuggestedForYou] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [hatTypes, setHatTypes] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'New',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Used',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Vintage',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Dead Stock',
    },
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'New',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Used',
    },
  ]);
  const [recentViewed, setRecentViewed] = useState([
    {
      id: 0,
      image: HAT6_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);
  const [recentData, setRecentData] = useState([
    {
      title: 'Vintage',
    },
    {
      title: 'Snapback',
    },
    {
      title: 'Vintage baseball',
    },
    {
      title: '80’s Football',
    },
  ]);
  const [filterData, setfilterData] = useState([
    {
      id: 0,
      image: HAT_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 240',
    },
    {
      id: 1,
      image: HAT3_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 2,
      image: HAT2_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 3,
      image: HAT1_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 4,
      image: HAT5_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
    {
      id: 5,
      image: HAT4_IMAGE,
      title: 'Orange Trilby Hat',
      price: '$ 260',
    },
  ]);

  useEffect(() => {
    handleList()
  }, [userData]);

  async function handleList() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData.headers['access-token'],
        'client': userData.headers.client,
        'uid': userData.headers.uid
      }
      try {
        const res = await apiCall('GET', apiEndPoints.SEARCH_LIST, null, header);
        console.log("res:", res.data.data)
        if (res.status == 200) {
          setIsLoading(false);
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  }


  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 3000);
  }, [searchInput])

  function handleSuggestedForYou({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.listContain}>
            <View style={styles.imageMainContain}>
              <Image style={styles.mainHatImageStyle} source={item.image} />
              <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.listContain}>
          <View style={styles.imageMainContain}>
            <Image style={styles.mainHatImageStyle} source={item.image} />
            <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </View>
          <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
          <Text style={styles.hatPriceStyle} >{item.price}</Text>
        </TouchableOpacity>
    )
  };

  function handleHatTypes({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.lookinForNewMainContain}>
            <Image style={styles.hatImageLookingFor} source={item.image} />
            <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
            <View style={styles.mainContainerLookingOffer}>
              <Text style={styles.offerMainBoldHeading}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.lookinForNewMainContain}>
          <Image style={styles.hatImageLookingFor} source={item.image} />
          <Image style={styles.rightArrowStyle} source={RIGHT_ARROW} />
          <View style={styles.mainContainerLookingOffer}>
            <Text style={styles.offerMainBoldHeading}>{item.title}</Text>
            <Text style={styles.offerUpToText}>sheets containing Lorem Ipsum passages, and more recently</Text>
          </View>
        </TouchableOpacity>
    )
  };
  function handleRecentViewed({ item, index }: any) {
    return (
      isLoading ?
        <SkeletonPlaceholder borderRadius={4}>
          <TouchableOpacity style={styles.listContain}>
            <View style={styles.imageMainContain}>
              <Image style={styles.mainHatImageStyle} source={item.image} />
              <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
            </View>
          </TouchableOpacity>
        </SkeletonPlaceholder>
        :
        <TouchableOpacity style={styles.listContain}>
          <View style={styles.imageMainContain}>
            <Image style={styles.mainHatImageStyle} source={item.image} />
            <Image style={styles.likeIconStyle} source={UN_LIKE_IMAGE} />
          </View>
          <Text numberOfLines={1} style={styles.contentMainTitle}>{item.title}</Text>
          <Text style={styles.hatPriceStyle}>{item.price}</Text>
        </TouchableOpacity>
    )
  }
  function handleRecentData({ item, index }: any) {
    return (
      <View style={{ paddingHorizontal: verticalScale(20), paddingTop: verticalScale(20) }}>
        <Text style={{ fontFamily: fonts.light, fontSize: verticalScale(14) }}>{item.title}</Text>
        <Image style={[styles.borderStyles, { width: '100%' }]} source={LINE_IMAGE} />
      </View>
    )
  }

  function handleSearchBar() {
    setFilteredData(false);
    setShowSearch(1);
  };
  function handleBack() {
    setShowSearch(0);
  };
  function handleFilterModal() {
    setFilterModal(true);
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

  const renderSectionHeader = (section: string) => {
    return (
      <Text style={{ color: colors.commonWhiteColor, fontFamily: fonts.heavy }}>{section}</Text>
    )
  };

  function handleFilter() {
    setFilteredData(true);
    setFilterModal(false);
  };

  function handleRemoveFilterItem(item: any, index: number, val: any) {
    let updatedOptionsArray = sections.map((value: any, i: any) => {
      let res = value.optionData;
      const updatedOptionData = res.map((el: any) => {
        if (el.name == item.name && value.title === val) {
          el.checked = false;
        }
        return el;
      }
      )
      return { ...value, optionData: updatedOptionData };
    })
    let checkedCount = 0;
    updatedOptionsArray.forEach((optionGroup: { optionData: any[]; }) => {
      optionGroup.optionData.forEach((option: { checked: any; }) => {
        if (option.checked) {
          checkedCount++;
        }
      });
    });
    if (checkedCount) {
      setFilteredData(true);
    } else {
      setFilteredData(false);
    }
    setSections(updatedOptionsArray);
  };

  function handlefilterData({ item, index }: any) {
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

  function handleSearchKey() {
    if (searchInput.length > 0) {
      setFilteredData(true);
    }
  };
  
  function handleInputSearchKey(e: any) {
    setSearchInput(e);

    if (!e.length) {
      setFilteredData(false);
    }
  };
  function handleSeeAll(data: any, title: any) {
    navigation.navigate("SeeAllScreen", { data: data, title: title })
  };
  
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      {showSearch === 1 &&
        <SearchingHats
          searchInput={searchInput}
          handleInputSearchKey={handleInputSearchKey}
          recentData={recentData}
          handleBack={handleBack}
          handleFilterModal={handleFilterModal}
          handleRecentData={handleRecentData}
          sections={sections}
          filterData={filterData}
          handlefilterData={handlefilterData}
          handleRemoveFilterItem={handleRemoveFilterItem}
          filteredData={filteredData}
          handleSearchKey={handleSearchKey}
          handleSeeAll={handleSeeAll}
        />
      }
      {showSearch === 0 &&
        <SearchScreenView
          suggestedForYou={suggestedForYou}
          hatTypes={hatTypes}
          handleSuggestedForYou={handleSuggestedForYou}
          handleHatTypes={handleHatTypes}
          recentViewed={recentViewed}
          handleRecentViewed={handleRecentViewed}
          handleSearchBar={handleSearchBar}
          handleSeeAll={handleSeeAll}
        />
      }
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
export default SearchScreen;
