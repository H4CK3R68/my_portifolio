import React from 'react'
import Logo from "./Logo"
import Social from "./Social"
import {CiMenuFries} from "react-icons/ci"
import { MdFileDownload } from 'react-icons/md'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,SheetTrigger
} from "@/components/ui/sheet"
import NavLinks from './NavLinks'

const Header = () => {
  return (
    <header className=' fixed 2xl:hidden absolute z-40 left-0 top-0 right-0'>
    <div className='container mx-auto px-[15px]'>
      <div className=' flex items-center justify-between py-6'>
        {/*logo */}
        <Logo/>
        {/**nav mobile sheet comoponent */}
<Sheet >
  <SheetTrigger className="cursor-pointer text-[30px] text-white">
    <CiMenuFries/>
  </SheetTrigger>
  <SheetContent className="bg-primary border-0 flex flex-col justify-between items-center pt-10 pb-20" side="left">
    <SheetHeader>
      <SheetTitle>
        <Logo/>
        <SheetDescription className="sr-only">
          Navigation Menu
        </SheetDescription>
      </SheetTitle>
    </SheetHeader>
    <NavLinks containerStyles="flex flex-col gap-8 max-w-[100px]"/>
    <div>
       <button className="btn btn-lg btn-accent mt-4">
                  <div className='flex items-center gap-3'>
                  <span>Download CV</span>
                  <MdFileDownload/>
                  </div>
                </button>
                <Social containerStyles="flex gap-4" iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[40px] h-[40px] text-[20px] flex items-center justify-center rounded-full cursor-pointer mt-8"/>
    </div>
  </SheetContent>
</Sheet>
      </div>
    </div>
    </header>

  )
}


export default Header
