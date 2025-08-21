"use client"
import { Authcontext } from '@/context/Auth';
import Link from 'next/link';
import React, { useContext, useState } from 'react';

const Navbar = () => {
        const {logout} = useContext(Authcontext)
          const [open, setOpen] = useState(false);


  return (
    <nav className="navbar">
      <div className="logo">amacon</div>
      <div className="toggle" onClick={() => setOpen(!open)}>☰</div>
      <div className={`links ${open ? "active" : ""}`}>
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/product">Product</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/login"><button style={{backgroundColor:"white", color:"black"}}>Login</button></Link>
        <button onClick={logout} style={{backgroundColor:"white", color:"black"}}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
