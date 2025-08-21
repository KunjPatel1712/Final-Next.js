"use client"
import { Authcontext } from "@/context/Auth";
import { useContext } from "react";

function PrivatePage({children}){
      const {authdata} = useContext(Authcontext)
    
    if(!authdata.isAuth){
        return <h1>You are not authorized to view this page</h1>
    }
    return children
}

export default PrivatePage;