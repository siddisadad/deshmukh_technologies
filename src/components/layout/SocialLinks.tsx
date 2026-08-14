import { company } from "@/lib/data";
import { cn } from "@/lib/utils";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.5 9.5H4V20h2.5V9.5ZM5.25 4A1.5 1.5 0 1 0 5.26 7a1.5 1.5 0 0 0 0-3ZM20 20h-2.5v-5.6c0-1.76-.64-2.96-2.23-2.96-1.22 0-1.94.82-2.26 1.61-.12.28-.1.68-.1.1V20H10.4s.04-9.06 0-10h2.5v1.42c.33-.51 1.85-1.72 4.5-1.72 3.29 0 5.6 2.15 5.6 6.77V20Z"
      />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M14.7 10.3 22 2h-2.2l-6.3 7.2L8.4 2H2l7.7 11.1L2 22h2.2l6.8-7.7L15.6 22H22l-7.3-11.7Z"
      />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.66.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.76c0 .26.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    </svg>
  );
}

function DribbbleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M4.8 8.2c3.2 0 7.4-.4 11.6-3.2M6 18.4c2.4-3.6 5.1-6.4 9.8-8.1M14.7 4.4c1.3 3.2 2.1 7.4 1.8 12.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

const items = [
  { name: "LinkedIn", href: company.socials[0].href, icon: LinkedInIcon },
  { name: "X", href: company.socials[1].href, icon: XIcon },
  { name: "GitHub", href: company.socials[2].href, icon: GitHubIcon },
  { name: "Dribbble", href: company.socials[3].href, icon: DribbbleIcon },
];

export function SocialLinks({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="flex gap-3">
      {items.map(({ name, href, icon: Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={name}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full border transition",
            inverted
              ? "border-white/10 text-white/70 hover:border-cyan/40 hover:text-cyan"
              : "border-mist text-navy hover:border-cyan hover:text-navy-600",
          )}
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}
