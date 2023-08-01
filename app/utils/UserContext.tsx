import React, { useState, useEffect } from "react";

let data: any[] = []
export const UserContext = React.createContext(data);
export const UserProvider = (props:any) => {
    const [userData, setUserData] = useState([])
    const [productData, setProductData] = useState({});

    const configData: any = {
        userData,
        setUserData,
        productData,
        setProductData
    };
    return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
}