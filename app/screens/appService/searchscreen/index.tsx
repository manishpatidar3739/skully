import React from "react";
import { StatusBar, View } from "react-native";
import SearchScreenView from "./components/searchscreen";
import { colors } from "../../../theme/colors";

const SearchScreen = () => {
  
  return (
    <View style={{ flex: 1, backgroundColor:colors.commonWhiteColor }}>
      <SearchScreenView 
       />
    </View>
  );
};
export default SearchScreen;
