"use client";
import { Authcontext } from "@/context/Auth";
import axios from "axios";

import { useRouter } from "next/navigation";
import  { useContext, useState } from "react";

export default function LoginPage() {
    const [email, setemail] =useState('')
    const [password, setPassword] = useState('')
 const { authdata, login } = useContext(Authcontext);

    console.log(authdata)

    const router = useRouter()
 
    const handleSubmit = async(e) => {
      e.preventDefault();
      
    
    };

  return (
    <main className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>eve.holt@reqres.in</h1>
        <h2 className="login-title">Login</h2>

        <label htmlFor="email">Email</label>
        <input type="email" value={email} onChange={(e)=>setemail(e.target.value)} id="email" placeholder="Enter your email" />

        <label htmlFor="password">Password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} id="password" placeholder="Enter your password" />

        <button type="submit">Sign In</button>
      </form>
    </main>
  );
}
