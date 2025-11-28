import { motion } from "framer-motion";
import { Smartphone, Palette, Code2, Settings, Lightbulb, Rocket } from "lucide-react";
import { AnimatedSection, FloatingElement } from "./animation-wrapper";
import { GeometricShape } from "./device-mockup";

export function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <AnimatedSection className="text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-6">
            About Me
          </span>

          <div className="relative inline-block mb-8">
            <motion.div
              className="w-40 h-40 md:w-48 md:h-48 mx-auto relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  className="fill-muted dark:fill-muted"
                />
                <circle
                  cx="100"
                  cy="85"
                  r="40"
                  className="fill-card dark:fill-card"
                />
                <circle
                  cx="100"
                  cy="85"
                  r="32"
                  className="fill-muted-foreground/20 dark:fill-muted-foreground/30"
                />
                <circle
                  cx="87"
                  cy="82"
                  r="5"
                  className="fill-foreground/70 dark:fill-foreground/80"
                />
                <circle
                  cx="113"
                  cy="82"
                  r="5"
                  className="fill-foreground/70 dark:fill-foreground/80"
                />
                <path
                  d="M90,95 Q100,102 110,95"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="text-foreground/50"
                />
                <rect
                  x="55"
                  y="125"
                  width="90"
                  height="55"
                  rx="10"
                  className="fill-primary/20 dark:fill-primary/30"
                />
                <rect
                  x="65"
                  y="135"
                  width="70"
                  height="35"
                  rx="6"
                  className="fill-card dark:fill-card"
                />
                <rect
                  x="82"
                  y="50"
                  width="36"
                  height="15"
                  rx="4"
                  className="fill-foreground/20 dark:fill-foreground/30"
                />
              </svg>

              <FloatingElement delay={0} className="absolute -top-4 -right-4">
                <motion.div
                  className="w-10 h-10 rounded-xl bg-primary/15 dark:bg-primary/25 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 15 }}
                >
                  <Smartphone className="w-5 h-5 text-primary" />
                </motion.div>
              </FloatingElement>

              <FloatingElement delay={0.3} className="absolute top-1/2 -left-6">
                <motion.div
                  className="w-9 h-9 rounded-xl bg-accent/20 dark:bg-accent/30 flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: -15 }}
                >
                  <Palette className="w-4 h-4 text-accent" />
                </motion.div>
              </FloatingElement>

              <FloatingElement delay={0.6} className="absolute -bottom-2 -right-2">
                <motion.div
                  className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center shadow-lg"
                  whileHover={{ rotate: 15 }}
                >
                  <Code2 className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              </FloatingElement>

              <FloatingElement delay={0.9} className="absolute -bottom-4 left-4">
                <motion.div
                  className="w-8 h-8 rounded-xl bg-muted/80 flex items-center justify-center shadow-md"
                  whileHover={{ rotate: -15 }}
                >
                  <Settings className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              </FloatingElement>
            </motion.div>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            I design, prototype, and build<br />
            <span className="text-primary">mobile apps end-to-end</span> with care.
          </h2>

          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto mb-12">
            With a passion for creating seamless user experiences, I take projects from initial concept 
            through to App Store release. Every detail matters—from the first sketch to the final polish.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              {
                icon: <Lightbulb className="w-6 h-6" />,
                title: "Concept & Design",
                description: "Turning ideas into intuitive, beautiful interfaces",
              },
              {
                icon: <Code2 className="w-6 h-6" />,
                title: "Development",
                description: "Clean, performant code that scales",
              },
              {
                icon: <Rocket className="w-6 h-6" />,
                title: "Launch & Iterate",
                description: "From App Store to continuous improvement",
              },
            ].map((item, i) => (
              <AnimatedSection key={item.title} delay={i * 0.1} className="group">
                <motion.div
                  className="p-6 rounded-2xl bg-card border border-border/50 hover-elevate"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/15 flex items-center justify-center text-primary mb-4 mx-auto">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        <FloatingElement delay={0.2} className="absolute top-20 left-[5%] hidden lg:block">
          <GeometricShape type="circle" size={50} color="accent" className="opacity-30" />
        </FloatingElement>
        <FloatingElement delay={0.7} className="absolute bottom-40 right-[8%] hidden lg:block">
          <GeometricShape type="square" size={40} color="primary" className="opacity-25 rotate-12" />
        </FloatingElement>
      </div>
    </section>
  );
}
