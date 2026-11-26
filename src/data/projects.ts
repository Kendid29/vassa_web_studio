export type ProjectCategory = "UMKM" | "Perusahaan" | "Landing Page" | "Web App";

export type ProjectOrigin = "Proyek pribadi" | "Proyek sekolah" | "Proyek klien";

export const projectTypeLabel: Record<ProjectOrigin, string> = {
  "Proyek pribadi": "Proyek pribadi",
  "Proyek sekolah": "Proyek sekolah",
  "Proyek klien": "Proyek klien",
};

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  origin: ProjectOrigin;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  techStack: string[];
  thumbnailSrc: string;
  thumbnailAlt: string;
  liveUrl?: string;
}

// TODO: isi daftar proyek portofolio beserta screenshot dan detail nyata dari pemilik.
export const projects: Project[] = [];
