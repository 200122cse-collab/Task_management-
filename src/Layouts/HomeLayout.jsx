import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Page/Shared/Navbar'
import Footer from '../Page/Shared/Footer'
function RootLayout() {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    )
}

export default RootLayout