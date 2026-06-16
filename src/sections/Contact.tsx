"use client";


import {motion} from "framer-motion";

import {
Mail,
ArrowUpRight
} from "lucide-react";


import {
FaGithub,
FaLinkedin
} from "react-icons/fa";


import {
fadeIn,
stagger
} from "@/utils/animations";



export default function Contact(){


return (

<section
id="contact"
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

className="
border
border-white/10
rounded-3xl
p-10
bg-white/5
"

>


<motion.h2

variants={fadeIn}

className="
text-4xl
font-bold
"

>

Let's Build Something

</motion.h2>



<motion.p

variants={fadeIn}

className="
mt-5
max-w-2xl
text-gray-400
text-lg
"

>

I am always interested in building
scalable mobile products and solving
challenging engineering problems.

</motion.p>




<div

className="
flex
flex-wrap
gap-5
mt-10
"

>


<a
href="mailto:utkarshkantkhare@gmail.com"
>

<ContactButton
icon={<Mail/>}
text="Email"
/>

</a>


<a
href="https://github.com/whoutkarshkant"
target="_blank"
rel="noopener noreferrer"
>

<ContactButton
icon={<FaGithub/>}
text="GitHub"
/>

</a>



<a
href="https://linkedin.com/in/utkarsh-kant-khare"
target="_blank"
rel="noopener noreferrer"
>

<ContactButton
icon={<FaLinkedin/>}
text="LinkedIn"
/>

</a>


</div>



</motion.div>



</div>


</section>

)

}




function ContactButton({

icon,
text

}:{
icon:React.ReactNode,
text:string
}){


return (

<button

className="
flex
items-center
gap-3
px-5
py-3
rounded-full
border
border-white/20
hover:bg-white/10
transition
"

>


{icon}

{text}

<ArrowUpRight size={16}/>


</button>

)

}