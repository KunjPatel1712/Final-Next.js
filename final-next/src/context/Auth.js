"use client"

import { createContext, useState } from "react"

export const Authcontext= createContext()

const initialstate={
    isAuth:false,
    token: null

}

export  default function AuthProvider ({ children })
{  
    const [authdata, setauthdata] =useState(initialstate)
     
    const login=(token)=>{
        setauthdata({isAuth:true,token})
    }

    const logout=(token)=>{
        setauthdata({isAuth:false,token:null})
    }
  return (
    <Authcontext.Provider value={{authdata,login,logout}}>
      {children}
    </Authcontext.Provider>
  );
};