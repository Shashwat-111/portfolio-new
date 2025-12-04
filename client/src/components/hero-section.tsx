import { motion } from "framer-motion";
import { Play, Smartphone, Sparkles, Zap, Code2, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingPhone, GeometricShape, FloatingUICard, MiniRobot } from "./device-mockup";
import { FloatingElement, AnimatedSection } from "./animation-wrapper";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20 px-4"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <FloatingElement delay={0} className="absolute top-32 left-[10%]">
          <GeometricShape type="circle" size={60} color="primary" className="opacity-60" />
        </FloatingElement>
        <FloatingElement delay={0.5} className="absolute top-48 right-[15%]">
          <GeometricShape type="square" size={40} color="accent" className="opacity-50 rotate-12" />
        </FloatingElement>
        <FloatingElement delay={1} className="absolute bottom-40 left-[8%]">
          <GeometricShape type="ring" size={50} color="muted" className="opacity-40" />
        </FloatingElement>
        <FloatingElement delay={1.5} className="absolute bottom-60 right-[12%]">
          <GeometricShape type="hexagon" size={45} color="primary" className="opacity-30" />
        </FloatingElement>
        <FloatingElement delay={0.3} className="absolute top-[60%] left-[25%]">
          <GeometricShape type="dot" size={30} color="accent" className="opacity-50" />
        </FloatingElement>
        <FloatingElement delay={0.8} className="absolute top-[30%] right-[30%]">
          <GeometricShape type="triangle" size={35} color="muted" className="opacity-25 rotate-45" />
        </FloatingElement>
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <AnimatedSection direction="right" className="text-center lg:text-left z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 dark:bg-primary/15 text-primary text-sm font-medium mb-6"
          >
            <Smartphone className="w-4 h-4" />
            <span>Mobile Engineer</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
            Hi, I'm{" "}
            <span className="text-primary relative inline-block">
              Shashwat
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-1 bg-primary/30 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              />
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
            I build beautiful mobile apps that feel simple, fast, and intuitive.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button
              size="lg"
              className="rounded-xl text-base px-6 group"
              onClick={() => {
                const workSection = document.querySelector("#work");
                workSection?.scrollIntoView({ behavior: "smooth" });
              }}
              data-testid="button-view-work"
            >
              <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              View My Work
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl text-base px-6"
              onClick={() => {
                const contactSection = document.querySelector("#contact");
                contactSection?.scrollIntoView({ behavior: "smooth" });
              }}
              data-testid="button-contact"
            >
              Get in Touch
            </Button>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="left" delay={0.3} className="relative flex justify-center z-10">
          <div className="relative">
            {/* 
              To use a real screenshot or video, uncomment and update the imageSrc or videoSrc prop:
              
              Option 1: Use an image screenshot
              <FloatingPhone imageSrc="/screenshots/hero-app.png" imageAlt="My App Screenshot" />
              
              Option 2: Use a video demo
              <FloatingPhone 
                videoSrc="/videos/app-demo.mp4" 
                videoAutoplay={true}
                videoLoop={true}
                videoMuted={true}
              />
            */}
            <FloatingPhone
              imageSrc="/screenshots/Rv_home_screen.png"
              imageAlt="Rootvestor Home Screen"
            >
              {/* Fallback placeholder UI - shown when no imageSrc or videoSrc is provided */}
              <div className="w-full h-full bg-card flex flex-col items-center justify-center p-6">
                <div className="w-full space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="h-2 w-20 bg-foreground/20 rounded-full" />
                      <div className="h-2 w-32 bg-foreground/10 rounded-full mt-2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <motion.div
                        key={i}
                        className="aspect-square rounded-xl bg-muted/30"
                        animate={{ opacity: [0.3, 0.6, 0.3] }}
                        transition={{
                          duration: 2,
                          delay: i * 0.2,
                          repeat: Infinity,
                        }}
                      />
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="h-3 w-full bg-foreground/10 rounded-full" />
                    <div className="h-3 w-3/4 bg-foreground/10 rounded-full" />
                    <div className="h-3 w-1/2 bg-foreground/10 rounded-full" />
                  </div>

                  <div className="flex gap-2 mt-4">
                    <motion.div
                      className="flex-1 h-10 rounded-xl bg-primary/80"
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="w-10 h-10 rounded-xl bg-muted" />
                  </div>
                </div>
              </div>
            </FloatingPhone>

            <FloatingElement delay={0.2} className="absolute -top-4 -left-16 hidden lg:block">
              <FloatingUICard icon={<Code2 className="w-4 h-4" />} label="Node" />
            </FloatingElement>

            <FloatingElement delay={0.6} className="absolute top-20 -right-20 hidden lg:block">
              <FloatingUICard icon={<Zap className="w-4 h-4" />} label="Flutter" />
            </FloatingElement>

            <FloatingElement delay={1} className="absolute -bottom-8 -left-12 hidden lg:block">
              <FloatingUICard icon={<Palette className="w-4 h-4" />} label="UI/UX" />
            </FloatingElement>

            <FloatingElement delay={0.4} duration={5} className="absolute -top-8 right-8 w-16 h-16">
              <MiniRobot variant="wave" />
            </FloatingElement>
          </div>
        </AnimatedSection>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-3 bg-muted-foreground/50 rounded-full"
            animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
