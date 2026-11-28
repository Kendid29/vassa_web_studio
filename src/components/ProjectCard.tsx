import Image from "next/image";
import Link from "next/link";
import { projectTypeLabel, type Project } from "@/data/projects";

export interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const typeLabel = projectTypeLabel[project.type];
  const imageAlt = `Tangkapan layar ${project.title} (${typeLabel})`;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-charcoal/20 bg-warm-white">
      <div className="relative aspect-[16/10] w-full border-b border-charcoal/15 bg-soft-gray">
        {project.image ? (
          <Image
            src={project.image}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center px-4 text-center">
            <span className="font-dm-sans text-xs font-medium text-charcoal">
              Pratinjau gambar belum tersedia
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 font-dm-sans text-xs font-medium text-charcoal">
            <span className="rounded-md bg-soft-gray px-2.5 py-1">
              {project.category}
            </span>
            <span className="rounded-md border border-charcoal/25 px-2.5 py-1">
              {typeLabel}
            </span>
          </div>

          <h3 className="mt-3 font-sans text-lg font-bold text-charcoal">
            {project.title}
          </h3>
          <p className="mt-2 font-dm-sans text-sm leading-relaxed text-charcoal">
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
}
