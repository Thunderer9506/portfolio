import { useMemo, useState } from "react";
import { Button } from "../ui/button";
import { skillsData } from "../../utils/Data";
import { useTheme } from "../../contexts/ThemeContext";

export default function Skills() {
  const { theme } = useTheme()
  const categories = useMemo(() => Object.keys(skillsData), []);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") {
      return skillsData.All;
    }
    return skillsData[activeCategory] || [];
  }, [activeCategory]);

  return (
    <section>
      <div className="text-center mb-8">
        <p 
            className={`text-xs font-medium tracking-wider mb-2 transition-colors duration-500 font-display ${theme === 'dark' ? 'text-white/30' : 'text-black/30'}`}
        >
            what i know
        </p>
        <h2 
            className={`font-light leading-tight transition-colors duration-500 font-body ${theme === 'dark' ? 'text-slate-100' : 'text-slate-800'}`}
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', letterSpacing: '-0.03em' }}
        >
            Skills
        </h2>
      </div>

      <div className={`w-full border-2 rounded-xl p-4 transition-colors duration-500 ${theme === 'dark' ? 'border-neutral-600' : 'border-gray-300'}`}>
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          {categories.map((category) => (
            <Button
              key={category}
              size="lg"
              variant={activeCategory === category ? "secondary" : "primary"}
              className={`m-1 text-lg transition-colors duration-500 ${
                theme === 'dark' 
                  ? activeCategory === category 
                    ? 'bg-white text-black' 
                    : 'bg-zinc-800 text-white hover:bg-zinc-700'
                  : activeCategory === category
                    ? 'bg-black text-white'
                    : 'bg-gray-200 text-black hover:bg-gray-300'
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {filteredSkills.length > 0 ? (
            filteredSkills.map((skill) => (
              <Button
                key={skill}
                className={`text-center text-sm font-bold transition-all duration-300 hover:translate-y-0.5 ${
                  theme === 'dark'
                    ? 'bg-zinc-900 text-white border border-zinc-700 hover:bg-zinc-800 hover:border-zinc-600'
                    : 'bg-white text-black border border-gray-300 hover:bg-gray-100 hover:border-gray-400'
                }`}
              >
                {skill}
              </Button>
            ))
          ) : (
            <p className={`text-center transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>No skills found.</p>
          )}
        </div>
      </div>
    </section>
  );
}


