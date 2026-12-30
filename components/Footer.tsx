import { site, socials } from "@/content/site";
import { footerCopy } from "@/content/pages";
import { Container } from "./Container";
import { Icon, type IconName } from "./Icon";
import { SmartLink } from "./SmartLink";

const icons: Record<string, IconName> = { Instagram: "instagram", Discord: "discord", LinkedIn: "linkedin" };

/** Gradient rule, credit line, social links split by hatched strips, then a small line about the club. */
export function Footer() {
  const links = [...socials.map((s) => ({ label: s.label, href: s.href })), { label: "Email", href: `mailto:${site.email}` }];
  return (
    <footer>
      <div aria-hidden className="h-2 bg-(image:--brand-gradient)" />
      <Container className="flex flex-col items-center justify-between md:flex-row">
        <p className="py-8 text-lg font-medium text-fg">
          {footerCopy.credit} © {new Date().getFullYear()}
        </p>
        <ul className="flex w-full max-w-md items-stretch md:w-auto">
          {links.map((l, i) => (
            <li key={l.label} className="flex flex-1 items-stretch">
              {i > 0 && <span aria-hidden className="hatch w-3 shrink-0 sm:w-5" />}
              <SmartLink
                href={l.href}
                className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2 px-1 py-7 text-sm font-medium text-fg transition-colors duration-150 hover:bg-surface-raised hover:text-accent sm:min-w-24"
              >
                <Icon name={icons[l.label] ?? "mail"} size={26} />
                {l.label}
              </SmartLink>
            </li>
          ))}
        </ul>
      </Container>
      <div className="border-t border-border py-6">
        <Container>
          <p className="text-center text-sm text-fg-muted">{footerCopy.about}</p>
        </Container>
      </div>
    </footer>
  );
}
