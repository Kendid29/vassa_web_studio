"use client";

import { useState } from "react";
import type { Project, ProjectCategory } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export interface PortfolioGridProps {
  projects: Project[];
}

export function PortfolioGrid({ projects }: PortfolioGridProps) {
  const categories = Array.from(
    new Set(projects.map((project) => project.category))
  );
  const showFilter = categories.length > 1;
  const [selectedCategory, setSelectedCategory] = useState<
    "Semua" | ProjectCategory
  >("Semua");

  const filteredProjects =
    selectedCategory === "Semua"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div>
      {showFilter && (
        <div
          role="group"
          aria-label="Filter kategori portofolio"
          className="mb-8 flex flex-wrap gap-2"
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
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-charcoal/15 bg-soft-gray p-8">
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
