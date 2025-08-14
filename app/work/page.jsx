"use client"

import React from "react"
import { easeIn, motion } from "framer-motion"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"
import "swiper/css"
import "swiper/css/pagination"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import Image from "next/image"
import { MdArrowOutward } from "react-icons/md"
import Link from "next/link"
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    id: 1,
    category: "frontend",
    title: "JenaWave Landing Page",
    description: "React + Tailwind Landing Page",
    image: "/assets/work/thumb1.png",
    link: "",
    github: "",
    tech: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: 2,
    category: "frontend",
    title: "Personal Portfolio Page",
    description: "Next.js Portfolio",
    image: "/assets/work/thumb2.png",
    link: "",
    github: "",
    tech: ["Next.js", "Tailwind CSS", "Shadcn UI", "Framer Motion"],
  },
  {
    id: 3,
    category: "fullstack",
    title: "AuthBoard Dashboard",
    description: "MERN app with authentication",
    image: "/assets/work/thumb3.png",
    link: "",
    github: "",
    tech: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    id: 4,
    category: "fullstack",
    title: "ChatSync Platform",
    description: "Real‑time MERN app with chat functionality",
    image: "/assets/work/thumb4.png",
    link: "",
    github: "",
    tech: ["MERN", "Socket.IO", "Redux"],
  },
  {
    id: 5,
    category: "uiux",
    title: "FlowMobile App Design",
    description: "Mobile‑first Figma design",
    image: "/assets/work/thumb4.png",
    link: "",
    github: "",
    tech: ["Figma", "Adobe XD"],
  },
  {
    id: 6,
    category: "uiux",
    title: "ShopEase Dashboard Redesign",
    description: "Redesign of e‑commerce dashboard",
    image: "/assets/work/thumb4.png",
    link: "",
    github: "",
    tech: ["Figma", "Framer", "Whimsical"],
  },
  {
    id: 7,
    category: "branding",
    title: "Brewhaus Brand Identity",
    description: "A bold and earthy visual identity for a modern coffee brand",
    image: "/assets/work/thumb3.png",
    link: "",
    github: "",
    tech: ["Figma", "Framer", "Whimsical"],
  },
  {
    id: 8,
    category: "branding",
    title: "LunaSkin Luxury Branding",
    description: "Elegant branding for a premium skincare product line",
    image: "/assets/work/thumb3.png",
    link: "",
    github: "",
    tech: ["Illustrator", "Photoshop", "Figma"],
  },
]

const categories = ["frontend", "fullstack", "uiux", "branding", "backend"]

export default function Work() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: easeIn },
      }}
      className="min-h-screen flex items-center py-24 xl:py-0"
    >
      <div className="container mx-auto w-full h-full flex flex-col justify-center">
        <h2 className="h2 mb-16 xl:mb-12 max-w-[600px]">
          My Latest <span className="text-accent">Work</span>
        </h2>

        <Tabs defaultValue="frontend" className="w-full flex flex-col gap-6 xl:gap-12">
          <TabsList className="flex flex-wrap justify-center gap-4 h-full mb-4 xl:mb-0">
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="capitalize border border-white/10 data-[state=active]:bg-accent data-[state=active]:border-accent h-[48px] px-6 rounded-full cursor-pointer"
              >
                {category === "uiux" ? "UI UX Design" : category}
              </TabsTrigger>
            ))}
          </TabsList>
            <div className="h-[400px] scrollbar scrollbar-thumb-accent scrollbar-track-accent/5 overflow-y-scroll xl:overflow-y-visible">
          {categories.map((category) => (
            <TabsContent key={category} value={category}>
              <Swiper modules={[Pagination]} pagination={{ clickable: true }}>
                {projects
                  .filter((proj) => proj.category === category)
                  .map((project) => (
  <SwiperSlide key={project.id} className="overflow-hidden">
  <div className="flex flex-col md:flex-row gap-6 xl:gap-12">
    {/* 🖼 Image Column */}
    <div className="relative w-full h-[200px] md:h-[300px] xl:h-[400px] bg-pink/50 rounded-lg overflow order-none xl:order-none">
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(min-width:768px) 33vw, 100vw"
        className="object-cover"
      />
    </div>

    {/* 📄 Text Column */}
    <div className="flex flex-col justify-between w-full md:w-2/3 ">
      <div >
        <h3 className="h3 mt-4">{project.title}</h3>
        <p className="mt-2 mb-0 text-sm text-gray-300">
          {project.description}
        </p>
        <p className="mt-2">Technologies Used </p>
     
      <ul className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <li
            key={tech}
            className="bg-[#a883ff]/13 h-[28px] px-[14px] rounded-full text-xs  mt-4"
          >
            {tech}
          </li>
        ))}
      </ul>
       </div>
       <div> 
        <Link href={project.link}>
        <button className="btn btn-sm btn-accent flex gap-2 mt-4">
          <MdArrowOutward className="text-xl"/>
          <span> Live Project</span>
          </button></Link>
          <Link href={project.link}>
        <button className="btn btn-sm btn-white flex gap-2 mt-4">
          <FaGithub className="text-xl"/>
          <span> Github Repository</span>
          </button></Link>  
       </div>
    </div>
  </div>
</SwiperSlide>

                  ))}
              </Swiper>
            </TabsContent>
          ))}
          </div>
        </Tabs>
      </div>
    </motion.section>
  )
}
