"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { ImQuotesLeft } from "react-icons/im";

const testimonials = [
 {
  message:"I had the pleasure of working with Knowledge Musona on several software development projects. They demonstrated exceptional full-stack development skills, consistently delivering high-quality code and collaborating effectively with our team. Their technical expertise, problem-solving abilities, and strong work ethic make them an invaluable asset to any organization. I highly recommend Knowledge Musona for any full-stack development role.",
  name:"Tawanda Mutasa"
 },
 {
  message:"Working with Knowledge on our startup’s custom CMS project was a game-changer. His communication was always clear and proactive, and his innovative thinking truly stood out—especially when he reworked a key content editing feature that made the platform far more intuitive. A smart, reliable, and forward-thinking developer.",
  name:"Kudakwashe Matambura"
 },
 {
  message: "Working with Knowledge on our content delivery platform was a real delight. His attention to detail and proactive communication kept the project on track and stress-free, while his creativity helped us rethink our entire user interface—making content editing smooth and intuitive for our team. A talented, dependable, and forward-thinking developer.",
  name: "Sir JT Dondo"
}


];

const Testimonial = () => (
  <Swiper
    modules={[Autoplay]}
    loop={false}
    autoplay={{ delay: 8000, disableOnInteraction: false }}
    className="w-full max-w-[490px] sm:max-w-[500px] bg-secondary rounded-lg"
    slidesPerView={1}
    spaceBetween={20}
    breakpoints={{
      640: {
        slidesPerView: 1,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
    }}
  >
    {testimonials.map((item, idx) => (
      <SwiperSlide key={idx}>
        <div className="flex px-8 gap-8">
          <ImQuotesLeft className="text-8xl text-accent hidden xl:flex" />
          <div className="flex flex-col gap-2">
            <p>{item.message}</p>
            <p className="self-end text-accent font-semibold">
              {item.name}
            </p>
          </div>
        </div>
      </SwiperSlide>
    ))}
  </Swiper>
);

export default Testimonial;
