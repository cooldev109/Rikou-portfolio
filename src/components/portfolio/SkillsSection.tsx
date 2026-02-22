import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  { name: "React / Next.js", level: 95 },
  { name: "TypeScript", level: 90 },
  { name: "Node.js", level: 85 },
  { name: "Python / AI-ML", level: 80 },
  { name: "PostgreSQL", level: 85 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Docker / AWS", level: 75 },
  { name: "GraphQL", level: 70 },
];

const SkillBar = ({ name, level, visible, delay }: { name: string; level: number; visible: boolean; delay: number }) => {
  const [width, setWidth] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setWidth(level), delay * 1000);
    return () => clearTimeout(timer);
  }, [visible, level, delay]);

  useEffect(() => {
    if (!visible) return;
    const duration = 1000;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      setCount(Math.round(progress * level));
      if (progress < 1) requestAnimationFrame(animate);
    };
    const timer = setTimeout(() => requestAnimationFrame(animate), delay * 1000);
    return () => clearTimeout(timer);
  }, [visible, level, delay]);

  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium font-display">{name}</span>
        <span className="font-mono text-sm text-primary">{count}%</span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

const SkillsSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="py-24 md:py-32" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-sm text-primary tracking-widest uppercase mb-4">
            03 — Skills
          </p>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-12">
            Technical <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-x-16 gap-y-8 max-w-4xl">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <SkillBar
                name={skill.name}
                level={skill.level}
                visible={isVisible}
                delay={0.3 + i * 0.1}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
