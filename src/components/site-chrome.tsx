"use client";
import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icon";
import { contactDetails as contact } from "@/content/site-data";
const links = [
  ["Startseite", "/"],
  ["Matchcenter", "/#matchcenter"],
  ["Teams", "/teams"],
  ["Academy", "/academy"],
  ["News", "/news"],
  ["Sponsoren", "/sponsoren"],
  ["Kontakt", "/kontakt"],
];
const footerLinks = [
  ...links.slice(1),
  ["Verein", "/#verein"],
  ["Shop", "/shop"],
];
function Crest() {
  return (
    <Link href="/" aria-label="SC Bebbi United – Startseite">
      <Image
        unoptimized
        src="/club/crest.webp"
        width={76}
        height={80}
        alt="SC Bebbi United Basel"
        className="crest"
      />
    </Link>
  );
}
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, menu] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <>
      <a className="skip" href="#inhalt">
        Zum Inhalt
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            menu(false);
            toggle.current?.focus();
          }
        }}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) menu(false);
        }}
      >
        <div className="wrap headrow">
          <Crest />
          <nav
            id="navigation"
            className={open ? "shown" : ""}
            aria-label="Hauptnavigation"
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                aria-current={href === path ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link className="action" href="/kontakt#anfrage">
            Probetraining <Icon name="arrowUpRight" />
          </Link>
          <button
            ref={toggle}
            aria-label={open ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="navigation"
            className="toggle"
            onClick={() => menu(!open)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </header>
      <div id="inhalt">{children}</div>
      <footer>
        <div className="wrap">
          <div className="footgrid">
            <div className="identity">
              <Crest />
              <strong>
                SC Bebbi United
                <br />
                Basel 2025
              </strong>
            </div>
            <div className="flinks">
              {footerLinks.map(([label, href]) => (
                <Link key={href} href={href}>
                  {label}
                </Link>
              ))}
            </div>
            <div className="social">
              <a href={"mailto:" + contact.email}>{contact.email}</a>
              <a href={contact.instagram}>
                <Icon name="instagram" /> @sc.bebbi.united
              </a>
            </div>
          </div>
          <div className="legal">
            © {new Date().getFullYear()} SC Bebbi United Basel{" "}
            <a href="#inhalt">Nach oben ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
