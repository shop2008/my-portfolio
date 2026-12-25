"use client";

import React from "react";
import Image from "next/image";

const About: React.FC = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 py-20">
      <h2
        data-aos="fade-down"
        className="text-heading-2 font-bold mb-16 text-primary text-center"
      >
        About Me
      </h2>
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div data-aos="fade-right" className="md:w-1/3 flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 relative glow-effect">
            <Image
              src="/profile-photo.jpg"
              alt="Gigi Wang"
              width={288}
              height={288}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
        <div data-aos="fade-left" className="md:w-2/3">
          <p className="text-body-large text-text mb-8 font-light">
            I&apos;m a software developer based in Winnipeg with over a decade
            of experience, from building Android messaging apps to developing
            workforce management software. I currently work with C#, JavaScript,
            and Vue.js.
          </p>
          <p className="text-body-large text-text font-light">
            I use Claude Code and OpenAI Codex for AI-assisted development.
            I also build AI features into my own projects. In Movie Maestro,
            I connected a React app to the Gemini API through a Node.js backend
            to recommend movies based on each viewer&apos;s preferences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
