"use client";
import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links =[
  {
    name:"home",
    path:"/",
  },
    {
    name:"about",
    path:"/about",
  },
    {
    name:"services",
    path:"/services",
  },
    {
    name:"work",
    path:"/work",
  },
    {
    name:"contact",
    path:"/contact",
  },
]

const NavLinks = ({containerStyles}) => {
  const pathname = usePathname();
  return (
    <ul className={containerStyles}>
      {links.map((links, index)=>{
        const isActive =pathname===links.path;
        const charLength = links.name.length;
        const lineWidth = charLength > 5 ? "after:w-[120%]":"after:w-[90%]";
        console.log(links);
        return (
            <Link href={links.path} key ={index} className={`relative text--lg uppercase text-white ${isActive && `after:content-[''] after:block after:absolute after:left-0 after-top-1/2 ${lineWidth} after:h-[4px] after:bg-accent after:-translate-y-1/2 after:z-0`
               }`}>
          {links.name}
          </Link>
        );
      })}
    </ul>
  );
};

export default NavLinks