import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children?: React.ReactNode;
  className?: string;
  screenClassName?: string;
}

export function PhoneMockup({ children, className, screenClassName }: PhoneMockupProps) {
  return (
    <div
      className={cn(
        "relative w-[280px] h-[580px] rounded-[40px] p-3",
        "bg-foreground/90 dark:bg-foreground/80",
        "shadow-2xl",
        className
      )}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-foreground/90 dark:bg-foreground/80 rounded-b-2xl z-10" />
      <div
        className={cn(
          "w-full h-full rounded-[28px] overflow-hidden",
          "bg-card",
          screenClassName
        )}
      >
        {children}
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-muted-foreground/30 rounded-full" />
    </div>
  );
}

interface FloatingPhoneProps {
  children?: React.ReactNode;
  className?: string;
}

export function FloatingPhone({ children, className }: FloatingPhoneProps) {
  return (
    <motion.div
      className={cn("relative", className)}
      animate={{
        y: [0, -15, 0],
        rotateY: [0, 5, 0, -5, 0],
        rotateX: [0, 3, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        perspective: "1000px",
        transformStyle: "preserve-3d",
      }}
    >
      <PhoneMockup>{children}</PhoneMockup>
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-4 bg-foreground/5 dark:bg-foreground/10 blur-xl rounded-full" />
    </motion.div>
  );
}

export function GeometricShape({
  type,
  className,
  size = 40,
  color = "primary",
}: {
  type: "circle" | "square" | "triangle" | "hexagon" | "ring" | "dot";
  className?: string;
  size?: number;
  color?: "primary" | "accent" | "muted" | "foreground";
}) {
  const colorClasses = {
    primary: "bg-primary/20 dark:bg-primary/30",
    accent: "bg-accent/20 dark:bg-accent/30",
    muted: "bg-muted-foreground/15 dark:bg-muted-foreground/20",
    foreground: "bg-foreground/10 dark:bg-foreground/15",
  };

  const borderColorClasses = {
    primary: "border-primary/30 dark:border-primary/40",
    accent: "border-accent/30 dark:border-accent/40",
    muted: "border-muted-foreground/20 dark:border-muted-foreground/25",
    foreground: "border-foreground/15 dark:border-foreground/20",
  };

  if (type === "circle") {
    return (
      <div
        className={cn("rounded-full", colorClasses[color], className)}
        style={{ width: size, height: size }}
      />
    );
  }

  if (type === "square") {
    return (
      <div
        className={cn("rounded-lg", colorClasses[color], className)}
        style={{ width: size, height: size }}
      />
    );
  }

  if (type === "ring") {
    return (
      <div
        className={cn(
          "rounded-full border-4",
          borderColorClasses[color],
          "bg-transparent",
          className
        )}
        style={{ width: size, height: size }}
      />
    );
  }

  if (type === "dot") {
    return (
      <div
        className={cn("rounded-full", colorClasses[color], className)}
        style={{ width: size / 3, height: size / 3 }}
      />
    );
  }

  if (type === "triangle") {
    return (
      <div
        className={cn("relative", className)}
        style={{ width: size, height: size * 0.866 }}
      >
        <svg viewBox="0 0 100 87" className="w-full h-full">
          <polygon
            points="50,0 100,87 0,87"
            className={cn(
              color === "primary" && "fill-primary/20 dark:fill-primary/30",
              color === "accent" && "fill-accent/20 dark:fill-accent/30",
              color === "muted" && "fill-muted-foreground/15 dark:fill-muted-foreground/20",
              color === "foreground" && "fill-foreground/10 dark:fill-foreground/15"
            )}
          />
        </svg>
      </div>
    );
  }

  if (type === "hexagon") {
    return (
      <div className={cn("relative", className)} style={{ width: size, height: size * 0.866 }}>
        <svg viewBox="0 0 100 87" className="w-full h-full">
          <polygon
            points="25,0 75,0 100,43 75,87 25,87 0,43"
            className={cn(
              color === "primary" && "fill-primary/20 dark:fill-primary/30",
              color === "accent" && "fill-accent/20 dark:fill-accent/30",
              color === "muted" && "fill-muted-foreground/15 dark:fill-muted-foreground/20",
              color === "foreground" && "fill-foreground/10 dark:fill-foreground/15"
            )}
          />
        </svg>
      </div>
    );
  }

  return null;
}

export function FloatingUICard({
  icon,
  label,
  className,
}: {
  icon: React.ReactNode;
  label?: string;
  className?: string;
}) {
  return (
    <motion.div
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-xl",
        "bg-card/90 backdrop-blur-sm",
        "border border-border/50",
        "shadow-lg",
        className
      )}
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <div className="text-primary">{icon}</div>
      {label && <span className="text-sm font-medium text-foreground/80">{label}</span>}
    </motion.div>
  );
}

export function MiniRobot({ className, variant = "default" }: { className?: string; variant?: "default" | "wave" | "work" }) {
  return (
    <motion.div
      className={cn("relative", className)}
      animate={variant === "wave" ? { rotate: [0, -10, 10, -10, 0] } : {}}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 60 60" className="w-full h-full">
        <rect
          x="10"
          y="15"
          width="40"
          height="35"
          rx="8"
          className="fill-muted dark:fill-muted"
        />
        <rect
          x="15"
          y="22"
          width="30"
          height="20"
          rx="4"
          className="fill-card dark:fill-card"
        />
        <circle cx="23" cy="32" r="4" className="fill-foreground/70 dark:fill-foreground/80" />
        <circle cx="37" cy="32" r="4" className="fill-foreground/70 dark:fill-foreground/80" />
        <rect
          x="25"
          y="5"
          width="10"
          height="12"
          rx="3"
          className="fill-muted dark:fill-muted"
        />
        <circle cx="30" cy="8" r="3" className="fill-primary/60 dark:fill-primary/70" />
        <rect
          x="0"
          y="25"
          width="12"
          height="8"
          rx="3"
          className="fill-muted-foreground/30 dark:fill-muted-foreground/40"
        />
        <rect
          x="48"
          y="25"
          width="12"
          height="8"
          rx="3"
          className="fill-muted-foreground/30 dark:fill-muted-foreground/40"
        />
        <rect
          x="18"
          y="48"
          width="8"
          height="10"
          rx="2"
          className="fill-muted-foreground/40 dark:fill-muted-foreground/50"
        />
        <rect
          x="34"
          y="48"
          width="8"
          height="10"
          rx="2"
          className="fill-muted-foreground/40 dark:fill-muted-foreground/50"
        />
      </svg>
    </motion.div>
  );
}
