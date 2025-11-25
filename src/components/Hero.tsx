import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/portfolio.json";

export function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 py-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h3 className="text-xl md:text-2xl font-medium text-muted-foreground mb-2">
                Hi, I'm
              </h3>
              <h1 className="text-5xl md:text-7xl font-bold mb-4">
                <span className="gradient-text">{personal.name}</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground/90 mb-4">
                {personal.title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {personal.tagline}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary-hover text-primary-foreground shadow-glow hover:shadow-lg transition-all duration-300 group"
                onClick={() => window.location.href = `mailto:${personal.email}`}
              >
                <Mail className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                Hire Me
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="glass border-border/50 hover:border-primary/50 hover:shadow-md transition-all duration-300 group"
              >
                <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                Download Resume
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex gap-4"
            >
              <Button
                size="icon"
                variant="outline"
                className="glass border-border/50 hover:border-primary/50 hover:shadow-md transition-all duration-300"
                onClick={() => window.open(personal.linkedin, "_blank")}
              >
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="glass border-border/50 hover:border-accent/50 hover:shadow-md transition-all duration-300"
                onClick={() => window.open(personal.github, "_blank")}
              >
                <Github className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="glass border-border/50 hover:border-accent/50 hover:shadow-md transition-all duration-300"
                onClick={() => window.open(personal.leetcode, "_blank")}
              >
                <ExternalLink className="h-5 w-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Image/Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl opacity-30 animate-pulse" />
              <div className="relative glass rounded-full p-8 animate-float">
                <div className="w-full h-full rounded-full bg-gradient-primary flex items-center justify-center">
                  <span className="text-8xl font-bold text-white/90">
                    {personal.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-3 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
