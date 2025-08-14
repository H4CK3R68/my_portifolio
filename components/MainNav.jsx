import React from 'react'
import Logo from "./Logo"
import { MdFileDownload } from 'react-icons/md'
import NavLinks from './NavLinks'

const MainNav = () => {
  return (
    <nav className='flex flex-col items-center justfy-center py-16'>
      <div className='flex flex-col h-full items-center justify-between '>
        <Logo/>
         <NavLinks containerStyles="flex flex-col gap-6"/>
         <button className="btn btn-lg btn-accent mt-4 ml-12 ">
            <div className='flex items-center gap-3'>
              <span>Download CV</span>
              <MdFileDownload/>
             </div>
        </button>
      </div>
     
    </nav>
  )
}

export default MainNav
