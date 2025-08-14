"use client";
import React from 'react'
import { easeIn, motion } from 'framer-motion'
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import {HiOutlinePhone, HiOutlineMail, HiOutlineMailOpen} from "react-icons/hi";
import { HiOutlineArrowLongRight, HiOutlineMapPin } from 'react-icons/hi2';
import { useRef , useState, useEffect} from 'react';
import emailjs from '@emailjs/browser';


const Contact = () => {
const formRef = useRef();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);

const sendEmail = (e) => {
  e.preventDefault();
  emailjs.sendForm(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    formRef.current,
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
  )
  .then(
    result => {
          setFormSubmitted(true);
        formRef.current.reset();
      },
      () => {
        setFormError(true);
      }
  );
};
useEffect(() => {
    if (formSubmitted || formError) {
      const timer = setTimeout(() => {
        setFormSubmitted(false);
        setFormError(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [formSubmitted, formError]);

  return (
       <motion.section
   initial={{ opacity:0}}
   animate={{
    opacity:1,
    transition:{delay:2.4, duration: 0.4, ease:easeIn},
   }}
   className='h-screen flex items-center py-24 xl-py-0'
   >
    <div className="container mx-auto w-full h-full flex flex-col items-center xl:justify-center xl:overflow-hidden scrollbar scroll-thumb-accent scrollbar-track-accent/5 overflow-y-scroll xl:overflow-y-visible " >
    <div className='w-full'>
      <div className='flex flex-col xl:flex-row gap-6' >
        <div className='flex-1 xl:w-[600px] flex flex-col gap-4 text-lg'> 
          <div>
            <h2 className="h2 mb-6">
                Get In <span className="text-accent">
                  Touch
                </span>
               </h2>
               <h3>Got a project in mind? Let’s make it happen.
</h3>
              <p className='max-w-[460px]'> 
               I’m always happy to chat—whether it’s a big idea, a quick question, or just to connect.
       </p>
           
          </div>
          <div className='flex flex-col gap-8 mb-6 xl:mb-0'  >
            <div className='flex items-center gap-6 text-lg'>
              <span className='text-accent'>
                <HiOutlinePhone className='text-2xl'/>
              </span>
              <span>+971 523 358 435</span>
            </div>
            <div className='flex items-center gap-6'>
              <span className='text-accent'>
                <HiOutlineMailOpen className='text-2xl'/>
              </span>
              <span>knowledgematambura68@outlook.com</span>
            </div>
            <div className='flex items-center gap-6'>
              <span className='text-accent'>
                <HiOutlineMapPin className='text-2xl'/>
              </span>
              <span>Dubai, UAE</span>
            </div>
          </div>
            </div>
        <div className='flex-1'>
          <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-6 items-start ">
            <div className='flex flex-col xl:flex-row gap-6 w-full  '>
              <div className='w-full'>
                <Label htmlFor="name">
                  Firstname <span className='text-accent'>*</span>
                   </Label>
                  <Input 
                  id="firstname"
                  name="firstname"
                  placeholder="First Name"
                  required
                  />
                 </div>
                <div className='w-full'>
                <Label htmlFor="name">
                  Lastname  <span className='text-accent'>*</span>
                    </Label>
                  <Input 
                  id="lastname"
                  name="lastName"
                  placeholder="Lastname"
                  required
                  />
              </div>  
            </div>
             <div className='w-full'>
                <Label htmlFor="name">
                  Email  <span className='text-accent'>*</span>
                    </Label>
                  <Input 
                  id="email"
                  name="email"
                  placeholder="youremail@outlook.com"
                  required
                  />
              </div>
              <div className='w-full'>
                <Label htmlFor="name">
                  i'm interested in  <span className='text-accent'>*</span>
                    </Label>
                 <Select name="service" required>
                    <SelectTrigger id='service' className="w-full !h1-2 bg-white/5 border-white/10 px-4">
                      <SelectValue placeholder="Choose here"/>
                    </SelectTrigger>
                    <SelectContent className="bg-black border-white/20">
                      <SelectItem value="webdev">Web Development</SelectItem>
                      <SelectItem value="uiux">UI & UX </SelectItem>
                      <SelectItem value="logo">Logo Design</SelectItem>
                    </SelectContent>

                 </Select>
              </div>
              <div className="w-full">
                <Label htmlFor="name">
                  i'm interested in  <span className='text-accent'>*</span>
                    </Label>
                    <Textarea id="message" name="message" placeholder="Write your message" className= "min-h-[200px] bg-white/5 border-white/10 focus-visible:border-accent focus-visible:ring-accent focus-visible:ring-[1px] resize-none p-4 selection:bg-accent placeholder:text-white/50]"/>
              </div>
              <button className="btn btn-lg btn-accent">
                <div className="flex items-center gap-3">
                  <span className="font-medium">Send Message</span>
                  <HiOutlineArrowLongRight className='text-xl'/>
                </div>
              </button>
          </form>
        </div>
      </div>
    </div>
  </div>
    
    </motion.section>
  )
}

export default Contact
