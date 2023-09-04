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

const Setting = () => {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);
  const [logoutModal, setLogutModal] = useState(false);
  const { userData, setUserData, productData, setProductData }: any = useContext(UserContext);
  const navigation: any = useNavigation();

  async function handleLogout() {
    setLogutModal(true)
  };
  async function handleLogoutConfirmation() {
    setLogutModal(false)
    setLoading(true);
    setTimeout(async() => {
      setLoading(false)
      auth.signOut()
      await setUserData([]);
      await setProductData([]);
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('userToken');
      showCustomAlertMessage('Success !!', 'Logout successfully', 'success')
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
