import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Twitter, Send, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { AnimatedSection, FloatingElement } from "./animation-wrapper";
import { MiniRobot, GeometricShape } from "./device-mockup";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema, type InsertContact } from "@shared/schema";

const contactFormSchema = insertContactSchema.extend({
  name: insertContactSchema.shape.name.min(2, "Name must be at least 2 characters"),
  email: insertContactSchema.shape.email.email("Please enter a valid email address"),
  message: insertContactSchema.shape.message.min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = InsertContact;

const socialLinks = [
  { icon: <Github className="w-5 h-5" />, label: "GitHub", href: "https://github.com" },
  { icon: <Linkedin className="w-5 h-5" />, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: <Twitter className="w-5 h-5" />, label: "Twitter", href: "https://twitter.com" },
];

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    
    try {
      await apiRequest("POST", "/api/contact", data);
      setIsSuccess(true);
      form.reset();
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    } catch (error) {
      toast({
        title: "Failed to send message",
        description: "Please try again or email me directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <AnimatedSection className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-4">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Let's Build Something Amazing
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a project in mind? I'd love to hear about it. Drop me a message and let's create something great together.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <motion.div
            className="relative bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-xl"
            whileHover={{ y: -2 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <div className="absolute -top-12 left-1/2 -translate-x-1/2">
              <motion.div
                className="relative"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-20 h-20">
                  <MiniRobot variant="wave" />
                </div>
                <FloatingElement delay={0.5} className="absolute -right-6 top-0">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                </FloatingElement>
              </motion.div>
            </div>

            {isSuccess ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center mt-8 py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4"
                >
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. I'll get back to you within 24 hours.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setIsSuccess(false)}
                  className="rounded-xl"
                  data-testid="button-send-another"
                >
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8 space-y-6">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold text-foreground mb-2">Send me a message</h3>
                    <p className="text-muted-foreground">
                      I'll get back to you within 24 hours.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              className="rounded-xl h-12"
                              data-testid="input-name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="your@email.com"
                              className="rounded-xl h-12"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project..."
                            className="rounded-xl min-h-[140px] resize-none"
                            data-testid="input-message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full rounded-xl h-12 text-base"
                    data-testid="button-send-message"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            )}

            <div className="mt-10 pt-8 border-t border-border/50">
              <p className="text-center text-sm text-muted-foreground mb-2">
                Or email me directly at
              </p>
              <motion.a
                href="mailto:hello@shashwat.dev"
                className="block text-center text-primary font-medium hover:underline mb-6"
                whileHover={{ scale: 1.02 }}
                data-testid="link-email"
              >
                hello@shashwat.dev
              </motion.a>
              
              <p className="text-center text-sm text-muted-foreground mb-4">
                Connect with me on social media
              </p>
              <div className="flex justify-center gap-4">
                {socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "flex items-center gap-2 px-5 py-3 rounded-xl",
                      "bg-muted/50 text-muted-foreground",
                      "hover:bg-muted hover:text-foreground transition-colors",
                      "hover-elevate"
                    )}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    data-testid={`link-${link.label.toLowerCase()}`}
                  >
                    {link.icon}
                    <span className="text-sm font-medium hidden sm:inline">{link.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatedSection>

        <FloatingElement delay={0.3} className="absolute top-1/4 left-[5%] hidden lg:block">
          <GeometricShape type="circle" size={40} color="primary" className="opacity-20" />
        </FloatingElement>
        <FloatingElement delay={0.8} className="absolute bottom-1/3 right-[8%] hidden lg:block">
          <GeometricShape type="square" size={30} color="accent" className="opacity-15 rotate-12" />
        </FloatingElement>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border/50">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          Designed & built by{" "}
          <span className="font-medium text-foreground">Shashwat</span>
        </p>
        <p className="text-sm text-muted-foreground">
          Made with care in {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
