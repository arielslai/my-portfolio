import type { DescriptionDetailsInterface } from "@/config/projects";
import React from "react";

const ProjectDescription: React.FC<DescriptionDetailsInterface> = ({
  paragraphs,
  bullets,
  sections,
}) => {
  return (
    <div>
      {paragraphs.map((paragraph, index) => (
        <p className="mb-4" key={index}>
          {paragraph}
        </p>
      ))}
      <ul className="list-disc pl-6 mt-4">
        {bullets.map((bullet, index) => (
          <li key={index}>{bullet}</li>
        ))}
      </ul>
      {sections?.map((section) => (
        <section className="mt-8" key={section.title}>
          <h3 className="mb-3 font-heading text-2xl">{section.title}</h3>
          {section.paragraphs.map((paragraph, index) => (
            <p className="mb-4 leading-relaxed" key={index}>
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </div>
  );
};

export default ProjectDescription;
