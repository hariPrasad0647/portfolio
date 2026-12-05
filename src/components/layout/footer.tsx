import { siteMetadata } from "@/data/siteMetaData.mjs";
import { Mug } from "@/components/ui/doodles";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/ui/icons";

export const SOCIALS = [
  { label: "GitHub", href: siteMetadata.github, Icon: GithubIcon },
  { label: "LinkedIn", href: siteMetadata.linkedin, Icon: LinkedinIcon },
  { label: "Email", href: `mailto:${siteMetadata.email}`, Icon: MailIcon },
];

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-dashed border-line">
      <div className="container-cozy flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="flex items-center gap-3 text-ink-soft">
          <Mug className="h-8 w-8" steam={false} />
          <p className="text-sm">
            Made with care in Hyderabad · © {new Date().getFullYear()} Hari
            Prasad
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {SOCIALS.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-card text-ink-soft transition hover:-translate-y-0.5 hover:text-clay"
              >
                <Icon className="h-[18px] w-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
