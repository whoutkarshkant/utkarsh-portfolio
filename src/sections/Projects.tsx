"use client";

import { motion } from "framer-motion";
import {
ExternalLink,
CheckCircle2,
TrendingUp,
} from "lucide-react";

import { projects } from "@/data/projects";

import {
fadeIn,
stagger,
} from "@/utils/animations";

export default function Projects() {
return ( <section
   id="projects"
   className="py-32"
 > <div
     className="
     max-w-7xl
     mx-auto
     px-6
   "
   >
<motion.div
initial="hidden"
whileInView="show"
viewport={{ once: true }}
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
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={fadeIn}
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
              {project.challenge}
            </p>

            <div
              className="
              flex
              flex-wrap
              gap-2
              mt-5
            "
            >
              {project.tech?.map((item) => (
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
              ))}
            </div>

            <ul
              className="
              mt-6
              space-y-3
            "
            >
              {project.solution?.map((item) => (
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
                    className="text-blue-400 mt-1"
                  />

                  {item}
                </li>
              ))}
            </ul>

            <div
              className="
              mt-6
              border-t
              border-white/10
              pt-4
            "
            >
              <div
                className="
                flex
                items-center
                gap-2
                text-blue-400
                text-sm
                font-medium
              "
              >
                <TrendingUp size={16} />
                Impact
              </div>

              <p
                className="
                mt-2
                text-sm
                text-gray-400
              "
              >
                {project.impact}
              </p>
            </div>

            {project.storeApps?.length ? (
              <div
                className="
                mt-5
                border-t
                border-white/10
                pt-4
                space-y-3
              "
              >
                <p
                  className="
                  text-xs
                  uppercase
                  tracking-wide
                  text-gray-400
                "
                >
                  Live Apps
                </p>

                {project.storeApps.map((app) => (
                  <div key={app.name} className="space-y-2">
                    <p className="text-sm text-gray-200">{app.name}</p>

                    <div className="flex flex-wrap gap-2">
                      {app.playStoreUrl ? (
                        <a
                          href={app.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                          text-xs
                          px-3
                          py-1
                          rounded-full
                          border
                          border-white/15
                          text-green-300
                          hover:bg-white/10
                          transition
                        "
                        >
                          Play Store
                        </a>
                      ) : (
                        <span
                          className="
                          text-xs
                          px-3
                          py-1
                          rounded-full
                          border
                          border-white/10
                          text-gray-500
                        "
                        >
                          Play Store Coming soon
                        </span>
                      )}

                      {app.appStoreUrl ? (
                        <a
                          href={app.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="
                          text-xs
                          px-3
                          py-1
                          rounded-full
                          border
                          border-white/15
                          text-sky-300
                          hover:bg-white/10
                          transition
                        "
                        >
                          App Store
                        </a>
                      ) : (
                        <span
                          className="
                          text-xs
                          px-3
                          py-1
                          rounded-full
                          border
                          border-white/10
                          text-gray-500
                        "
                        >
                          App Store Coming soon
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            <a
              href="#case-studies"
              className="
              mt-6
              flex
              items-center
              gap-2
              text-blue-400
            "
            >
              View Related Case Study

              <ExternalLink size={16} />
            </a>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
</section>


);
}
