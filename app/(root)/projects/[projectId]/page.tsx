import { Camera, Play } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Icons } from "@/components/common/icons";
import ProjectDescription from "@/components/projects/project-description";
import ProjectLinks from "@/components/projects/project-links";
import { buttonVariants } from "@/components/ui/button";
import ChipContainer from "@/components/ui/chip-container";
import CustomTooltip from "@/components/ui/custom-tooltip";
import { Projects } from "@/config/projects";
import { siteConfig } from "@/config/site";
import { cn, formatDateFromObj } from "@/lib/utils";
import profileImg from "@/public/profile-img.jpg";

interface ProjectPageProps {
  params: Promise<{
    projectId: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { projectId } = await params;
  const project = Projects.find((entry) => entry.id === projectId);
  if (!project) return { title: "Project not found" };
  return {
    title: project.companyName,
    description: project.shortDescription,
    alternates: { canonical: `${siteConfig.url}/projects/${project.id}` },
  };
}

export default async function Project({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const project = Projects.find((val) => val.id === projectId);
  if (!project) {
    redirect("/projects");
  }

  return (
    <article className="container relative max-w-3xl py-6 lg:py-10">
      <Link
        href="/projects"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "absolute left-[-200px] top-14 hidden xl:inline-flex"
        )}
      >
        <Icons.chevronLeft className="mr-2 h-4 w-4" />
        All Projects
      </Link>
      <div>
        {project.dateLabel ? (
          <p className="text-sm text-muted-foreground">{project.dateLabel}</p>
        ) : project.startDate ? (
          <time
            dateTime={project.startDate.toISOString()}
            className="block text-sm text-muted-foreground"
          >
            {formatDateFromObj(project.startDate)}
          </time>
        ) : null}
        <h1 className="flex items-center justify-between mt-2 font-heading text-4xl leading-tight lg:text-5xl">
          {project.companyName}
          <div className="flex items-center">
            {project.githubLink && (
              <CustomTooltip text="Link to the source code.">
                <Link href={project.githubLink} target="_blank">
                  <Icons.gitHub className="w-6 ml-4 text-muted-foreground hover:text-foreground" />
                </Link>
              </CustomTooltip>
            )}
            {project.websiteLink && (
              <CustomTooltip text="Please note that some project links may be temporarily unavailable.">
                <Link href={project.websiteLink} target="_blank">
                  <Icons.externalLink className="w-6 ml-4 text-muted-foreground hover:text-foreground " />
                </Link>
              </CustomTooltip>
            )}
          </div>
        </h1>
        <ChipContainer textArr={project.category} />
        <div className="mt-4 flex space-x-4">
          <Link
            href={siteConfig.links.github}
            className="flex items-center space-x-2 text-sm"
          >
            <Image
              src={profileImg}
              alt={siteConfig.authorName}
              width={42}
              height={42}
              className="rounded-full bg-background"
            />

            <div className="flex-1 text-left leading-tight">
              <p className="font-medium">{"Ariel Lai"}</p>
              <p className="text-[12px] text-muted-foreground">
                @{siteConfig.username}
              </p>
            </div>
          </Link>
        </div>
        <div className="mt-6">
          <ProjectLinks project={project} />
        </div>
      </div>

      <Image
        src={project.companyLogoImg}
        alt={project.companyName}
        width={720}
        height={405}
        className="my-8 rounded-md border bg-muted transition-colors"
        priority
      />

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Tech Stack
        </h2>
        <ChipContainer textArr={project.techStack} />
      </div>

      <div className="mb-7 ">
        <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-2">
          Description
        </h2>
        {/* {<project.descriptionComponent />} */}
        <ProjectDescription
          paragraphs={project.descriptionDetails.paragraphs}
          bullets={project.descriptionDetails.bullets}
          sections={project.descriptionDetails.sections}
        />
      </div>

      {!!project.videos?.length && (
        <section className="my-10" aria-label="Project videos">
          <h2 className="mb-3 font-heading text-3xl">Videos</h2>
          <div className="space-y-4">
            {project.videos.map((video) => (
              <div
                className="rounded-lg border border-border p-5"
                key={video.title}
              >
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Play className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {video.title}
                </h3>
                <p className="my-3 text-muted-foreground">
                  {video.description}
                </p>
                {video.url ? (
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    {video.title}
                  </a>
                ) : (
                  <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
                    Video link coming soon
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {!!project.pagesInfoArr.length && (
        <section className="mb-7">
          <h2 className="inline-block font-heading text-3xl leading-tight lg:text-3xl mb-5">
            Gallery
          </h2>
          {project.pagesInfoArr.map((page, ind) => (
            <div key={ind}>
              <h3 className="flex items-center font-heading text-xl leading-tight lg:text-xl mt-3">
                <Icons.star className="h-5 w-5 mr-2" /> {page.title}
              </h3>
              <div>
                <p>{page.description}</p>
                {page.imgArr.map((img, ind) => (
                  <figure key={img} className="my-4">
                    <Image
                      src={img}
                      alt={`${page.title}${page.imgArr.length > 1 ? ` (${ind + 1})` : ""}`}
                      width={720}
                      height={405}
                      className="rounded-md border bg-muted transition-colors"
                    />
                    {page.fullSizeLink && (
                      <figcaption className="mt-2">
                        <a
                          href={img}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm underline underline-offset-4"
                        >
                          Open full-size diagram: {page.title}
                        </a>
                      </figcaption>
                    )}
                  </figure>
                ))}
                {!page.imgArr.length && page.placeholderLabel && (
                  <div className="my-4 flex min-h-48 flex-col items-center justify-center gap-3 rounded-lg border border-dashed bg-muted/30 p-6 text-center text-muted-foreground">
                    <Camera className="h-8 w-8" aria-hidden="true" />
                    <p>{page.placeholderLabel}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </section>
      )}

      {project.reportLink && (
        <section className="mt-10 rounded-lg border bg-muted/30 p-6">
          <h2 className="font-heading text-2xl">Explore the full project</h2>
          <p className="my-3 text-muted-foreground">
            Read the full report for implementation details, results, and
            supporting documentation.
            {project.videos?.some((video) => video.url)
              ? " You can also watch the linked footage to see the system in action."
              : ""}
          </p>
          <ProjectLinks project={project} />
        </section>
      )}

      <hr className="mt-12" />
      <div className="flex justify-center py-6 lg:py-10">
        <Link
          href="/projects"
          className={cn(buttonVariants({ variant: "ghost" }))}
        >
          <Icons.chevronLeft className="mr-2 h-4 w-4" />
          All Projects
        </Link>
      </div>
    </article>
  );
}
