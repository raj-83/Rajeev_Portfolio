import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Button
        variant="outline"
        size="icon"
        onClick={toggleTheme}
        className="fixed top-6 right-6 z-50 glass border-border/50 hover:shadow-glow transition-all duration-300"
      >
        {theme === "light" ? (
          <Moon className="h-5 w-5 text-primary transition-transform rotate-0" />
        ) : (
          <Sun className="h-5 w-5 text-accent transition-transform rotate-0" />
        )}
      </Button>
    </motion.div>
  );
}
