import React, { useState, useEffect } from "react";

let data: any[] = []
export const UserContext = React.createContext(data);
export const UserProvider = (props:any) => {
    const [userData, setUserData] = useState(null)
    const [productData, setProductData] = useState({});
    const [isGuest, setIsGuest] = useState(false);

    const configData: any = {
        userData,
        setUserData,
        productData,
        setProductData,
        setIsGuest,
        isGuest,
    };
    return <UserContext.Provider value={configData}>{props.children}</UserContext.Provider>;
}