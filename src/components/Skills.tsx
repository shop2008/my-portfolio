import React from "react";

export default function Skills() {
  const skills = [
    "C#",
    "JavaScript",
    "Vue.js",
    "Java",
    "Kotlin",
    "TypeScript",
    "Android",
    "iOS",
    "Flutter",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "MySQL",
    "Tailwind CSS",
    "Bootstrap",
    "Git",
    "CI/CD",
    "AWS",
    "Azure",
    "Firebase",
  ];

  const groups = [
    { title: "AI & Automation", items: ["AI-assisted development", "Claude Code", "OpenAI Codex", "Gemini API", "Workflow automation"] },
    { title: "Development & Infrastructure", items: skills },
  ];

  return (
    <section id="skills" className="max-w-4xl mx-auto px-4 py-0">
      <h2 className="text-heading-2 font-semibold mb-6 text-primary">Skills</h2>
      {groups.map(({ title, items }) => (
        <div key={title} className="mb-6">
          <h3 className="mb-3 text-lg font-semibold text-text">{title}</h3>
          <div className="flex flex-wrap gap-4">
            {items.map((skill) => (
              <span
                key={skill}
                className="bg-gray-700 text-primary px-3 py-1 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
