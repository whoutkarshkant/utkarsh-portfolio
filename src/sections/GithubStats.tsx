"use client";


import {motion} from "framer-motion";



export default function GithubStats(){


return (

<section
className="
py-24
"
>


<div
className="
max-w-7xl
mx-auto
px-6
"
>


<h2
className="
text-4xl
font-bold
"
>

Developer Activity

</h2>



<div
className="
grid
md:grid-cols-2
gap-6
mt-10
"
>


<div
className="
border
border-white/10
rounded-2xl
p-6
bg-white/5
"
>


<h3
className="
text-xl
font-semibold
"
>

GitHub

</h3>


<p
className="
mt-3
text-gray-400
"
>

Open source contributions,
experiments and engineering projects.

</p>


<a
href="https://github.com/whoutkarshkant"
target="_blank"
rel="noopener noreferrer"
>

View GitHub →

</a>


</div>




<div
className="
border
border-white/10
rounded-2xl
p-6
bg-white/5
"
>


<h3
className="
text-xl
font-semibold
"
>

Engineering Focus

</h3>


<p
className="
mt-3
text-gray-400
"
>

Mobile architecture,
performance,
automation and scalable systems.

</p>


</div>



</div>


</div>


</section>

)

}