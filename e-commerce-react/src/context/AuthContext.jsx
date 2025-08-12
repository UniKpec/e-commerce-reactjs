import React,{ createContext,useState, useEffect,  } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [isAuthenticated,setIsAuthenticated] = useState(false);
    const [userType,setUserType] = useState(null);

    
    useEffect(()=>{ 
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
        login: (token, type) =>{
            setIsAuthenticated(true)
            setUserType(type);
            localStorage.setItem('token',token)
            localStorage.setItemItem('userType',userType)
        },
        logout: () => {
            setIsAuthenticated(false),
            userType(null)
            localStorage.removeItem('token')
            localStorage.removeItem('userType')
        }
    }
    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    )
}