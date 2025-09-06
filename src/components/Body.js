import React from 'react'
import Sidebar from './Sidebar'
import MainConatiner from './MainConatiner'

import { Outlet } from 'react-router-dom'
const Body = () => {
  return (
    <div className='flex'>
        <Sidebar />
        {/* <MainConatiner/> */}
        <Outlet/>
    </div>
  )
}

export default Body