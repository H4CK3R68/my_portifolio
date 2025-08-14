import CountUp from "react-countup"

const Stats = () => {
  return (
    <div className="flex flex-col xl:flex-row xl:items-center gap-8 xl:gap-12">
      <div className="flex gap-4">
        <div className="text-5xl font-bold text-accent flex">
            <CountUp className="block w-[60px]" end={3} duration={5} delay={2}/>
            <div>+</div>
        </div>
        <span>Years <br/> Experience</span>
      </div>
       <div className="flex gap-4">
        <div className="text-5xl font-bold text-accent flex">
            <CountUp className="block w-[60px]" end={12} duration={5} delay={2}/>
            <div>+</div>
        </div>
        <span>Commitments</span>
      </div>
       <div className="flex gap-4">
        <div className="text-5xl font-bold text-accent flex">
            <CountUp className="block w-[60px]" end={7} duration={5} delay={2}/>
            <div>+</div>
        </div>
        <span>Technologies <br/> mastered</span>
      </div>
    
    </div>
  )
}

export default Stats
