import React, { useState } from "react";
import { HiMiniCodeBracket } from "react-icons/hi2";
import { FaEye } from "react-icons/fa";
import { FiUsers, FiCheckCircle } from "react-icons/fi";
import { getIcon } from "./icons";
import Link from "next/link";

const ProjectCard = ({
  imgUrl,
  title,
  description,
  gitUrl,
  previewUrl,
  tags = ["React", "Tailwind"],
  collaborative = false,
  status,
  icon,
}) => {
  const FallbackIcon = getIcon(icon);
  const [expanded, setExpanded] = useState(false);
  const hasDemo = Boolean(previewUrl);
  const hasCode = Boolean(gitUrl);

  return (
    <div className="group bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl">
      {/* CONTENEDOR DE IMAGEN */}
      <div className="relative h-52 md:h-64 overflow-hidden">
        {imgUrl ? (
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url(${imgUrl})` }}
          />
        ) : (
          /* Portada sin captura: grilla + ícono */
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-green-950 via-[#0f0f0f] to-cyan-950 transition-transform duration-700 group-hover:scale-110">
            <div className="absolute inset-0 bg-grid opacity-60" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-green-400 shadow-[0_0_40px_rgba(34,197,94,0.25)]">
              <FallbackIcon size={36} />
            </div>
          </div>
        )}

        {/* Insignias */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-2">
          {status === "produccion" && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-green-500/50 text-[10px] font-bold uppercase tracking-widest text-green-400 shadow-lg">
              <FiCheckCircle size={12} />
              En producción
            </span>
          )}
          {collaborative && (
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-widest text-green-400">
              <FiUsers size={12} />
              Colaborativo
            </span>
          )}
        </div>

        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
          {hasCode && (
            <Link
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-12 w-12 rounded-full bg-white/10 border border-white/20 text-white hover:bg-green-600 hover:border-primary transition-all duration-300"
              title="Ver Código"
            >
              <HiMiniCodeBracket size={24} />
            </Link>
          )}
          {hasDemo && (
            <Link
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-12 w-12 rounded-full bg-white/10 border border-white/20 text-white hover:bg-green-600 hover:border-primary transition-all duration-300"
              title="Ver Demo"
            >
              <FaEye size={22} />
            </Link>
          )}
        </div>
      </div>

      {/* CONTENIDO DE TEXTO */}
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-primary/10 text-green-400 border border-primary/20 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
          {title}
        </h3>

        {/* Descripción con toggle */}
        <div className="relative">
          <p className={`text-gray-400 text-sm leading-relaxed transition-all duration-300 ${expanded ? '' : 'line-clamp-2'}`}>
            {description}
          </p>
          <button
            onClick={() => setExpanded(p => !p)}
            className="mt-1 text-xs font-bold text-green-400 hover:text-green-300 transition-colors"
          >
            {expanded ? 'Ver menos ↑' : 'Ver más ↓'}
          </button>
        </div>

        {(hasDemo || hasCode) && (
        <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
          <Link
            href={hasDemo ? previewUrl : gitUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-white uppercase tracking-tighter hover:underline flex items-center gap-1"
          >
            {hasDemo ? "Ver proyecto" : "Ver repositorio"} <span>→</span>
          </Link>
        </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
