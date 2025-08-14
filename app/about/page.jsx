"use client";
import React from "react";
import { easeIn, motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";
import Info from "@/components/Info";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Social from "@/components/Social";

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: easeIn },
      }}
      className="h-screen flex items-center"
    >
      <div className="container mx-auto px-0">
        <div className="flex flex-col xl:flex-row items-start gap-24 w-full h-[680px]">

          {/* Image & Animated Circle */}
          <div className="w-full xl:w-auto flex flex-col items-center">
            <div className="relative pt-14 max-w-[430px] w-full">
              <Image
                src="/assets/avatar.png"
                width={320}
                height={496}
                alt="Avatar"
                className="z-20 relative block w-full h-auto"
              />
              <motion.svg
                className="absolute inset-0 w-full h-full z-10"
                viewBox="0 0 100 100"
                preserveAspectRatio="xMidYMid meet"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="60"
                  fill="transparent"
                  stroke="rgb(96 165 250)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ strokeDasharray: "5 300" }}
                  animate={{
                    strokeDasharray: ["10 150", "15 100", "5 200"],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
              </motion.svg>
              <Social
                containerStyles="flex gap-4 z-40 w-max transform translate-x-[30px]"
                iconStyles="w-[48px] h-[48px] text-[25px] text-accent hover:text-accent-hover transition-all flex items-center justify-center rounded-full cursor-pointer"
              />
            </div>
          </div>

          {/* Text & ScrollArea */}
          <ScrollArea className="w-full xl:flex-1 h-[680px]">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <p>About Me</p>
              </div>
              <h2 className="h2 mb-6">
                <span className="text-accent">Knowledge</span> Matambura
              </h2>
              <p className="max-w-full mb-8">
                  I’m a graduate with growing expertise in software development
                and Systems Administration, building on a strong foundation in
                IT support and systems administration. My professional
                background includes supporting mission-critical systems and
                users across healthcare and public transport sectors.

                At Chinhoyi Provincial Hospital, I worked as an IT Assistant,
                where I provided frontline technical support, managed
                hardware/software installations, and maintained the Helpdesk
                system in a high-demand environment.

                I later served as a Business Support Analyst at Zimbabwe
                United Passenger Company (ZUPCO), offering first-level support
                for key business systems and resolving system issues to ensure
                service continuity.

                Currently, I’m deepening my skills through continuous learning
                and hands-on projects in Python, SQL, data visualization, and
                web development. I’m actively looking for opportunities to
                contribute to dynamic teams and make an impact through
                technology.
              </p>
              <div className="flex flex-col items-start gap-12">
                <Stats />
                <Testimonial />
                <Info />
                <Journey />
                <Skills />
              </div>
            </div>
          </ScrollArea>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
