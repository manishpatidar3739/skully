
import React, { useState,useContext } from "react";
import { View } from 'react-native';
import AppfeedBackScreenView from "./components/appfeedbackscreen";
import { useNavigation } from "@react-navigation/native";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import apiEndPoints from "../../../utils/apiEndPoints";
import { UserContext } from "../../../utils/UserContext";
import { apiCall } from "../../../utils/httpClient";

const AppfeedBackScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [appFeedBackValue, setAppFeedBackValue] = useState('');
  const { userData }: any = useContext(UserContext);

  function handlebackButton() {
    navigation.goBack(null);
  };

  async function handleAppFeedbackSubmit(e: any) {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "app_feedback": {"description": appFeedBackValue}
      }
      try {
        const res = await apiCall('POST', apiEndPoints.APP_FEEDBACK, data, header);
        if (res.data.success === true) {
          navigation.goBack(null);
          setAppFeedBackValue('');
          showCustomAlertMessage('Success', 'App feedback successfully sent', 'success', '', 'top', '', 2500, { height: 110 })
        } else {
          showCustomAlertMessage('Error', res?.data.errors[0], 'danger');
        }
      } catch (error: any) {
        showCustomAlertMessage('Error', error.errors[0], 'danger');
      }
    } catch (error: any) {
      showCustomAlertMessage('Error', 'Something went wrong', 'danger');
    }
  };

  function handleFeedbackChange(params:any) {
    setAppFeedBackValue(params)
  };

  
  return (
    <View style={{ flex: 1 }}>
      <AppfeedBackScreenView
        handlebackButton={handlebackButton}
        appFeedBackValue={appFeedBackValue}
        handleFeedbackChange={handleFeedbackChange}
        handleAppFeedbackSubmit={handleAppFeedbackSubmit}
        loading={loading}
      />
    </View>
  );
};
export default AppfeedBackScreen;