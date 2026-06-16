"use client";


import {motion} from "framer-motion";
import {
  BriefcaseBusiness,
  CheckCircle2
} from "lucide-react";


import {
  fadeIn,
  stagger
} from "@/utils/animations";



export default function Experience(){


const points = [
"Developed enterprise-grade React Native applications",
"Built reusable components and scalable mobile architecture",
"Integrated REST APIs, Firebase services and third-party SDKs",
"Worked with Android/iOS native capabilities",
"Implemented AI-powered mobile workflows",
"Managed application releases and production deployments"
];


return (

<section
className="
py-32
"
id="experience"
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

Experience

</motion.h2>





<div
className="
mt-12
relative
border-l
border-white/20
pl-8
"

>


<motion.div

variants={fadeIn}

className="
relative
"

>


<div
className="
absolute
-left-[43px]
top-1
bg-blue-500
rounded-full
p-2
"

>

<BriefcaseBusiness size={18}/>

</div>




<div
className="
border
border-white/10
rounded-2xl
p-8
bg-white/5
"

>


<div
className="
flex
justify-between
flex-wrap
gap-3
"

>


<div>

<h3
className="
text-2xl
font-semibold
"
>

React Native Engineer

</h3>


<p
className="
text-blue-400
mt-1
"
>

Capgemini

</p>

</div>



<span
className="
text-gray-400
"
>

2022 - Present

</span>


</div>





<ul
className="
mt-6
space-y-4
"
>


{
points.map((item,index)=>(


<li
key={index}
className="
flex
gap-3
text-gray-300
"
>

<CheckCircle2
size={18}
className="text-blue-400 mt-1"
/>

{item}

</li>


))
}



</ul>


</div>


</motion.div>


</div>


</motion.div>


</div>


</section>

)

}