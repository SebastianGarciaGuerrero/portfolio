"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "../ui/ProjectCard";
import ProjectTag from "../ui/ProjectTag";
import { PROJECTS, PROJECT_FILTERS } from "@/app/data/projects";
import { SITE } from "@/app/data/site";
import { motion, useInView, AnimatePresence } from "framer-motion";

const ProjectSection = () => {
  const [tag, setTag] = useState("Todo");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = PROJECTS.filter((project) =>
    project.tag.includes(tag)
  );

  return (
    <section
      ref={ref}
      id="proyectos"
      className="py-20 px-4 md:px-8 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* ENCABEZADO */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tighter">
              Proyectos <span className="text-primary italic">Destacados</span>
            </h2>
            <p className="text-gray-500 max-w-md">
              Software en producción, herramientas con IA y proyectos
              personales. Filtra por categoría.
            </p>
          </div>

          {/* FILTROS */}
          <div className="flex flex-wrap gap-3 bg-white/5 p-2 rounded-2xl border border-white/10 h-fit">
            {PROJECT_FILTERS.map((t) => (
              <ProjectTag
                key={t}
                onClick={handleTagChange}
                name={t}
                isSelected={tag === t}
              />
            ))}
          </div>
        </div>

        {/* GRID DE PROYECTOS */}
        <motion.ul
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{
                  duration: 0.4,
                  delay: isInView ? index * 0.1 : 0,
                  ease: "easeOut",
                }}
              >
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  imgUrl={project.image}
                  icon={project.icon}
                  status={project.status}
                  gitUrl={project.gitUrl}
                  previewUrl={project.previewUrl}
                  tags={project.techs}
                  collaborative={project.collaborative}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* FOOTER DE SECCIÓN (Opcional) */}
        <div className="mt-20 text-center">
          <p className="text-gray-600 text-sm">
            ¿Quieres ver más? Explora mi{" "}
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              GitHub completo
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
