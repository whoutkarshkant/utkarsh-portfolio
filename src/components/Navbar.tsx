"use client";


import { useEffect, useState } from "react";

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
const [activeSection, setActiveSection] = useState("about");

const navItems = [
{ id: "about", label: "About" },
{ id: "experience", label: "Experience" },
{ id: "projects", label: "Projects" },
{ id: "contact", label: "Contact" },
];

useEffect(() => {
const observer = new IntersectionObserver(
(entries) => {
let maxRatio = 0;
let mostVisibleId = activeSection;

entries.forEach((entry) => {
if (entry.intersectionRatio > maxRatio) {
maxRatio = entry.intersectionRatio;
mostVisibleId = entry.target.id;
}
});

if (maxRatio > 0) {
setActiveSection(mostVisibleId);
}
},
{
root: null,
rootMargin: "0px 0px -50% 0px",
threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
}
);

navItems.forEach((item) => {
const element = document.getElementById(item.id);
if (element) {
observer.observe(element);
}
});

return () => {
observer.disconnect();
};
}, [activeSection]);

const getNavItemClassName = (id: string) =>
activeSection === id
? "text-white"
: "text-gray-300 hover:text-white transition";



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


<a
href="#hero"
className="
h-10
w-10
rounded-full
bg-white/10
hover:bg-white/20
transition
flex
items-center
justify-center
font-bold
text-sm
hover:text-blue-400
"
>
UK
</a>



{/* Desktop */}

<div
className="
hidden
md:flex
gap-8
"
>

{navItems.map((item) => (
<a
key={item.id}
href={`#${item.id}`}
className={getNavItemClassName(item.id)}
>
{item.label}
</a>
))}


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

{navItems.map((item) => (
<a
key={item.id}
className={`block ${getNavItemClassName(item.id)}`}
href={`#${item.id}`}
onClick={() => setOpen(false)}
>
{item.label}
</a>
))}


</div>

)

}



</nav>

)

}