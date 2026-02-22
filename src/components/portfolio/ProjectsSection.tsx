import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const categories = ["All", "Web", "Mobile", "AI"];

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with real-time inventory, payment processing, and admin dashboard.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe"],
    category: "Web",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    live: "#",
    code: "#",
  },
  {
    title: "AI Content Generator",
    description:
      "An intelligent writing assistant that leverages GPT models for content creation and optimization.",
    tech: ["Python", "React", "OpenAI", "FastAPI"],
    category: "AI",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    live: "#",
    code: "#",
  },
  {
    title: "Fitness Tracker App",
    description:
      "Cross-platform mobile app for tracking workouts, nutrition, and health metrics with social features.",
    tech: ["React Native", "Firebase", "Charts"],
    category: "Mobile",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600&h=400&fit=crop",
    live: "#",
    code: "#",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Real-time data visualization dashboard with customizable widgets and automated reporting.",
    tech: ["Next.js", "D3.js", "WebSocket", "MongoDB"],
    category: "Web",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    live: "#",
    code: "#",
  },
];

const ProjectCard = ({
  project,
  onImageClick,
}: {
  project: (typeof projects)[0];
  onImageClick: (img: string, title: string) => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <motion.div
      key={project.title}
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="project-card group transition-transform duration-200 ease-out will-change-transform"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="relative overflow-hidden" style={{ transform: "translateZ(20px)" }}>
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-52 object-cover transition-transform duration-700 group-hover:scale-110 cursor-pointer"
            onClick={() => onImageClick(project.image, project.title)}
          />
          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
            <a href={project.live} className="floating-btn" aria-label="Live demo">
              <ExternalLink size={18} />
            </a>
            <a href={project.code} className="floating-btn" aria-label="Source code">
              <Github size={18} />
            </a>
          </div>
        </div>
        <div className="p-6" style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-xl font-semibold font-display mb-2">{project.title}</h3>
          <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full text-xs font-mono bg-muted text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const { ref, isVisible } = useScrollAnimation();

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = (src: string, title: string) => {
    setLightbox({ src, title });
  };

  return (
    <>
      <section id="projects" className="py-24 md:py-32 bg-secondary/30" ref={ref}>
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="font-mono text-sm text-primary tracking-widest uppercase mb-4">
              02 — Projects
            </p>
            <h2 className="text-3xl md:text-5xl font-bold font-display mb-10">
              Selected <span className="text-gradient">Work</span>
            </h2>
          </motion.div>

          {/* Category tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex gap-2 mb-12 flex-wrap"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Project grid */}
          <div className="grid md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  onImageClick={openLightbox}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-sm p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setLightbox(null)}
                className="absolute -top-12 right-0 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close lightbox"
              >
                <X size={28} />
              </button>
              <img
                src={lightbox.src.replace("w=600&h=400", "w=1200&h=800")}
                alt={lightbox.title}
                className="w-full rounded-lg shadow-2xl"
              />
              <p className="text-center mt-4 text-lg font-display font-semibold text-foreground">
                {lightbox.title}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProjectsSection;
