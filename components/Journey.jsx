import { Presentation } from "lucide-react"

const journey=[
    {
        years:" November 2024-Present",
        role:" Warehouse Helper",
        institution: "Savola Group(Bayara), Dubai UAE"
    },
    {
        years:" February 2019 - December 2022",
        role:" 🎓 Bachelor’s Degree in Information Technology ",
        institution: "Chinhoyi University of Technology, Zimbabwe"
    },
    {
        years:" February 2021-November 2023",
        role:" Sales Representative",
        institution: "Makoro Bricks Enterprises"
    },
    {
        years:" December 2021- March 2022",
        role:" Ticket Office Clerk",
        institution: "Zimbabwe United Passenger Company, Zimbabwe"
    },{
        years:"February 2021- November 2021 ",
        role:" Junior Software Developer",
        institution: "Chinhoyi Provincial Hospital"
    },
]

const Journey = () => {
  return (
    <div className="flex flex-col"> 
      <h2 className="h2 mb-8">
        Education & <span className="text-accent">Experience</span>
      </h2>
      {
        journey.map((item, index)=>{
            const {institution,role,years}=item;
            return <div key={index} className="flex items-center gap-12 w-full">
                <div className="flex flex-col w-max justify-center items-center">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <div className="w-[1px] h-[180px] bg-white/10"></div>
                </div>
                <div className="max-w-[500px]">
                    <p className="mb-6 text-lg text-white/50 ">{years}</p>
                    <h4 className="h4 mb-2">{role}</h4>
                    <p className="text-lg text-white/50">{institution}</p>
                </div>
            </div>
        })
      }
    </div>
  )
}

export default Journey
