import { Button } from "@/components/ui/button";
import type { ProjectInterface } from "@/config/projects";

export default function ProjectLinks({
  project,
}: {
  project: ProjectInterface;
}) {
  const links = [
    ...(project.websiteLink
      ? [
          {
            label: project.id === "bird-synth" ? "Watch Demo" : "Visit Website",
            url: project.websiteLink,
          },
        ]
      : []),
    ...(project.reportLink
      ? [{ label: "Read full report", url: project.reportLink }]
      : []),
    ...(project.videos ?? []).flatMap((video) =>
      video.url ? [{ label: video.title, url: video.url }] : []
    ),
  ];

  if (!links.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map((link) => (
        <Button asChild variant="outline" key={link.url}>
          <a href={link.url} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        </Button>
      ))}
    </div>
  );
}
