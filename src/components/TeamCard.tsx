
import Image from "next/image";
import type { TeamMember } from "@/data/team";

interface TeamCardProps {
    member: TeamMember;
}

export function TeamCard({ member }: TeamCardProps) {
    const socialLinks = [
        { label: "GitHub", url: member.links.github },
        { label: "LinkedIn", url: member.links.linkedin },
        { label: "Portofolio", url: member.links.portfolio },
    ].filter((link) => link.url.trim() !== "");

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/20 bg-warm-white transition-[transform,box-shadow] duration-300 hover:shadow-lg motion-safe:hover:-translate-y-1 motion-reduce:transition-none">

            {/* Foto profil */}
            <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-charcoal/15 bg-soft-gray">
                {member.image ? (
                    <Image
                        src={member.image}
                        alt={`Foto profil ${member.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-500 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
                    />
                ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4">
                        <span
                            aria-hidden="true"
                            className="flex h-24 w-24 items-center justify-center rounded-full bg-vassa-yellow font-sans text-3xl font-bold text-charcoal"
                        >
                            {member.name.charAt(0)}
                        </span>

                        <span className="font-dm-sans text-sm text-charcoal/60">
                            Foto profil belum tersedia
                        </span>
                    </div>
                )}
            </div>

            {/* Informasi anggota */}
            <div className="flex flex-1 flex-col p-6 sm:p-8">
                <h3 className="font-sans text-xl font-bold tracking-tight text-charcoal sm:text-2xl">
                    {member.name}
                </h3>

                <p className="mt-2 font-dm-sans text-sm font-semibold text-charcoal">
                    {member.role}
                </p>

                <div className="mt-4 h-1 w-12 rounded-full bg-vassa-yellow" />

                <p className="mt-5 font-dm-sans text-sm leading-relaxed text-charcoal/80">
                    {member.bio}
                </p>

                {/* Keahlian */}
                <div className="mt-6">
                    <h4 className="font-sans text-sm font-bold text-charcoal">
                        Keahlian
                    </h4>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {member.skills.map((skill) => (
                            <span
                                key={skill}
                                className="rounded-md border border-charcoal/15 bg-soft-gray px-3 py-1.5 font-dm-sans text-xs font-medium text-charcoal"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Link profil pribadi */}
                {socialLinks.length > 0 && (
                    <div className="mt-auto pt-6">
                        <div className="flex flex-wrap gap-3 border-t border-charcoal/15 pt-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group/link inline-flex min-h-[44px] items-center gap-1 font-dm-sans text-sm font-semibold text-charcoal underline decoration-vassa-yellow decoration-2 underline-offset-4 transition-colors hover:bg-soft-gray"
                                >
                                    {link.label}
                                    <span
                                        aria-hidden="true"
                                        className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-focus-visible/link:-translate-y-0.5 motion-safe:group-focus-visible/link:translate-x-0.5"
                                    >
                                        ↗
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    );
}
