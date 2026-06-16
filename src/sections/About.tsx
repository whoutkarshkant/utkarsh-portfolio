"use client";


import {motion} from "framer-motion";
import {
  Layers,
  Zap,
  Brain
} from "lucide-react";


import {
  fadeIn,
  stagger
} from "@/utils/animations";



export default function About(){


return (

<section
id="about"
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

variants={stagger}
initial="hidden"
whileInView="show"
viewport={{
once:true
}}

>


<motion.h2

variants={fadeIn}

className="
text-4xl
font-bold
"

>

About Me

</motion.h2>



<motion.p

variants={fadeIn}

className="
mt-6
max-w-3xl
text-gray-400
text-lg
leading-relaxed
"

>


I am a React Native Engineer with experience
building enterprise-grade mobile applications.

I specialize in creating scalable architectures,
integrating APIs, optimizing performance,
and delivering production-ready mobile solutions.


</motion.p>





<div

className="
grid
md:grid-cols-3
gap-6
mt-12
"

>


<Card
icon={<Layers/>}
title="Scalable Apps"
text="Building maintainable architectures for large mobile products"
/>



<Card
icon={<Zap/>}
title="Performance"
text="Optimizing rendering, APIs and user experience"
/>



<Card
icon={<Brain/>}
title="AI Integration"
text="Implementing intelligent workflows and automation"
/>



</div>



</motion.div>


</div>


</section>

)

}




function Card({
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
border
border-white/10
rounded-2xl
p-6
bg-white/5
hover:bg-white/10
transition
"


>


<div
className="
text-blue-400
"
>

{icon}

</div>


<h3
className="
mt-4
text-xl
font-semibold
"
>

{title}

</h3>


<p
className="
mt-3
text-gray-400
"
>

{text}

</p>


</div>


)

}