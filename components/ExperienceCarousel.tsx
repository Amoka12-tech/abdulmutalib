'use client';
import { experiences } from "@/constants";
import { useState } from "react";

function ExperienceCarousel() {
  const [index, setIndex] = useState(0);

  const next = () =>
    setIndex((prev) => (prev + 1) % experiences.length);

  const prev = () =>
    setIndex((prev) =>
      prev === 0 ? experiences.length - 1 : prev - 1
    );

  const exp = experiences[index];

  return (
    <div className="w-full relative">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 transition-all duration-500">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-bold text-white">{exp.role}</h2>
          <span className="text-sm text-white/70">{exp.period}</span>
        </div>

        <p className="text-white/70 mt-1">{exp.company}</p>

        <ul className="list-disc list-inside mt-4 space-y-2 text-white/80">
          {exp.points?.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={prev}
          className="px-4 py-2 cursor-pointer rounded-full bg-white/20 hover:bg-white/30 backdrop-blur"
        >
          ← Prev
        </button>

        <span className="text-white/60 text-sm">
          {index + 1} / {experiences.length}
        </span>

        <button
          onClick={next}
          className="px-4 py-2 cursor-pointer rounded-full bg-white/20 hover:bg-white/30 backdrop-blur"
        >
          Next →
        </button>
      </div>
    </div>
  );
}
export default ExperienceCarousel;