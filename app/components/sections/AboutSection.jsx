"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "../ui/TabButton";
import { FiExternalLink, FiCode, FiBookOpen, FiAward, FiZap } from "react-icons/fi";
import { SKILL_GROUPS, EDUCATION, CERTIFICATES } from "@/app/data/skills";

const SkillsTab = () => (
  <div className="space-y-5">
    {SKILL_GROUPS.map((group) => (
      <div key={group.title}>
        <h4
          className={`mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
            group.highlight ? "text-green-400" : "text-gray-500"
          }`}
        >
          {group.highlight && <FiZap />} {group.title}
        </h4>
        <div className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                group.highlight
                  ? "border-primary/30 bg-primary/10 text-green-300 hover:border-primary"
                  : "border-white/10 bg-white/5 text-gray-300 hover:border-primary/50"
              }`}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
);

const EducationTab = () => (
  <div className="space-y-6 border-l-2 border-white/10 pl-4 ml-2">
    {EDUCATION.map((item) => (
      <div key={item.title} className="relative">
        <div
          className={`absolute -left-[25px] mt-1.5 h-3 w-3 rounded-full ${
            item.current
              ? "bg-primary shadow-[0_0_10px_rgba(34,197,94,0.5)]"
              : "bg-gray-600"
          }`}
        />
        <h4 className="text-white font-bold">{item.title}</h4>
        <p className="text-green-400 text-sm mb-1">{item.place}</p>
        <p className="text-gray-400 text-sm leading-relaxed">{item.detail}</p>
      </div>
    ))}
  </div>
);

const CertificatesTab = () => (
  <ul className="space-y-3">
    {CERTIFICATES.map((cert) => (
      <li key={cert.name}>
        <a
          href={cert.link}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all group"
        >
          <span className="text-gray-300 group-hover:text-white transition-colors">
            {cert.name}
          </span>
          <FiExternalLink className="text-gray-500 group-hover:text-green-400" />
        </a>
      </li>
    ))}
  </ul>
);

const TABS = [
  { id: "skills", title: "Skills", icon: FiCode, Content: SkillsTab },
  { id: "educacion", title: "Educación", icon: FiBookOpen, Content: EducationTab },
  { id: "certificados", title: "Certificados", icon: FiAward, Content: CertificatesTab },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [, startTransition] = useTransition();
  const ActiveContent = TABS.find((t) => t.id === tab).Content;

  return (
    <section className="py-20 px-6 scroll-mt-24" id="sobremi">
      <div className="max-w-6xl mx-auto md:grid md:grid-cols-2 gap-12 items-start">
        {/* IMAGEN */}
        <div className="relative group flex justify-center md:justify-start md:sticky md:top-28">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-dark to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative bg-[#0a0a0a] rounded-2xl p-2">
            <Image
              src="/image/profile/about.png"
              alt="Sebastián García"
              width={450}
              height={450}
              className="rounded-xl object-cover"
            />
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="mt-8 md:mt-0 flex flex-col h-full">
          <div className="mb-6">
            <h2 className="text-4xl font-extrabold text-white mb-4 flex items-center gap-3">
              Sobre Mí{" "}
              <span className="h-1 w-12 bg-primary-dark inline-block rounded-full"></span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Soy{" "}
              <strong className="text-primary font-medium">
                Técnico de Nivel Superior en Informática
              </strong>{" "}
              (IACC) y desarrollador de software. Diseño sistemas pensando en
              escalabilidad, seguridad e impacto en el negocio: tomo procesos que
              hoy viven en planillas o pasos manuales y convertirlos en sistemas
              que la gente realmente usa.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              En Hadad &amp; Asociados construí la plataforma de cobranza que hoy
              está en producción, desarrollo{" "}
              <strong className="text-primary font-medium">agentes de IA</strong>{" "}
              y promuevo el uso de inteligencia artificial en el equipo. Bilingüe español-inglés (C2).
            </p>
          </div>

          {/* TABS */}
          <div className="flex flex-row justify-start gap-4 mb-8 border-b border-white/10">
            {TABS.map(({ id, title, icon: Icon }) => (
              <TabButton
                key={id}
                selectTab={() => startTransition(() => setTab(id))}
                active={tab === id}
              >
                <span className="flex items-center gap-2">
                  <Icon size={14} /> {title}
                </span>
              </TabButton>
            ))}
          </div>

          <div className="min-h-[200px]">
            <ActiveContent />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
