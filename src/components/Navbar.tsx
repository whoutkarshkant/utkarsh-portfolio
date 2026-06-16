"use client";


import {useState} from "react";

import {
Menu,
X
} from "lucide-react";


import {
FaGithub,
FaLinkedin
} from "react-icons/fa";



export default function Navbar(){


const [open,setOpen] = useState(false);



return (

<nav
className="
fixed
top-0
w-full
z-50
backdrop-blur
bg-black/40
border-b
border-white/10
"
>


<div

className="
max-w-7xl
mx-auto
px-6
h-20
flex
items-center
justify-between
"

>


<h1
className="
font-bold
text-xl
"
>
UK
</h1>



{/* Desktop */}

<div
className="
hidden
md:flex
gap-8
text-gray-300
"
>


<a href="#about">
About
</a>

<a href="#experience">
Experience
</a>

<a href="#projects">
Projects
</a>

<a href="#contact">
Contact
</a>


</div>





<div
className="
hidden
md:flex
gap-5
"
>


<a

href="https://github.com/whoutkarshkant"

target="_blank"

rel="noopener noreferrer"

className="hover:text-blue-400 transition"

>

<FaGithub size={22}/>

</a>



<a

href="https://www.linkedin.com/in/utkarsh-kant-khare/"

target="_blank"

rel="noopener noreferrer"

className="hover:text-blue-400 transition"

>

<FaLinkedin size={22}/>

</a>


</div>





{/* Mobile button */}


<button

className="
md:hidden
"

onClick={()=>setOpen(!open)}

>


{
open ?

<X/>

:

<Menu/>

}


</button>



</div>





{/* Mobile menu */}


{
open && (

<div

className="
md:hidden
px-6
pb-6
space-y-4
bg-black
"

>


<a
className="block"
href="#about"
onClick={()=>setOpen(false)}
>
About
</a>


<a
className="block"
href="#projects"
onClick={()=>setOpen(false)}
>
Projects
</a>


<a
className="block"
href="#contact"
onClick={()=>setOpen(false)}
>
Contact
</a>


</div>

)

}



</nav>

)

}