"use client";


import {motion} from "framer-motion";
import {
  Smartphone,
  Database,
  Settings,
  Brain,
  Code2
} from "lucide-react";


import {
  fadeIn,
  stagger
} from "@/utils/animations";



const skillGroups = [

{
title:"Mobile Development",
icon:<Smartphone/>,
skills:[
"React Native",
"TypeScript",
"JavaScript",
"Android",
"iOS",
"Expo"
]
},


{
title:"State & Data",
icon:<Database/>,
skills:[
"Redux Toolkit",
"React Query",
"Context API",
"REST APIs",
"GraphQL",
"Firebase"
]
},


{
title:"DevOps",
icon:<Settings/>,
skills:[
"Fastlane",
"Bitrise",
"CI/CD",
"Git",
"App Deployment"
]
},


{
title:"AI & Advanced",
icon:<Brain/>,
skills:[
"OpenAI API",
"Image Processing",
"Face Detection",
"OCR"
]
}

];



export default function Skills(){


return (

<section
id="skills"
className="
py-32
"
>


<div
className="
max-w-7xl
mx-auto
px-6
"
>


<motion.div

initial="hidden"
whileInView="show"
viewport={{
once:true
}}

variants={stagger}

>


<motion.h2

variants={fadeIn}

className="
text-4xl
font-bold
"

>

Skills

</motion.h2>





<div

className="
grid
md:grid-cols-2
gap-8
mt-12
"

>


{
skillGroups.map((group)=>(


<motion.div

variants={fadeIn}

key={group.title}

className="
border
border-white/10
rounded-2xl
p-8
bg-white/5
hover:bg-white/10
transition
"

>


<div
className="
flex
gap-3
items-center
"

>


<div
className="
text-blue-400
"
>

{group.icon}

</div>


<h3
className="
text-xl
font-semibold
"
>

{group.title}

</h3>


</div>





<div
className="
flex
flex-wrap
gap-3
mt-6
"
>


{
group.skills.map(skill=>(


<span

key={skill}

className="
px-4
py-2
rounded-full
bg-white/10
text-sm
text-gray-300
"

>

{skill}

</span>


))
}



</div>



</motion.div>


))

}



</div>



</motion.div>


</div>


</section>

)

}