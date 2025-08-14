import React,{ createContext,useState, useEffect,  } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [isAuthenticated,setIsAuthenticated] = useState(false);
    const [userType,setUserType] = useState(null);

    
    useEffect(()=>{
        const access = localStorage.getItem('access')
        const token = localStorage.getItem('token')
        const type = localStorage.getItem('userType');
        if(token&&type){
            setIsAuthenticated(true)
            setUserType(type)
            }
    },[])//mount doneminde çalışacak sonra yüzüne bile bakmayaacak

    const authContextValue = {
        isAuthenticated,
        userType,
        login: (accessToken, refreshToken, type) => {
            setIsAuthenticated(true);
            setUserType(type);
            localStorage.setItem('access_token', accessToken);
            localStorage.setItem('refresh_token', refreshToken);
            localStorage.setItem('user_type', type);
        },
        logout: () => {
            setIsAuthenticated(false);
            setUserType(null); // Doğru kullanım setUserType(null)
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user_type');
        }
    };
    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    )
}