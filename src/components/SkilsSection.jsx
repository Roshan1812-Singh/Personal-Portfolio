import { useState } from "react";
import { cn } from "../lib/utils";

const skills = [
  // Frontend
  {
    name: "HTML",
    level: 87,
    category: "frontend",
  },
  {
    name: "CSS",
    level: 70,
    category: "frontend",
  },
  {
    name: "JS",
    level: 55,
    category: "frontend",
  },
  {
    name: "React",
    level: 65,
    category: "frontend",
  },
  {
    name: "Redux",
    level: 45,
    category: "frontend",
  },

  // Backend
  {
    name: "Node.js",
    level: 10,
    category: "backend",
  },
  {
    name: "Express",
    level: 10,
    category: "backend",
  },

  // Tools
  {
    name: "Git/GitHUb",
    level: 70,
    category: "tools",
  },
  {
    name: "VS Code",
    level: 85,
    category: "tools",
  },
];

const categories = ["all", "frontend", "backend", "tools"];

export const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  )

  return (
    <section id="skill" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-3xl md:text-4xlfont-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bd-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid--cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.05s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
