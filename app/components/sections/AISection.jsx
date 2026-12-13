"use client";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../ui/SectionHeading";
import { getIcon } from "../ui/icons";
import { AI_HIGHLIGHTS, AI_METRICS } from "@/app/data/ai";

const AISection = () => {
  return (
    <section id="ia" className="py-20 px-4 md:px-8 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="// inteligencia artificial" title="IA &" accent="Agentes">
          No uso la IA solo para programar: la llevo a procesos reales de negocio.
          Construyo agentes con LLMs, automatizo tareas repetitivas y enseño a mi
          equipo a trabajar con estas herramientas.
        </SectionHeading>

        {/* Métricas de impacto */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {AI_METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
            >
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
                {m.label}
              </p>
              <div className="flex items-center gap-2 font-mono">
                <span className="text-gray-500 line-through text-sm">{m.before}</span>
                <FiArrowRight className="text-primary shrink-0" />
                <span className="text-2xl font-bold text-green-400">{m.after}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Tarjetas de capacidades */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AI_HIGHLIGHTS.map((item, index) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-2xl border border-white/5 bg-[#0f0f0f] p-6 hover:border-primary/50 transition-colors"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-green-400">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-green-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-white/5 text-gray-400 border border-white/10 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AISection;
