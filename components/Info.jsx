import {
  HiOutlineMail,
  HiOutLinePhone,
  HiOutlineUser,
  HiOutlineLocationMarker,
  HiOutlinePhone
} from "react-icons/hi"



const Info = () => {
  return (
    <div className="flex flex-col gap-6 md:gap-10" >
        <div className="flex flex-col md:flex-row gap-4">
            <div className="w-[280px] flex items-start gap-4" >
                <HiOutlineUser className="text-2xl mt-1 text-accent"/>
              <div>
                <p className="text-lg"> Date of Birth</p>
                <p>10 October 1999</p>
              </div>
           </div>
           <div className="w-[335px] flex items-start gap-4" >
                <HiOutlineMail className="text-2xl mt-1 text-accent"/>
              <div className="">
                <p className="text-lg"> Email Adress</p>
                <p>knowledgematambura68@outlook.com</p>
              </div>
           </div>
        </div>
         <div className="flex flex-col md:flex-row gap-4">
            <div className="w-[280px] flex items-start gap-4" >
                <HiOutlinePhone className="text-2xl mt-1 text-accent"/>
              <div>
                <p className="text-lg"> Phone   </p>
                <p>+971 523 358 435</p>
              </div>
           </div>
           <div className="w-[335px] flex items-start gap-4" >
                <HiOutlineLocationMarker className="text-2xl mt-1 text-accent"/>
              <div>
                <p className="text-lg"> Location</p>
                <p>Dubai, UAE</p>
              </div>
           </div>
        </div>
    </div>
  )
}

export default Info
