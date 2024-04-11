import axios from 'axios';
import { BASEURL } from '../services/config';
import { showCustomAlertMessage } from '../components/showAlertMessage';
import { navigate } from '../../rootNavigation';

// const httpClient = axios.create({
//     baseURL: `${BASEURL}`,
// });

function removeNullUndefinedKeys(obj: any) {
    const filteredEntries = Object.entries(obj).filter(([_, value]) => value !== null && value !== undefined);
    return Object.fromEntries(filteredEntries);
};

export async function apiCall(method: string, url: string, data: any = null, header: any) {

    try {
        const config = {
            method,
            url: BASEURL + url,
            data: data,
            headers: {
                ...header,
                // 'Content-Type': 'application/json', // Set the content type as per your API requirements
            },
        };
        const result = removeNullUndefinedKeys(config);
        console.log("🚀 ~ apiCall ~ result:", result)
        return new Promise((resolve, reject) => {
            axios(result)
                .then(async (response) => {
                    // console.log("🚀 ~ .then ~ response:", response)
                    resolve(response);
                })
                .catch(async (error) => {
                    console.log("🚀 ~ file: httpClient.tsx:34 ~ returnnewPromise ~ error:", error)
                    if (error.response) {
                        reject(error.response.data);
                        // // Handle errors based on status codes here
                        if (error.response.status === 401) {
                            console.log("401 ----- returnnewPromise ~ error.response.status:", error.response.status)
                            
                            // Handle 404 error
                            // reject(error.response.data);
                        } else if (error.response.status === 500) {
                            // Handle 500 error
                            reject(error.response.data);
                        }
                    } else if (error.request) {
                        showCustomAlertMessage('Error', 'No response received or Network error', 'danger');
                        // Handle other errors (no response received, network error, etc.)
                    } else {
                        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
                    }
                    //   return Promise.reject(error); // Pass the error along
                });
        });
    } catch (error: any) {
        console.log("~ error.response:", error)
        return error
    }
}


export function isUploadedByCurrentUser(item:any, userData:any) {
    return item?.attributes?.uploaded_by?.id === userData?.data?.data?.id;
};


export function getUniqueItemsWithId(dataArray:any) {
    const uniqueMap = new Map();
    dataArray?.forEach((item:any) => {
      const { id, ...rest } = item;
  
      if (!uniqueMap.has(id)) {
        uniqueMap.set(id, { id, ...rest });
      }
    });
  
    return Array.from(uniqueMap.values());
  }
