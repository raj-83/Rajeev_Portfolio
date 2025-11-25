import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Database, Globe, Server } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

const techCategories = [
  { icon: Code2, label: "Frontend", color: "text-primary" },
  { icon: Server, label: "Backend", color: "text-accent" },
  { icon: Database, label: "Databases", color: "text-primary" },
  { icon: Globe, label: "Full Stack", color: "text-accent" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { personal, education } = portfolioData;

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about building scalable solutions and solving complex problems
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Bio */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="glass rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-4 gradient-text">Who I Am</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {personal.tagline}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently pursuing B.Tech in Computer Science at{" "}
                  <span className="text-primary font-semibold">
                    {education[0].institution}
                  </span>{" "}
                  with a CGPA of <span className="text-accent font-semibold">{education[0].cgpa}</span>.
                </p>
              </div>

              {/* Tech Stack Icons */}
              <div className="grid grid-cols-2 gap-4">
                {techCategories.map((category, index) => (
                  <motion.div
                    key={category.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    className="glass rounded-xl p-6 hover:shadow-md transition-all duration-300 group cursor-pointer"
                  >
                    <category.icon className={`w-10 h-10 ${category.color} mb-3 group-hover:scale-110 transition-transform`} />
                    <h4 className="font-semibold text-foreground">{category.label}</h4>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="space-y-6"
            >
              <div className="glass rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <h3 className="text-2xl font-semibold mb-6 gradient-text">Journey Timeline</h3>
                <div className="space-y-6 relative">
                  {/* Timeline Line */}
                  <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-primary" />

                  {/* Education */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary shadow-glow" />
                    <div className="space-y-1">
                      <p className="text-sm text-accent font-semibold">{education[0].duration}</p>
                      <h4 className="font-semibold text-foreground">{education[0].degree}</h4>
                      <p className="text-sm text-muted-foreground">{education[0].institution}</p>
                      <p className="text-sm text-primary font-medium">CGPA: {education[0].cgpa}</p>
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-accent shadow-accent-glow" />
                    <div className="space-y-1">
                      <p className="text-sm text-accent font-semibold">2023 - Present</p>
                      <h4 className="font-semibold text-foreground">Competitive Programming</h4>
                      <p className="text-sm text-muted-foreground">
                        Solved 1400+ problems across multiple platforms
                      </p>
                      <p className="text-sm text-primary font-medium">LeetCode Rating: 1867</p>
                    </div>
                  </div>

                  {/* Development Journey */}
                  <div className="relative pl-8">
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary shadow-glow" />
                    <div className="space-y-1">
                      <p className="text-sm text-accent font-semibold">2024 - Present</p>
                      <h4 className="font-semibold text-foreground">Professional Experience</h4>
                      <p className="text-sm text-muted-foreground">
                        Multiple internships in full-stack and backend development
                      </p>
                      <p className="text-sm text-primary font-medium">3 Companies • Remote</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Problems Solved", value: "1400+" },
                  { label: "Projects Built", value: "10+" },
                  { label: "Experience", value: "1+ Year" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    className="glass rounded-xl p-4 text-center hover:shadow-md transition-all duration-300"
                  >
                    <p className="text-2xl font-bold gradient-text mb-1">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
