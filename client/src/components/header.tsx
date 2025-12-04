import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 rounded-2xl bg-card/80 backdrop-blur-md border border-border/50 shadow-lg">
        <motion.a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-xl font-bold text-foreground tracking-tight"
          whileHover={{ scale: 1.02 }}
          data-testid="link-home"
        >
          Shashwat Dubey
        </motion.a>

        <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <motion.button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover-elevate"
              whileHover={{ y: -1 }}
              data-testid={`link-${link.label.toLowerCase()}`}
            >
              {link.label}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <motion.a
            href="/resume.pdf"
            download="Shashwat_Dubey_Resume.pdf"
            className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            data-testid="button-download-cv"
          >
            <Download className="h-4 w-4" />
            Download CV
          </motion.a>

          <Button
            size="icon"
            variant="ghost"
            className="md:hidden rounded-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden mt-2 mx-auto max-w-6xl px-6 py-4 rounded-2xl bg-card/95 backdrop-blur-md border border-border/50 shadow-xl"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={cn(
                  "px-4 py-3 text-left text-sm font-medium rounded-xl",
                  "text-muted-foreground hover:text-foreground",
                  "hover:bg-muted/50 transition-colors"
                )}
                data-testid={`link-mobile-${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="/resume.pdf"
              download="Shashwat_Dubey_Resume.pdf"
              className={cn(
                "px-4 py-3 text-left text-sm font-medium rounded-xl",
                "text-foreground bg-primary text-primary-foreground",
                "hover:bg-primary/90 transition-colors flex items-center gap-2"
              )}
              data-testid="button-mobile-download-cv"
            >
              <Download className="h-4 w-4" />
              Download CV
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
