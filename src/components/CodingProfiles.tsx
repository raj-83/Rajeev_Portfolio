import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Trophy, Code, TrendingUp } from "lucide-react";
import { SiLeetcode, SiCodechef, SiCodeforces, SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import portfolioData from "@/data/portfolio.json";

const platformIcons: Record<string, any> = {
  "LeetCode": SiLeetcode,
  "CodeChef": SiCodechef,
  "Codeforces": SiCodeforces,
  "GitHub": SiGithub,
};

const platformColors: Record<string, string> = {
  "LeetCode": "text-[#FFA116]",
  "CodeChef": "text-[#5B4638]",
  "Codeforces": "text-[#1F8ACB]",
  "GitHub": "text-foreground",
};

export function CodingProfiles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coding-profiles" className="py-20 px-6 relative overflow-hidden">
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
              Coding <span className="gradient-text">Profiles</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Active competitive programmer with strong problem-solving skills
            </p>
          </div>

          {/* Profiles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {portfolioData.codingProfiles.map((profile, index) => {
              const Icon = platformIcons[profile.platform];
              const colorClass = platformColors[profile.platform];

              return (
                <motion.div
                  key={profile.platform}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                  className="glass rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group"
                >
                  {/* Platform Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`w-10 h-10 ${colorClass} group-hover:scale-110 transition-transform`} />
                    <Trophy className="w-6 h-6 text-accent" />
                  </div>

                  {/* Platform Name */}
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {profile.platform}
                  </h3>

                  {/* Badge */}
                  <div className="inline-block px-3 py-1 rounded-full bg-gradient-primary text-white text-sm font-medium mb-4">
                    {profile.badge}
                  </div>

                  {/* Stats */}
                  <div className="space-y-2 mb-4">
                    {profile.rating && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          Rating
                        </span>
                        <span className="text-sm font-bold text-primary">
                          {profile.rating}
                        </span>
                      </div>
                    )}
                    {profile.problemsSolved && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Code className="w-4 h-4" />
                          Problems
                        </span>
                        <span className="text-sm font-bold text-accent">
                          {profile.problemsSolved}
                        </span>
                      </div>
                    )}
                    {profile.repositories && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Repos</span>
                        <span className="text-sm font-bold text-primary">
                          {profile.repositories}
                        </span>
                      </div>
                    )}
                    {profile.contributions && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Contributions</span>
                        <span className="text-sm font-bold text-accent">
                          {profile.contributions}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Visit Button */}
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full glass border-border/50 hover:border-primary/50 hover:shadow-md transition-all duration-300 group/btn"
                    onClick={() => window.open(profile.url, "_blank")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    Visit Profile
                  </Button>
                </motion.div>
              );
            })}
          </div>

          {/* Achievement Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-center gradient-text">
              Key Achievements
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {portfolioData.achievements.slice(0, 2).map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  className="flex gap-3 items-start"
                >
                  <Trophy className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-muted-foreground leading-relaxed">
                    {achievement}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
