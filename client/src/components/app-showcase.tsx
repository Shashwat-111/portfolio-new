import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Pencil,
  FileImage,
  Wand2,
  BookOpen,
  TrendingUp,
  CheckCircle2,
  MessageCircle,
  Bot,
  Send,
  Layers,
  BarChart3,
  Video,
  Zap
} from "lucide-react";
import { PhoneMockup, GeometricShape } from "./device-mockup";
import { AnimatedSection, FloatingElement, StaggerContainer, StaggerItem } from "./animation-wrapper";
import { cn } from "@/lib/utils";

interface AppShowcaseProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  theme: "creative" | "learning" | "communication";
  reversed?: boolean;
  phoneContent?: React.ReactNode;
  phoneVideoSrc?: string;
  phoneVideoPlaybackRate?: number;
  phoneVideoPoster?: string;
  stats?: string;
  googlePlayUrl?: string;
}

function AppShowcase({
  id,
  title,
  subtitle,
  description,
  theme,
  reversed = false,
  phoneContent,
  phoneVideoSrc,
  phoneVideoPlaybackRate,
  phoneVideoPoster,
  stats,
  googlePlayUrl,
}: AppShowcaseProps) {
  const themeColors = {
    creative: {
      badge: "bg-amber-500/10 dark:bg-amber-400/15 text-amber-600 dark:text-amber-400",
      accent: "text-amber-500 dark:text-amber-400",
      shape: "primary" as const,
    },
    learning: {
      badge: "bg-emerald-500/10 dark:bg-emerald-400/15 text-emerald-600 dark:text-emerald-400",
      accent: "text-emerald-500 dark:text-emerald-400",
      shape: "accent" as const,
    },
    communication: {
      badge: "bg-sky-500/10 dark:bg-sky-400/15 text-sky-600 dark:text-sky-400",
      accent: "text-sky-500 dark:text-sky-400",
      shape: "primary" as const,
    },
  };

  const colors = themeColors[theme];

  return (
    <div
      id={id}
      className={cn(
        "grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-12 lg:py-16",
        reversed && "lg:grid-flow-col-dense"
      )}
    >
      <AnimatedSection
        direction={reversed ? "left" : "right"}
        className={cn("text-center lg:text-left", reversed && "lg:col-start-2")}
      >
        <motion.span
          className={cn("inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-4", colors.badge)}
        >
          {subtitle}
        </motion.span>

        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">{title}</h3>

        {stats && (
          <motion.div
            className="text-sm md:text-base text-muted-foreground/80 mb-6 max-w-lg mx-auto lg:mx-0 space-y-1"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            {stats.split(" • ").map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-foreground/40">•</span>
                <span>{stat}</span>
              </div>
            ))}
          </motion.div>
        )}

        <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
          {description}
        </p>

        {googlePlayUrl && (
          <motion.div
            className="flex justify-center lg:justify-start mb-8"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <a
              href={googlePlayUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform hover:scale-105 active:scale-95"
            >
              <img
                src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                alt="Get it on Google Play"
                className="h-14 md:h-16"
              />
            </a>
          </motion.div>
        )}
      </AnimatedSection>

      <AnimatedSection
        direction={reversed ? "right" : "left"}
        delay={0.2}
        className={cn("relative flex justify-center", reversed && "lg:col-start-1 lg:row-start-1")}
      >
        <div className="relative">
          <motion.div
            whileHover={{ y: -10, rotateY: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{ perspective: "1000px" }}
          >
            <PhoneMockup
              videoSrc={phoneVideoSrc}
              videoPlaybackRate={phoneVideoPlaybackRate}
              videoPoster={phoneVideoPoster}
            >
              {phoneContent}
            </PhoneMockup>
          </motion.div>

          <FloatingElement delay={0.3} className="absolute -top-6 -left-8 hidden lg:block">
            <GeometricShape type="circle" size={50} color={colors.shape} className="opacity-60" />
          </FloatingElement>
          <FloatingElement delay={0.7} className="absolute -bottom-4 -right-6 hidden lg:block">
            <GeometricShape type="square" size={35} color={colors.shape} className="opacity-50 rotate-12" />
          </FloatingElement>
          <FloatingElement delay={1.1} className="absolute top-1/2 -right-12 hidden lg:block">
            <GeometricShape type="ring" size={40} color="muted" className="opacity-40" />
          </FloatingElement>
        </div>
      </AnimatedSection>
    </div>
  );
}

function TraceToSketchScreen() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="w-full h-full bg-card p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <Pencil className="w-4 h-4 text-amber-500" />
          </div>
          <span className="font-medium text-foreground text-sm">Trace to Sketch</span>
        </div>
        <Wand2 className="w-5 h-5 text-muted-foreground" />
      </div>

      <div className="flex-1 relative rounded-xl bg-muted/30 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 300">
          <motion.path
            d="M40,50 Q80,30 100,80 T160,100 Q180,150 140,180 T80,220 Q40,250 60,280"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-amber-500/50"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M50,60 Q90,40 110,90 T170,110"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-foreground/30"
            initial={{ pathLength: 0 }}
            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
          />
        </svg>

        <div className="absolute bottom-4 left-4 right-4 flex gap-2">
          {["Pencil", "Brush", "Eraser"].map((tool, i) => (
            <motion.div
              key={tool}
              className={cn(
                "flex-1 py-2 rounded-lg text-center text-xs font-medium",
                i === 0 ? "bg-amber-500 text-white" : "bg-muted text-muted-foreground"
              )}
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            >
              {tool}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-2">
          <div className="w-6 h-6 rounded-full bg-amber-500" />
          <div className="w-6 h-6 rounded-full bg-foreground/80" />
          <div className="w-6 h-6 rounded-full bg-muted-foreground" />
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10">
          <FileImage className="w-4 h-4 text-amber-500" />
          <span className="text-xs text-amber-600 dark:text-amber-400">Export</span>
        </div>
      </div>
    </div>
  );
}

function RootvestorScreen() {
  return (
    <div className="w-full h-full bg-card p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <span className="font-medium text-foreground text-sm">Rootvestor</span>
        </div>
        <BarChart3 className="w-5 h-5 text-muted-foreground" />
      </div>

      <div className="p-3 rounded-xl bg-emerald-500/10 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">Course Progress</span>
          <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">67%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-emerald-500 rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: "67%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          />
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-hidden">
        {[
          { title: "Investment Basics", completed: true },
          { title: "Risk Management", completed: true },
          { title: "Portfolio Building", completed: false },
          { title: "Advanced Strategies", completed: false },
        ].map((lesson, i) => (
          <motion.div
            key={lesson.title}
            className="flex items-center gap-3 p-3 rounded-xl bg-muted/30"
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center",
              lesson.completed ? "bg-emerald-500" : "bg-muted"
            )}>
              {lesson.completed ? (
                <CheckCircle2 className="w-4 h-4 text-white" />
              ) : (
                <span className="text-xs text-muted-foreground">{i + 1}</span>
              )}
            </div>
            <div className="flex-1">
              <p className={cn(
                "text-sm",
                lesson.completed ? "text-foreground" : "text-muted-foreground"
              )}>
                {lesson.title}
              </p>
            </div>
            {!lesson.completed && <Video className="w-4 h-4 text-muted-foreground" />}
          </motion.div>
        ))}
      </div>

      <div className="mt-4 p-3 rounded-xl bg-muted/50 flex items-center gap-3">
        <BookOpen className="w-5 h-5 text-emerald-500" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Next lesson</p>
          <p className="text-sm font-medium text-foreground">Portfolio Building</p>
        </div>
      </div>
    </div>
  );
}

function AIChatScreen() {
  const messages = [
    { role: "assistant", text: "Hello! How can I help you today?" },
    { role: "user", text: "Can you explain machine learning?" },
    { role: "assistant", text: "Of course! Machine learning is a branch of AI..." },
  ];

  return (
    <div className="w-full h-full bg-card flex flex-col">
      <div className="flex items-center gap-3 p-4 border-b border-border/50">
        <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center">
          <Bot className="w-5 h-5 text-sky-500" />
        </div>
        <div>
          <p className="font-medium text-foreground text-sm">AI Assistant</p>
          <p className="text-xs text-emerald-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Online
          </p>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-hidden">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            className={cn(
              "flex",
              msg.role === "user" ? "justify-end" : "justify-start"
            )}
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <div
              className={cn(
                "max-w-[80%] px-4 py-2.5 rounded-2xl text-sm",
                msg.role === "user"
                  ? "bg-sky-500 text-white rounded-br-md"
                  : "bg-muted text-foreground rounded-bl-md"
              )}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="flex justify-start"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-1 px-4 py-2.5 rounded-2xl bg-muted rounded-bl-md">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-2 h-2 rounded-full bg-muted-foreground/50"
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <div className="p-4 border-t border-border/50">
        <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/50">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            readOnly
          />
          <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center">
            <Send className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShowcaseSection() {
  return (
    <section id="work" className="py-16 lg:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-left mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Apps I've Built
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mb-4">
            Each project is crafted with attention to detail, smooth interactions, and a focus on user experience.
          </p>
        </AnimatedSection>

        <AppShowcase
          id="trace-to-sketch"
          title="MagicSketch : AI & AR Drawing"
          subtitle="Creative Tool"
          description="Transform photos into beautiful sketches with AI. Perfect for artists and designers who want to quickly create stunning artwork."
          theme="creative"
          phoneVideoSrc="/videos/magicSketchDemo.mp4"
          phoneVideoPlaybackRate={2}
          stats="25k+ downloads • $500+ revenue • End-to-end solo build (idea → production)"
          googlePlayUrl="https://play.google.com/store/apps/details?id=com.lunatictech.tracetosketch"
        />

        <div className="h-px bg-border/50 my-12" />

        <AppShowcase
          id="rootvestor"
          title="Rootvestor"
          subtitle="Learning Platform"
          description="A gamified education platform that turns finance and entrepreneurship into simple, interactive, and genuinely enjoyable learning experiences."
          theme="learning"
          reversed
          phoneVideoSrc="/videos/RV_Mock_video.mp4"
          phoneVideoPlaybackRate={2}
          stats="5+ schools using the pilot version • Developed the complete mobile app independently"
        />

        {/* <div className="h-px bg-border/50 my-8" />

        <AppShowcase
          id="ai-chat"
          title="AI Chat Assistant"
          subtitle="Communication"
          description="A fast, intuitive chat interface powered by advanced AI. Get instant answers and have natural conversations on any topic."
          theme="communication"
          phoneContent={<AIChatScreen />}
        /> */}
      </div>
    </section>
  );
}
