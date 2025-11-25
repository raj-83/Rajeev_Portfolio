import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import portfolioData from "@/data/portfolio.json";

export function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-20 px-6 relative overflow-hidden bg-muted/30">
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
              <span className="gradient-text">Education</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Academic background and achievements
            </p>
          </div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            {portfolioData.education.map((edu) => (
              <div
                key={edu.institution}
                className="glass rounded-2xl p-8 md:p-12 hover:shadow-2xl transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="flex justify-center mb-8">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <GraduationCap className="w-10 h-10 text-white" />
                  </div>
                </div>

                {/* Institution */}
                <h3 className="text-3xl font-bold text-center text-foreground mb-3 group-hover:text-primary transition-colors">
                  {edu.institution}
                </h3>

                {/* Degree */}
                <p className="text-xl text-center text-muted-foreground mb-6">
                  {edu.degree}
                </p>

                {/* Details Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="glass rounded-xl p-4 text-center hover:shadow-md transition-all duration-300">
                    <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-1">Duration</p>
                    <p className="font-semibold text-foreground">{edu.duration}</p>
                  </div>

                  <div className="glass rounded-xl p-4 text-center hover:shadow-md transition-all duration-300">
                    <Award className="w-6 h-6 text-accent mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-1">CGPA</p>
                    <p className="font-semibold text-foreground text-2xl gradient-text">
                      {edu.cgpa}
                    </p>
                  </div>

                  <div className="glass rounded-xl p-4 text-center hover:shadow-md transition-all duration-300">
                    <MapPin className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground mb-1">Location</p>
                    <p className="font-semibold text-foreground">{edu.location}</p>
                  </div>
                </div>

                {/* Academic Achievements */}
                <div className="glass rounded-xl p-6">
                  <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent" />
                    <span>Academic Achievements</span>
                  </h4>
                  <div className="space-y-3">
                    {portfolioData.achievements.slice(2).map((achievement, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                        className="flex items-start gap-3"
                      >
                        <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0 mt-2" />
                        <p className="text-muted-foreground leading-relaxed">
                          {achievement}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
