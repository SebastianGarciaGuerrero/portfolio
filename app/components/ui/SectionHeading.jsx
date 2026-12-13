// Título de sección reutilizable: etiqueta pequeña + título + bajada opcional.
const SectionHeading = ({ eyebrow, title, accent, children }) => (
  <div className="mb-12 max-w-2xl">
    {eyebrow && (
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-3">
        {eyebrow}
      </p>
    )}
    <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter mb-4">
      {title} {accent && <span className="text-primary italic">{accent}</span>}
    </h2>
    {children && <p className="text-gray-400 leading-relaxed">{children}</p>}
  </div>
);

export default SectionHeading;
