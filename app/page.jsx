"use client";

import { easeIn, motion } from 'framer-motion';
import Jena from '@/components/Jena';
import Image from 'next/image';
import { MdArrowOutward, MdFileDownload } from "react-icons/md";
import { HiOutlinePhone, HiOutlineMail } from "react-icons/hi";
import avatarImg from "@/public/assets/avatar.png";
import React from 'react';
import { TypeAnimation } from 'react-type-animation';
import Social from '@/components/Social';
import Pattern from '@/components/Pattern';

const Home = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.5, duration: 0.4, ease: easeIn },
      }}
      className="h-screen flex items-center"
    >
      <Pattern />
      <div className="flex flex-col xl:flex-row items-center justify-between w-full px-4">
        <div className="w-full xl:w-[550px] flex flex-col items-center xl:items-start text-center xl:text-left">
          <h1 className="h1 flex-1 mb-[28px]">
            Hi! I am Knowledge WekwaMatambura,<br />
            <TypeAnimation
              sequence={["Software Developer", 2000, " Systems Administrator", 2000]}
              wrapper="span"
              speed={40}
              className="text-accent"
              repeat={Infinity}
              cursor={false}
            />
          </h1>
          <p className="max-w-[500px]">
            I am a qualified Software Developer with 3+ years of experience, most recently as a Business Support Analyst. My area of expertise is software development.
          </p>
          
          {/* Button Container */}
          <div className="flex items-center gap-4 mt-4">
            <a href='/contact' className="btn btn-md text-[18px] btn-accent ">
              <div className="flex items-center gap-3">
                <span>Let’s Talk</span>
                <MdArrowOutward />
              </div>
            </a>

           <a
      href="/assets/Knowledge_Matambura_CV.pdf"
  download
  className="btn btn-md btn-accent block 2xl:invisible text-[18px]"
>
  <div className="flex items-center gap-3">
    <span>Download CV</span>
    <MdFileDownload />
  </div>
</a>

          </div>

          <div className="flex flex-col xl:flex-row xl:items-center gap-4 xl:gap-8 mt-4 xl:mb-0 mb-4">
            <div className="flex items-center gap-4 text-lg">
              <HiOutlineMail className="text-xl text-accent" />
              <span>knowledgematambura68@outlook.com</span>
            </div>
            <div className="flex items-center gap-4 text-lg">
              <HiOutlinePhone className="text-xl text-accent" />
              <span>+971 523 358 435</span>
            </div>
          </div>

          <Social
            containerStyles="flex xl:flex 2xl:flex 2xl:flex-col gap-6 2xl:absolute 2xl:top-1/2 2xl:right-9 2xl:-translate-y-1/2"
            iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[48px] h-[48px] text-[22px] flex items-center justify-center rounded-full cursor-pointer"
          />
        </div>

       <div className="order-first xl:order-none flex justify-center mt-8 xl:mt-0 relative z-20">
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 2, duration: 0.4, ease: "easeIn" }}
  >
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.4, ease: "easeInOut" }}
      className="
        relative
        w-64 h-68            /* small screens: 16rem */
        md:w-96 md:h-96      /* medium screens: 24rem */
        xl:w-[498px] xl:h-[498px] /* large: same as your SVG circle */
        rounded-full
        
        mix-blend-lighten
      "
    >
      <Image
        src={avatarImg}
        alt="Avatar"
        fill={true}
        style={{ objectFit: "cover" }}
        priority
      />

      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 506 506"
        fill="transparent"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.circle
          cx="253"
          cy="253"
          r="252"
          stroke="rgb(96 165 250)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ strokeDasharray: "24 10 0 0" }}
          animate={{
            strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"],
            rotate: [120, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </motion.svg>
    </motion.div>
  </motion.div>
</div>
      </div>
    </motion.section>
  );
};

export default Home;
