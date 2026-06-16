"use client";


import {motion} from "framer-motion";
import {
  AlertTriangle,
  Wrench,
  TrendingUp
} from "lucide-react";


import {
fadeIn,
stagger
} from "@/utils/animations";



const cases = [

{
title:"Offline First Mobile Architecture",

problem:
"Field users often worked in areas with unstable internet connectivity.",

solution:
"Implemented local data handling, synchronization flows and reliable API retry mechanisms.",

impact:
"Improved reliability of daily operations and reduced failed submissions."

},


{
title:"React Native Performance Optimization",

problem:
"Complex screens caused slow rendering and poor user experience.",

solution:
"Optimized component rendering, list performance and application structure.",

impact:
"Improved responsiveness and smoother navigation."

},


{
title:"Mobile Release Automation",

problem:
"Manual release processes were time-consuming and error-prone.",

solution:
"Created automated CI/CD workflows using mobile deployment tools.",

impact:
"Faster and more consistent application releases."

}

];



export default function CaseStudies(){


return (

<section
className="
py-32
"
id="case-studies"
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

Engineering Case Studies

</motion.h2>




<div

className="
mt-12
space-y-8
"

>


{
cases.map(item=>(


<motion.div

variants={fadeIn}

key={item.title}

className="
border
border-white/10
rounded-2xl
p-8
bg-white/5
"

>


<h3

className="
text-2xl
font-semibold
"

>

{item.title}

</h3>





<div
className="
grid
md:grid-cols-3
gap-6
mt-8
"

>



<CaseCard
icon={<AlertTriangle/>}
title="Problem"
text={item.problem}
/>



<CaseCard
icon={<Wrench/>}
title="Solution"
text={item.solution}
/>



<CaseCard
icon={<TrendingUp/>}
title="Impact"
text={item.impact}
/>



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




function CaseCard({

icon,
title,
text

}:{
icon:React.ReactNode,
title:string,
text:string
}){


return (

<div
className="
bg-black/30
rounded-xl
p-5
"
>


<div
className="
text-blue-400
"
>

{icon}

</div>


<h4
className="
mt-3
font-semibold
"
>

{title}

</h4>


<p
className="
mt-2
text-sm
text-gray-400
"
>

{text}

</p>


</div>

)

}