import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { projects, projectTypeLabel } from "@/data/projects";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Proyek tidak ditemukan",
      description: "Detail proyek portofolio tidak ditemukan.",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const typeLabel = projectTypeLabel[project.type];
  const imageAlt = `Tangkapan layar ${project.title} (${typeLabel})`;
  const validTechnologies = project.technologies.filter(
    (tech) => tech.trim().length > 0 && !tech.includes("TODO")
  );
  const hasRole =
    Boolean(project.role.trim()) && !project.role.includes("TODO");

  return (
    <main id="main-content">
      <section className="border-b border-charcoal/15 bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/portofolio"
            className="inline-flex min-h-[44px] items-center font-dm-sans text-sm font-medium text-charcoal underline decoration-vassa-yellow decoration-2 underline-offset-4 hover:bg-soft-gray"
          >
            Kembali ke portofolio
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2 font-dm-sans text-xs font-medium text-charcoal">
            <span className="rounded-md bg-soft-gray px-2.5 py-1">
              {project.category}
            </span>
            <span className="rounded-md border border-charcoal/25 px-2.5 py-1">
              {typeLabel}
            </span>
          </div>

          <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-charcoal sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 font-dm-sans text-base leading-relaxed text-charcoal sm:text-lg">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="bg-warm-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-xl border border-charcoal/20 bg-soft-gray">
            {project.image ? (
              <Image
                src={project.image}
                alt={imageAlt}
                width={1200}
                height={750}
                priority
                className="h-auto w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center px-6 text-center">
                <p className="font-dm-sans text-sm font-medium text-charcoal">
                  Pratinjau gambar proyek belum tersedia
                </p>
              </div>
            )}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-charcoal/15 bg-soft-gray/60 p-6">
              <h2 className="font-sans text-lg font-bold text-charcoal">
                Masalah
              </h2>
              <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl border border-charcoal/15 bg-soft-gray/60 p-6">
              <h2 className="font-sans text-lg font-bold text-charcoal">
                Solusi
              </h2>
              <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>

          {(hasRole || validTechnologies.length > 0) && (
            <div
              className={`mt-8 grid grid-cols-1 gap-8 ${
                hasRole && validTechnologies.length > 0 ? "md:grid-cols-2" : ""
              }`}
            >
              {hasRole && (
                <div className="rounded-xl border border-charcoal/15 bg-warm-white p-6">
                  <h2 className="font-sans text-lg font-bold text-charcoal">
                    Peran
                  </h2>
                  <p className="mt-3 font-dm-sans text-sm leading-relaxed text-charcoal sm:text-base">
                    {project.role}
                  </p>
                </div>
              )}

              {validTechnologies.length > 0 && (
                <div className="rounded-xl border border-charcoal/15 bg-warm-white p-6">
                  <h2 className="font-sans text-lg font-bold text-charcoal">
                    Teknologi
                  </h2>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {validTechnologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md bg-soft-gray px-3 py-1.5 font-dm-sans text-xs font-medium text-charcoal"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="mt-10">
            <Button href="/portofolio" variant="secondary" size="sm">
              Kembali ke portofolio
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-charcoal/15 bg-soft-gray py-14 sm:py-20">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-tight text-charcoal">
              Butuh website serupa untuk bisnis Anda?
            </h2>
            <p className="mt-2 max-w-xl font-dm-sans text-base leading-relaxed text-charcoal">
              Konsultasikan kebutuhan halaman dan fitur yang Anda perlukan
              melalui WhatsApp.
            </p>
          </div>
          <WhatsAppButton label="Konsultasi via WhatsApp" variant="primary" />
        </div>
      </section>
    </main>
  );
}
