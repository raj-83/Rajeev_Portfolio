import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiHtml5, SiCss3,
  SiReact, SiNodedotjs, SiExpress, SiNextdotjs, SiSocketdotio, SiPrisma,
  SiMysql, SiMongodb, SiPostgresql,
  SiGithub, SiDocker, SiRedis, SiGooglecloud, SiRabbitmq
} from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import portfolioData from "@/data/portfolio.json";

const iconMap: Record<string, any> = {
  "JavaScript": SiJavascript,
  "TypeScript": SiTypescript,
  "Python": SiPython,
  "C/C++": SiCplusplus,
  "HTML5": SiHtml5,
  "CSS3": SiCss3,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "Next.js": SiNextdotjs,
  "Socket.IO": SiSocketdotio,
  "Prisma": SiPrisma,
  "MySQL": SiMysql,
  "MongoDB": SiMongodb,
  "PostgreSQL": SiPostgresql,
  "GitHub": SiGithub,
  "Docker": SiDocker,
  "Redis": SiRedis,
  "Google Cloud Platform": SiGooglecloud,
  "RabbitMQ": SiRabbitmq,
};

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categoryColors: Record<string, string> = {
    "Languages": "primary",
    "Frameworks & Libraries": "accent",
    "Databases": "primary",
    "Developer Tools": "accent",
    "Core Concepts": "primary",
  };

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden bg-muted/30">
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
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expertise across the full development stack
            </p>
          </div>

          {/* Skills Grid */}
          <div className="space-y-12">
            {Object.entries(portfolioData.skills).map(([category, skills], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + categoryIndex * 0.1, duration: 0.8 }}
              >
                <div className="glass rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="gradient-text">{category}</span>
                    <div className="h-0.5 flex-1 bg-gradient-primary opacity-30" />
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {(skills as string[]).map((skill, skillIndex) => {
                      const Icon = iconMap[skill];
                      return (
                        <motion.div
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{
                            delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.05,
                            duration: 0.5,
                          }}
                          className="group"
                        >
                          <div className="glass rounded-xl p-4 hover:shadow-md transition-all duration-300 flex flex-col items-center gap-3 h-full cursor-pointer hover:scale-105">
                            {Icon ? (
                              <Icon className={`w-10 h-10 text-${categoryColors[category]} group-hover:scale-110 transition-transform`} />
                            ) : (
                              <div className={`w-10 h-10 rounded-lg bg-gradient-${categoryColors[category]} flex items-center justify-center text-white font-bold text-sm group-hover:scale-110 transition-transform`}>
                                {skill.substring(0, 2).toUpperCase()}
                              </div>
                            )}
                            <span className="text-sm font-medium text-center text-foreground group-hover:text-primary transition-colors">
                              {skill}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Core Competencies Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12"
          >
            <div className="glass rounded-2xl p-8 text-center">
              <h3 className="text-xl font-semibold mb-4 gradient-text">
                Core Competencies
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  "Full-Stack Development",
                  "Backend Architecture",
                  "RESTful APIs",
                  "Database Design",
                  "System Integration",
                  "Cloud Deployment",
                  "Algorithm Design",
                  "Problem Solving",
                ].map((competency, index) => (
                  <motion.div
                    key={competency}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.9 + index * 0.05, duration: 0.5 }}
                  >
                    <Badge
                      variant="secondary"
                      className="px-4 py-2 text-sm font-medium bg-secondary/50 hover:bg-secondary hover:scale-105 transition-all cursor-pointer"
                    >
                      {competency}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
