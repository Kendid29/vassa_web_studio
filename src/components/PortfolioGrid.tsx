"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projectTypeLabel, type Project } from "@/data/projects";

export interface PortfolioGridProps {
  projects: Project[];
}

function ProjectImage({
  project,
  sizes,
  priority = false,
  className = "",
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const typeLabel = projectTypeLabel[project.type];
  const imageAlt = `Tangkapan layar ${project.title} (${typeLabel})`;

  if (!project.image) {
    return (
      <div
        className={`flex h-full w-full items-center justify-center px-4 text-center ${className}`}
      >
        <span className="font-dm-sans text-xs font-medium">
          Pratinjau gambar belum tersedia
        </span>
      </div>
    );
  }

  return (
    <Image
      src={project.image}
      alt={imageAlt}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transform-none"
    />
  );
}

function ProjectMeta({
  project,
  dark = false,
}: {
  project: Project;
  dark?: boolean;
}) {
  const typeLabel = projectTypeLabel[project.type];

  return (
    <div className="flex flex-wrap items-center gap-2 font-dm-sans text-xs font-medium">
      <span
        className={`rounded-md px-2.5 py-1 ${
          dark
            ? "bg-warm-white/15 text-warm-white"
            : "border border-charcoal/15 bg-warm-white text-charcoal"
        }`}
      >
        {project.category}
      </span>
      <span
        className={`rounded-md border px-2.5 py-1 ${
          dark
            ? "border-warm-white/30 text-soft-gray"
            : "border-charcoal/25 text-charcoal"
        }`}
      >
        {typeLabel}
      </span>
    </div>
  );
}

function HorizontalProjectCard({
  project,
  dark = false,
  reverseImage = false,
  priority = false,
}: {
  project: Project;
  dark?: boolean;
  reverseImage?: boolean;
  priority?: boolean;
}) {
  return (
    <article
      className={`group overflow-hidden rounded-2xl border ${
        dark
          ? "border-charcoal bg-charcoal text-warm-white [&_a:focus-visible]:outline-vassa-yellow"
          : "border-charcoal/20 bg-soft-gray/70 text-charcoal"
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[380px] ${
            reverseImage ? "lg:order-2" : ""
          } ${
            dark
              ? "border-b border-warm-white/15 bg-charcoal lg:border-b-0 lg:border-r"
              : `border-b border-charcoal/15 bg-soft-gray lg:border-b-0 ${
                  reverseImage ? "lg:border-l" : "lg:border-r"
                }`
          }`}
        >
          <ProjectImage
            project={project}
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </div>

        <div
          className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 ${
            reverseImage ? "lg:order-1" : ""
          }`}
        >
          <div>
            <ProjectMeta project={project} dark={dark} />
            <h2 className="mt-4 font-sans text-2xl font-bold tracking-tight sm:text-3xl">
              {project.title}
            </h2>
            <p
              className={`mt-3 font-dm-sans text-sm leading-relaxed sm:text-base ${
                dark ? "text-soft-gray" : "text-charcoal"
              }`}
            >
              {project.summary}
            </p>
          </div>

          <div className="mt-6">
            <Link
              href={`/portofolio/${project.slug}`}
              className={`inline-flex min-h-[44px] items-center font-dm-sans text-sm font-semibold underline decoration-vassa-yellow decoration-2 underline-offset-4 ${
                dark
                  ? "text-warm-white hover:text-vassa-yellow"
                  : "text-charcoal hover:bg-warm-white"
              }`}
            >
              Lihat detail proyek
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const categories = Array.from(
    new Set(projects.map((project) => project.category))
  );
  const showFilter = categories.length > 1;
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const filteredProjects =
    selectedCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const leadProject = filteredProjects[0];
  const remainingProjects = filteredProjects.slice(1);
  const hasOddTail = remainingProjects.length % 2 === 1;
  const pairedProjects = hasOddTail
    ? remainingProjects.slice(0, -1)
    : remainingProjects;
  const tailProject = hasOddTail
    ? remainingProjects[remainingProjects.length - 1]
    : undefined;

  return (
    <div>
      {showFilter && (
        <div
          role="group"
          aria-label="Filter kategori portofolio"
          className="mb-10 flex flex-wrap items-center gap-2 border-b border-charcoal/15 pb-6"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            aria-pressed={selectedCategory === "Semua"}
            className={`min-h-[44px] rounded-lg border px-4 py-2 font-dm-sans text-sm font-medium transition-colors duration-150 ${
              selectedCategory === "Semua"
                ? "border-charcoal bg-vassa-yellow text-charcoal"
                : "border-charcoal/30 bg-warm-white text-charcoal hover:bg-soft-gray"
            }`}
          >
            Semua
          </button>
          {categories.map((category) => {
            const isSelected = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isSelected}
                className={`min-h-[44px] rounded-lg border px-4 py-2 font-dm-sans text-sm font-medium transition-colors duration-150 ${
                  isSelected
                    ? "border-charcoal bg-vassa-yellow text-charcoal"
                    : "border-charcoal/30 bg-warm-white text-charcoal hover:bg-soft-gray"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {filteredProjects.length > 0 ? (
        <div className="space-y-6 sm:space-y-8">
          {leadProject && (
            <HorizontalProjectCard
              project={leadProject}
              dark
              priority
            />
          )}

          {pairedProjects.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
              {pairedProjects.map((project, index) => {
                const pairIndex = Math.floor(index / 2);
                const isFirstInPair = index % 2 === 0;
                const isWide =
                  pairIndex % 2 === 0 ? isFirstInPair : !isFirstInPair;

                return (
                  <article
                    key={project.slug}
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/20 ${
                      isWide
                        ? "bg-soft-gray/70 lg:col-span-7"
                        : "bg-warm-white lg:col-span-5"
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden border-b border-charcoal/15 bg-soft-gray ${
                        isWide ? "aspect-[16/9]" : "aspect-[16/10]"
                      }`}
                    >
                      <ProjectImage
                        project={project}
                        sizes={
                          isWide
                            ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 58vw"
                            : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
                        }
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <ProjectMeta project={project} />
                        <h2 className="mt-4 font-sans text-xl font-bold text-charcoal sm:text-2xl">
                          {project.title}
                        </h2>
                        <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5">
                        <Link
                          href={`/portofolio/${project.slug}`}
                          className="inline-flex min-h-[44px] items-center font-dm-sans text-sm font-semibold text-charcoal underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:bg-soft-gray"
                        >
                          Lihat detail proyek
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {tailProject && (
            <HorizontalProjectCard
              project={tailProject}
              reverseImage
            />
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-charcoal/15 bg-soft-gray p-8">
          <p className="font-sans text-base font-semibold text-charcoal">
            Belum ada proyek untuk kategori ini.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-lg border border-charcoal bg-warm-white px-4 py-2 font-dm-sans text-sm font-medium text-charcoal hover:bg-vassa-yellow"
          >
            Tampilkan semua kategori
          </button>
        </div>
      )}
    </div>
  );
}
