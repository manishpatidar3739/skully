
import React, { useContext, useState } from "react";
import { View } from 'react-native';
import ReportproblemScreenView from "./components/reportproblem";
import { useNavigation } from "@react-navigation/native";
import { UserContext } from "../../../utils/UserContext";
import apiEndPoints from "../../../utils/apiEndPoints";
import { showCustomAlertMessage } from "../../../components/showAlertMessage";
import { apiCall } from "../../../utils/httpClient";

const ReportproblemScreen = () => {
  const navigation: any = useNavigation();
  const [loading, setLoading] = useState(false);
  const [reportUserText, setReportUserText] = useState('');
  const { userData }: any = useContext(UserContext);

  function handlebackButton() {
    navigation.goBack(null);
  };

  function handleReportUserComment(e: any) {
    setReportUserText(e);
  };


  async function handleSubmitReportUser() {
    try {
      const header = {
        'Content-Type': 'application/json',
        'access-token': userData?.headers['access-token'],
        'client': userData?.headers?.client,
        'uid': userData?.headers?.uid
      }
      const data = {
        "report_a_problem": {"description": reportUserText}
      }
      try {
        const res = await apiCall('POST', apiEndPoints.REPORT_PROBLEM, data, header);
        if (res?.data?.success === true) {
          showCustomAlertMessage('Success', 'Report successfully sent', 'success', '', 'top', '', 2500, { height: 110 })
          navigation.goBack(null);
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
  
  return (
    <View style={{ flex: 1 }}>
      <ReportproblemScreenView
        handleSubmitReportUser={handleSubmitReportUser}
        handlebackButton={handlebackButton}
        handleReportUserComment={handleReportUserComment}
        loading={loading}
        reportUserText={reportUserText}
      />
    </View>
  );
};
export default ReportproblemScreen;