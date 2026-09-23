import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import type { ProjectInterface } from "@/config/projects";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="relative flex h-full w-full flex-col rounded-lg border border-border bg-background p-6">
      {(project.websiteLink || project.reportLink) && (
        <div className="mb-4 flex flex-wrap justify-end gap-2">
          {project.websiteLink && (
            <Button asChild>
              <a
                href={project.websiteLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.id === "bird-synth"
                  ? "Watch Demo"
                  : "Visit Website"}
              </a>
            </Button>
          )}

          {project.reportLink && (
            <Button asChild variant="outline">
              <a
                href={project.reportLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Report
              </a>
            </Button>
          )}
        </div>
      )}

      <div className="relative h-[200px] w-full flex-shrink-0">
        <Image
          className="rounded-lg border border-border object-cover"
          src={project.companyLogoImg}
          alt={project.companyName}
          fill
        />
      </div>

      <div className="flex flex-grow flex-col gap-3 pt-5">
        <h5 className="text-2xl font-bold tracking-tight text-foreground">
          {project.companyName}
        </h5>

        <p className="line-clamp-3 flex-grow font-normal text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2">
          <ChipContainer textArr={project.category} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <Button asChild>
            <Link href={`/projects/${project.id}`}>
              Read more
              <Icons.chevronRight className="ml-1 w-4" />
            </Link>
          </Button>

          <div className="hidden rounded-full border border-border bg-background p-3 md:block">
            {project.type === "Personal" ? (
              <Icons.userFill className="h-4 w-4" />
            ) : (
              <Icons.work className="h-4 w-4" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}