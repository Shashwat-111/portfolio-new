import { motion } from "framer-motion";
import { 
  Smartphone, 
  Code2, 
  Palette, 
  Database, 
  Cloud, 
  GitBranch,
  Figma,
  Layers,
  Zap,
  Shield,
  TestTube,
  Rocket
} from "lucide-react";
import { SiSwift, SiKotlin, SiReact, SiTypescript, SiFirebase, SiFlutter } from "react-icons/si";
import { AnimatedSection, StaggerContainer, StaggerItem } from "./animation-wrapper";
import { cn } from "@/lib/utils";

const skills = [
  { icon: <SiSwift className="w-6 h-6" />, label: "Swift", color: "text-orange-500" },
  { icon: <SiKotlin className="w-6 h-6" />, label: "Kotlin", color: "text-purple-500" },
  { icon: <SiReact className="w-6 h-6" />, label: "React Native", color: "text-cyan-500" },
  { icon: <SiFlutter className="w-6 h-6" />, label: "Flutter", color: "text-sky-400" },
  { icon: <SiTypescript className="w-6 h-6" />, label: "TypeScript", color: "text-blue-500" },
  { icon: <SiFirebase className="w-6 h-6" />, label: "Firebase", color: "text-amber-500" },
  { icon: <Figma className="w-6 h-6" />, label: "Figma", color: "text-pink-500" },
  { icon: <Palette className="w-6 h-6" />, label: "UI/UX Design", color: "text-violet-500" },
  { icon: <Database className="w-6 h-6" />, label: "Databases", color: "text-emerald-500" },
  { icon: <Cloud className="w-6 h-6" />, label: "Cloud Services", color: "text-sky-500" },
  { icon: <GitBranch className="w-6 h-6" />, label: "Git", color: "text-rose-500" },
  { icon: <TestTube className="w-6 h-6" />, label: "Testing", color: "text-teal-500" },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 lg:py-24 px-4 bg-card/50">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Tech Stack
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            The tools and technologies I use to bring ideas to life.
          </p>
        </AnimatedSection>

        <StaggerContainer
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4"
          staggerDelay={0.05}
        >
          {skills.map((skill) => (
            <StaggerItem key={skill.label}>
              <motion.div
                className={cn(
                  "group flex flex-col items-center gap-3 p-4 lg:p-6 rounded-2xl",
                  "bg-card border border-border/50",
                  "hover-elevate cursor-default"
                )}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                data-testid={`skill-${skill.label.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <motion.div
                  className={cn("transition-colors duration-300", skill.color)}
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  {skill.icon}
                </motion.div>
                <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                  {skill.label}
                </span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.4} className="mt-16">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { value: "5+", label: "Years Experience" },
              { value: "20+", label: "Apps Delivered" },
              { value: "50K+", label: "App Downloads" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="p-6 rounded-2xl bg-card border border-border/50"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
              >
                <motion.p
                  className="text-3xl md:text-4xl font-bold text-primary mb-2"
                  initial={{ y: 20 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                >
                  {stat.value}
                </motion.p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
