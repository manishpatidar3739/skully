import React, { useState, useEffect, useContext } from "react";
import { StatusBar, View } from "react-native";
import SettingView from "./components/settingscreen";
import { colors } from "../../../theme/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserContext } from "../../../utils/UserContext";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { useAuth } from "../../../contexts/Auth";
import { useNavigation } from "@react-navigation/native";
import PickerModal from "../../../components/ImagePickerModal/PickerModal";
import apiEndPoints from "../../../utils/apiEndPoints";
import { apiCall } from "../../../utils/httpClient";

const Setting = () => {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);
  const [logoutModal, setLogutModal] = useState(false);
  const { userData, setUserData, productData, setProductData,setIsGuest }: any = useContext(UserContext);
  const navigation: any = useNavigation();

  async function handleLogout() {
    setLogutModal(true)
  };


  async function handleLogoutConfirmation() {
    setLogutModal(false)
    setLoading(true);
    setTimeout(async() => {
      setLoading(false);
      auth.signOut()
      await setUserData(null);
      await setProductData([]);
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('userToken');
      navigation.push('HomeTab')
      try {
        const header = {
          'Content-Type': 'application/json',
          'access-token': userData?.headers['access-token'],
          'client': userData?.headers?.client,
          'uid': userData?.headers?.uid
        }
        try {
          const deviceToken: any = await AsyncStorage.getItem('DeviceToken');
          const res = await apiCall('DELETE', apiEndPoints.SIGN_OUT + '?device_id=' + JSON.parse(deviceToken) , null, header);
          if (res.status == 200) {
            setLoading(false)
            auth.signOut();
            // navigation.popToTop();
            // navigation.navigate("Guest")
            // setIsGuest(true)
            await setUserData(null);
            await setProductData([]);
            await AsyncStorage.removeItem('userData');
            await AsyncStorage.removeItem('userToken');
            // await AsyncStorage.removeItem('DeviceToken');
            // showCustomAlertMessage('Success', 'Logout successfully', 'success')
          }
        } catch (error: any) {
          // showCustomAlertMessage('Error', error.errors[0], 'danger');
        }
      } catch (error: any) {
        // showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }

     
    }, 3000);
  };

  function handleBack() {
    navigation.goBack(null);
  }
  function handleAccount() {
    navigation.navigate("EditProfile")
  }
  function handleNotification() {
    navigation.navigate("Notification")
  }
  function handleInviteFrnds() {
    navigation.navigate("InviteFriends")
  }
  function handleHelpScreen() {
    navigation.navigate("HelpScreen")
  }
  function handleAboutUs() {
    navigation.navigate("AboutUs")
  }
  function handleAppFeedback() {
    navigation.navigate("AppfeedBack")
  }
  function handleSellerPolicy() {
    navigation.navigate("SellerPolicy")
  }
  function handlelogin() {
    navigation.push("SignIn")
  }
  return (
    <View style={{ flex: 1 }}>
      <SettingView
        handleLogout={handleLogout}
        loading={loading}
        handleBack={handleBack}
        handleAccount={handleAccount}
        handleNotification={handleNotification}
        handleInviteFrnds={handleInviteFrnds}
        handleAboutUs={handleAboutUs}
        handleHelpScreen={handleHelpScreen}
        handleSellerPolicy={handleSellerPolicy}
        handlelogin={handlelogin}
        handleAppFeedback={handleAppFeedback}
      />
      <PickerModal
        title="Are you sure you want to logout?"
        isVisible={logoutModal}
        data={["Logout"]}
        onPress={(selectedItem: string, index: number) => {
           if (selectedItem == 'Logout') {
             handleLogoutConfirmation()
           }
        }}
        onCancelPress={() => {
          setLogutModal(false);
        }}
        onBackdropPress={() => {
          setLogutModal(false);
        }}
      />
    </View>
  );
};
export default Setting;
