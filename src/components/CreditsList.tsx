import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { isValidHttpUrl } from "@/lib/content";
import type { Episode } from "@/types/content";

export function CreditsList({ credits, locale = "el" }: { credits: Episode["credits"]; locale?: string }) {
  if (credits.length === 0) {
    return null;
  }

  return (
    <dl className="credits-list">
      {credits.map((credit) => {
        const externalUrl = isValidHttpUrl(credit.url) ? credit.url : undefined;
        const name = credit.artistSlug ? (
          <Link href={`/${locale}/artists/${credit.artistSlug}`} className="hover:text-[var(--accent)]">
            {credit.name}
          </Link>
        ) : externalUrl ? (
          <a href={externalUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
            {credit.name}
          </a>
        ) : (
          credit.name
        );

        return (
          <div key={`${credit.role}-${credit.name}`}>
            <dt>{credit.role}</dt>
            <dd>
              {name}
              {credit.note ? <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{credit.note}</p> : null}
              {externalUrl ? (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link mt-1 text-xs text-[var(--dim)]"
                >
                  {locale === "en" ? "Open link" : "Άνοιγμα link"} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {credit.links?.filter((link) => isValidHttpUrl(link.url)).map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-link mt-2 flex w-fit text-xs text-[var(--dim)]"
                >
                  {link.label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
