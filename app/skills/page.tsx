"use client";

import { useRef } from "react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase-config";
import { motion } from "framer-motion";
import { FaReact, FaLaravel, FaHtml5, FaCss3Alt, FaJs, FaPhp } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiMysql } from "react-icons/si";

const skills = [
  { name: "React", icon: FaReact, color: "text-sky-500" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-black dark:text-white" },
  { name: "Laravel", icon: FaLaravel, color: "text-red-500" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-teal-400" },
  { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "PHP", icon: FaPhp, color: "text-indigo-500" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-600" },
];

export default function Skills() {

  return (
    <>
      {/* Skills grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.15 } },
        }}
      >
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center p-6 rounded-2xl shadow-md bg-gray-50 hover:shadow-lg transition-all duration-300 hover:scale-105"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <Icon className={`text-5xl mb-3 ${skill.color}`} />
              <p className="text-lg font-medium text-gray-700">{skill.name}</p>
            </motion.div>
          );
        })}
      </motion.div>

    </>
  );
}
