import {
    BiLogoFacebook,
    BiLogoInstagramAlt,
     BiLogoGithub,
    BiLogoLinkedin,
    BiLogoGit
} from "react-icons/bi";

const social=[
    {
        icon:<BiLogoFacebook/>,
        path:"https://www.facebook.com/knowledge.matambura?mibextid=ZbWKwL",
    },
       {
        icon:<BiLogoInstagramAlt/>,
        path:"https://www.instagram.com/cullestkid_official",
    },
       {
        icon:< BiLogoGithub/>,
        path:"",
    },
       {
        icon:<BiLogoLinkedin/>,
        path:"https://www.linkedin.com/in/knowledge-matambura",
    },
]

const Social = ( {containerStyles, iconStyles}) => {
  return (
    <div>
      <div className={containerStyles}>
        {social.map((item, index)=>{
            return(
               <a key={index} href={item.path} target="_blank" rel="noopener noreferrer" className={iconStyles}>
    {item.icon}
  </a>
            )
        })}
      </div>
    </div> 
  )
}

export default Social
