"use client";


import {motion} from "framer-motion";
import {
ExternalLink,
CheckCircle2
} from "lucide-react";


import {
projects
} from "@/data/projects";


import {
fadeIn,
stagger
} from "@/utils/animations";



export default function Projects(){


return (

<section
id="projects"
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

Projects

</motion.h2>




<div

className="
grid
md:grid-cols-3
gap-8
mt-12
"

>


{
projects.map(project=>(


<motion.div

variants={fadeIn}

key={project.title}

className="
border
border-white/10
rounded-2xl
p-7
bg-white/5
hover:-translate-y-2
transition
"

>


<h3
className="
text-xl
font-semibold
"
>

{project.title}

</h3>




<p
className="
mt-4
text-gray-400
"
>

{project.description}

</p>




<div
className="
flex
flex-wrap
gap-2
mt-5
"
>


{
project.tech.map(item=>(


<span

key={item}

className="
text-xs
px-3
py-1
rounded-full
bg-blue-500/20
text-blue-300
"

>

{item}

</span>


))

}


</div>





<ul
className="
mt-6
space-y-3
"

>


{
project.highlights.map(item=>(


<li

key={item}

className="
flex
gap-2
text-sm
text-gray-300
"

>


<CheckCircle2
size={16}
className="text-blue-400"
/>

{item}


</li>


))

}


</ul>




<button

className="
mt-6
flex
items-center
gap-2
text-blue-400
"

>

View Details

<ExternalLink size={16}/>

</button>



</motion.div>


))

}



</div>



</motion.div>


</div>


</section>

)

}