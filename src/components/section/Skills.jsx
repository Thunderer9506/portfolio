import { useMemo, useState } from "react";
import { Button } from "../ui/button";
import { skillsData } from "../../utils/Data";

export default function Skills() {
  const categories = useMemo(() => Object.keys(skillsData), []);
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills = useMemo(() => {
    if (activeCategory === "All") {
      return skillsData.All;
    }
    return skillsData[activeCategory] || [];
  }, [activeCategory]);

  return (
    <section className="px-3 py-5">
      <h2 className="text-3xl font-bold pb-3">Skills</h2>

      <div className="w-full border-2 rounded-xl border-neutral-500 p-4">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          {categories.map((category) => (
            <Button
              key={category}
              size="lg"
              variant={activeCategory === category ? "secondary" : "primary"}
              className="m-1 text-lg"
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
                className="text-center text-sm font-bold bg-transparent border border-neutral-500 hover:translate-y-0.5"
              >
                {skill}
              </Button>
            ))
          ) : (
            <p className="text-center text-gray-500">No skills found.</p>
          )}
        </div>
      </div>
    </section>
  );
}


