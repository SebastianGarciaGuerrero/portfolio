"use client";
import { motion } from "framer-motion";
import { FiMapPin } from "react-icons/fi";
import SectionHeading from "../ui/SectionHeading";
import { EXPERIENCE } from "@/app/data/experience";

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="py-20 px-4 md:px-8 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="// trayectoria" title="Experiencia" accent="Laboral" />

        <ol className="relative border-l-2 border-white/10 ml-2 space-y-10">
          {EXPERIENCE.map((job, index) => (
            <motion.li
              key={job.company}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative pl-8"
            >
              <span
                className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-background-dark ${
                  job.current
                    ? "bg-primary shadow-[0_0_12px_rgba(34,197,94,0.6)]"
                    : "bg-gray-600"
                }`}
              />
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-1 mb-1">
                <h3 className="text-xl font-bold text-white">{job.company}</h3>
                <span className="font-mono text-xs text-gray-500">{job.period}</span>
              </div>
              <p className="text-green-400 text-sm mb-1">{job.role}</p>
              <p className="flex items-center gap-1 text-xs text-gray-500 mb-4">
                <FiMapPin size={12} /> {job.location}
              </p>
              <ul className="space-y-2">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ExperienceSection;
