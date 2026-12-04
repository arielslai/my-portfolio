import Image from "next/image";
import Link from "next/link";

import { Icons } from "@/components/common/icons";
import { Button } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import type { ProjectInterface } from "@/config/projects";
import ProjectLinks from "./project-links";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="relative flex h-full w-full flex-col rounded-lg border border-border bg-background p-6">
      <div className="relative h-[200px] w-full flex-shrink-0">
        <Image
          className={`rounded-lg border border-border bg-muted ${project.coverFit === "contain" ? "object-contain" : "object-cover"}`}
          src={project.companyLogoImg}
          alt={project.companyName}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-grow flex-col gap-3 pt-5">
        <h5 className="text-2xl font-bold tracking-tight text-foreground">
          {project.companyName}
        </h5>

        <p className="flex-grow font-normal text-muted-foreground">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2">
          <ChipContainer textArr={project.category} />
        </div>

        <ProjectLinks project={project} />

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
