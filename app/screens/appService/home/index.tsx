import React, { useEffect } from "react";
import { View } from "react-native";
import HomeView from "./components/home";
import { apiCall } from "../../../utils/httpClient";
import apiEndPoints from "../../../utils/apiEndPoints";
import { colors } from "../../../theme/colors";

const Home = (props: any) => {
  useEffect(() => {
    handleList();
  }, []);

  async function handleList() {
    // const header = {
    //   'Content-Type': 'application/json',
    //   'token': 'eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MjI5LCJleHAiOjE2OTA0Mzk3NTAsInRva2VuX3R5cGUiOiJsb2dpbiJ9.PDFI6Rde88dsKJ2CDHXBQ1TeF0FzdysD1uJoqWTf58alTmX9-HTF6ZGjtHWYyCJO5iylRducLpSJZfaejlkMBQ'
    // }
    // // const header: {
    // //   'Authorization': 'Bearer YOUR_ACCESS_TOKEN',
    // //   'Content-Type': 'application/json', // Set the appropriate content type
    // //   // Add any other headers as needed
    // // },
    // apiCall('GET', apiEndPoints.BroadcastList,null,header).then((res) =>{
    //   console.log(" res:", res)
    // }).catch((error) => {
    //   console.log(" error:", error)
    // })
  }
  return (
    <View style={{ flex: 1, backgroundColor: colors.commonWhiteColor }}>
      <HomeView
      />
    </View>
  );
};
export default Home;
