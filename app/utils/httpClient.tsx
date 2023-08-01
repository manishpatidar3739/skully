import axios from 'axios';
import { BASEURL } from '../services/config';
import { showCustomAlertMessage } from '../components/showAlertMessage';

// const httpClient = axios.create({
//     baseURL: `${BASEURL}`,
// });

function removeNullUndefinedKeys(obj:any) {
    const filteredEntries = Object.entries(obj).filter(([_, value]) => value !== null && value !== undefined);
    return Object.fromEntries(filteredEntries);
};

export async function apiCall(method: string, url: string, data: any = null, header: any) {
    try {
        const config = {
            method,
            url: BASEURL + url,
            data,
            headers: {
                ...header,
                'Content-Type': 'application/json', // Set the content type as per your API requirements
            },
        }
        const result = removeNullUndefinedKeys(config);
        console.log("resultconfig:", result)
        return new Promise((resolve, reject) => {
            axios(result)
                .then(async (response) => {
                    if (response?.status === 200 || 201 || 202) {
                        resolve(response?.data);
                    }
                    reject(response);
                })
                .catch(async (error) => {
                    if (error.response) {
                        if (error.response.status === 401) {
                            return showCustomAlertMessage('Error','Something went wrong with status 401', 'danger');
                        }
                        if (error.response.status === 400) {
                            return showCustomAlertMessage('Error','Something went wrong with status 400', 'danger');
                        }
                        if (error.response.status === 404) {
                            return showCustomAlertMessage('Error','Something went wrong with status 404', 'danger');
                        }
                        if (error.response.status == 405) {
                            return showCustomAlertMessage('Error','Something went wrong with status 405', 'danger');
                        }
                        if (error.response.status == 502) {
                            return showCustomAlertMessage('Error','Something went wrong with status 502', 'danger');
                        }
                        showCustomAlertMessage('Error','Something went wrong', 'danger') ;
                    } else if (error.request) {
                        showCustomAlertMessage('Error','Something went wrong in request', 'danger');
                    }  else {
                        showCustomAlertMessage('Error','Something went wrong', 'danger');
                    } 
                });
        });
    } catch (error: any) {
        console.log("~ error.response:", error)
        return error
    }
}
