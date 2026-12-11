import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, SERVICES } from "@/lib/site";

const TOP_NAV = [
  { label: "Smart Home", to: "/smart-home-glasgow" },
  { label: "Home Cinema", to: "/home-cinema" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/about" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const services = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const reset = () => {
      setOpen(false);
      if (services.current) services.current.open = false;
    };
    const dismiss = (event: Event) => {
      const panel = services.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) {
        panel.open = false;
      }
    };
    desktop.addEventListener("change", reset);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      desktop.removeEventListener("change", reset);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) {
          setOpen(false);
          menuButton.current?.focus();
        } else if (services.current?.open) {
          services.current.open = false;
          services.current.querySelector("summary")?.focus();
        }
      }}
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 shrink-0 items-center gap-3"
          aria-label="1080 Solutions home"
        >
          <span className="grid h-9 w-14 shrink-0 place-items-center rounded-sm border border-primary/50 font-display text-sm font-bold tracking-widest text-primary">
            1080
          </span>
          <span className="hidden min-w-0 flex-col leading-tight sm:flex">
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-foreground">
              SOLUTIONS
            </span>
            <span className="text-[0.65rem] font-medium tracking-[0.28em] text-muted-foreground">
              GLASGOW · SCOTLAND
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {TOP_NAV.slice(0, 1).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-sm px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}

          <details ref={services} className="group relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-sm px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground [&::-webkit-details-marker]:hidden">
              Services
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <div className="absolute left-1/2 top-full z-50 max-h-[75dvh] w-[34rem] -translate-x-1/2 overflow-y-auto pt-3">
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-border bg-popover p-3 shadow-2xl shadow-black/50">
                {SERVICES.map((s) => (
                  <Link
                    onClick={() => {
                      if (services.current) services.current.open = false;
                    }}
                    key={s.label}
                    to={s.to}
                    className="rounded-md px-3 py-2.5 transition-colors hover:bg-accent"
                  >
                    <span className="block text-sm font-medium text-foreground">{s.label}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{s.blurb}</span>
                  </Link>
                ))}
              </div>
            </div>
          </details>

          {TOP_NAV.slice(1).map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-sm px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PHONE_TEL}
            className="hidden items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-primary md:flex"
          >
            <Phone className="h-4 w-4 text-primary" aria-hidden />
            {PHONE_DISPLAY}
          </a>
          <Link
            to="/contact"
            className="hidden rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/85 lg:inline-flex"
          >
            Arrange a Consultation
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-sm border border-border text-foreground lg:hidden"
            ref={menuButton}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] z-40 overflow-y-auto border-t border-border bg-background lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-6 sm:px-6" aria-label="Mobile">
            <div className="grid gap-1">
              {[...TOP_NAV, { label: "Contact", to: "/contact" }].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 font-display text-lg font-medium text-foreground hover:bg-accent"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="eyebrow mt-8 px-3">Services</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <Link
                  key={s.label}
                  to={s.to}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                >
                  {s.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 border-t border-border px-3 pt-6">
              <a
                href={PHONE_TEL}
                className="flex items-center gap-2 text-lg font-semibold text-foreground"
              >
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                {PHONE_DISPLAY}
              </a>
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-sm bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
              >
                Arrange a Consultation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
