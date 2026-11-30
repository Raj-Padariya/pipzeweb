"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { links, nav } from "@/content/site";

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSection, setDrawerSection] = useState<string | null>(null);
  const [activeColumn, setActiveColumn] = useState<{ menu: string; index: number } | null>(null);


  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const solid = scrolled || openMenu !== null;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar: collapses away once the page scrolls. */}
      <div className={`grid bg-[#1f0a3c] transition-[grid-template-rows] duration-300 max-md:hidden ${scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]"}`}>
        <div className="overflow-hidden">
          {/* Same container as the header bar below, plus the bar's own 16px inset, so its text starts under the logo and ends under the CTA. */}
          <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-8 text-xs text-white/70 sm:px-10 lg:px-12">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-2 font-semibold text-white">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="10" cy="10" r="7.5" />
                  <path d="M2.5 10h15M10 2.5c2.2 2.1 3.2 4.6 3.2 7.5s-1 5.4-3.2 7.5c-2.2-2.1-3.2-4.6-3.2-7.5s1-5.4 3.2-7.5Z" />
                </svg>
                Trade the World with Pipze
              </span>
              <a href={links.helpCenter} className="flex items-center gap-1.5 transition hover:text-gold-400">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 11V9.5a6 6 0 0 1 12 0V11" />
                  <rect x="3" y="10.5" width="3.2" height="5" rx="1.2" />
                  <rect x="13.8" y="10.5" width="3.2" height="5" rx="1.2" />
                  <path d="M15.4 15.5c0 1.4-1.6 2-4 2" />
                </svg>
                Contact Support
              </a>
              <a href="/forex-deposits-withdrawals" className="flex items-center gap-1.5 transition hover:text-gold-400">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 6.5A2 2 0 0 1 5 4.5h9.5v3" />
                  <rect x="3" y="6.5" width="14" height="9.5" rx="2" />
                  <path d="M13 11.25h1.5" />
                </svg>
                Fund your Account
              </a>
            </div>
            <div className="flex items-center gap-5">
              <a href={links.phone} className="flex items-center gap-1.5 transition hover:text-gold-400">
                <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6.6 3.5H4.5a1 1 0 0 0-1 1.1c.5 6.3 5.6 11.4 11.9 11.9a1 1 0 0 0 1.1-1v-2.1a1 1 0 0 0-.8-1l-2.3-.5a1 1 0 0 0-1 .3l-1 1.1a10 10 0 0 1-3.8-3.8l1.1-1a1 1 0 0 0 .3-1l-.5-2.3a1 1 0 0 0-1-.7Z" />
                </svg>
                +1 719 563 9171
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Promo strip. */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-700 to-brand-900">
        <div className="flex h-10 items-center justify-center gap-3 px-4 text-xs font-semibold text-white sm:text-sm">
          <span className="truncate">
            <span className="text-gold-400">50% Deposit Bonus.</span> Up to $40,000*<span className="max-sm:hidden"> tradable &amp; withdrawable</span>.
          </span>
          <a
            href={links.depositBonus}
            className="shrink-0 rounded-md bg-gold-400 px-2.5 py-1 text-xs font-bold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
          >
            Claim now
          </a>
        </div>
      </div>

      {/* Same width and side gutters as the page container (Section: max-w-7xl px-4/6/8) so the bar lines up with the content below. */}
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8" onMouseLeave={() => setOpenMenu(null)}>
        {/* p-2.5 gives the CTA / menu button an equal 10px on top, right and bottom; the logo gets the same 16px all round. */}
        <div
          className={`flex items-center gap-3 rounded-2xl border bg-white p-2.5 transition-[box-shadow,border-color] duration-300 ${
            solid ? "border-line shadow-[0_14px_34px_-18px_rgb(22_11_38/0.45)]" : "border-white shadow-[0_10px_30px_-20px_rgb(22_11_38/0.35)]"
          }`}
        >
          <a href={links.home} className="ml-1.5 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700" aria-label="Pipze home">
            <Image src="/images/logo-dark.svg" alt="Pipze" width={166} height={40} priority className="h-8 w-auto" />
          </a>

          <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
            <div className="flex items-center">
              {nav.map((group) => {
                const isOpen = openMenu === group.label;
                return (
                  <div key={group.label} onMouseEnter={() => setOpenMenu(group.label)}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenMenu(isOpen ? null : group.label)}
                      onFocus={() => setOpenMenu(group.label)}
                      className={`flex min-h-10 items-center gap-1 rounded-lg px-1.5 text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-brand-700 ${
                        isOpen ? "text-brand-700" : "text-ink/75 hover:text-ink"
                      }`}
                    >
                      {group.label}
                      <Chevron className={`size-3 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                );
              })}
            </div>
          </nav>

          <div className="ml-auto hidden items-center gap-2 xl:ml-0 sm:flex">
            <a
              href={links.login}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap text-ink transition hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 xl:px-2"
            >
              Client Login
            </a>
            <a
              href={links.register}
              target="_blank"
              rel="noopener noreferrer"
              className="group/open inline-flex min-h-11 items-center gap-2 rounded-full bg-gold-400 px-5 text-sm font-bold whitespace-nowrap text-brand-950 shadow-[0_10px_24px_-12px_rgb(245_191_18/0.9)] transition hover:bg-gold-500 active:bg-gold-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 xl:px-4"
            >
              Open Live Account
              <svg aria-hidden viewBox="0 0 20 20" className="size-4 transition group-hover/open:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 10h12m-5-5 5 5-5 5" />
              </svg>
            </a>
          </div>

          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen(true)}
            className="ml-auto grid size-11 place-items-center rounded-xl border border-line bg-white text-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-brand-700 sm:ml-0 xl:hidden"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {nav.map((group) => {
          const isOpen = openMenu === group.label;
          // Tabs only when every column has its own title; untitled columns are one list split for layout, so merge them.
          const hasTabs = group.columns.length > 1 && group.columns.every((c) => c.title);
          const colIndex = hasTabs && activeColumn?.menu === group.label ? activeColumn.index : 0;
          const column = group.columns[Math.min(colIndex, group.columns.length - 1)];
          const items = hasTabs ? column.items : group.columns.flatMap((c) => c.items);
          return (
            <div
              key={group.label}
              className={`absolute inset-x-0 hidden xl:block ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
            >
              <div
                className={`mx-auto max-w-5xl origin-top px-8 pt-3 transition duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                  isOpen ? "translate-y-0 scale-100 opacity-100" : "-translate-y-3 scale-[0.98] opacity-0"
                }`}
              >
                <div className="relative rounded-[1.75rem] bg-line p-px shadow-[0_30px_80px_-30px_rgb(95_37_158/0.3)]">
                  <div
                    className="relative isolate grid grid-cols-[15rem_1fr] overflow-hidden rounded-[calc(1.75rem-1px)] bg-white"
                    onMouseMove={(e) => {
                      const box = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
                      e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
                    }}
                  >
                    {/* Cursor spotlight. */}
                    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(380px_circle_at_var(--mx,60%)_var(--my,0%),rgb(133_71_194/0.1),transparent_60%)]" />

                    {/* Left rail: one tab per section (hover to switch), CTAs at the bottom. */}
                    <div className="relative isolate flex flex-col overflow-hidden border-r border-ink/8 bg-gradient-to-b from-brand-500/10 to-surface-muted p-4">

                      <p className="px-3 pt-1 pb-3 font-display text-lg font-bold text-ink">{group.label}</p>
                      {hasTabs ? (
                        <ul className="space-y-1">
                          {group.columns.map((c, i) => {
                            const selected = i === colIndex;
                            return (
                              <li key={c.title ?? i}>
                                <button
                                  type="button"
                                  onMouseEnter={() => setActiveColumn({ menu: group.label, index: i })}
                                  onFocus={() => setActiveColumn({ menu: group.label, index: i })}
                                  onClick={() => setActiveColumn({ menu: group.label, index: i })}
                                  aria-pressed={selected}
                                  className={`group/tab flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition duration-300 focus-visible:outline-2 focus-visible:outline-brand-700 ${
                                    selected ? "bg-white text-brand-700 shadow-sm" : "text-ink/65 hover:bg-white/70 hover:text-ink"
                                  }`}
                                >
                                  <span className="flex items-center gap-2.5">
                                    <span className={`size-1.5 rounded-full transition ${selected ? "bg-gold-400 shadow-[0_0_10px_2px_rgb(253_206_42/0.6)]" : "bg-ink/20"}`} />
                                    {c.title ?? group.label}
                                  </span>
                                  <span className={`text-[11px] font-medium ${selected ? "text-brand-700" : "text-ink/45"}`}>{c.items.length}</span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      ) : (
                        <p className="px-3 text-xs text-muted">{items.length} pages</p>
                      )}
                      <div className="mt-auto flex flex-col gap-1.5 pt-6">
                        <a
                          href={links.register}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/cta inline-flex min-h-10 items-center justify-between rounded-full bg-gold-400 pr-1.5 pl-4 text-sm font-semibold text-brand-950 transition hover:bg-gold-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                        >
                          Open Live Account
                          <span className="grid size-7 place-items-center rounded-full bg-brand-950 text-gold-400 transition group-hover/cta:translate-x-0.5">
                            <Chevron className="size-3.5 -rotate-90" />
                          </span>
                        </a>
                        <a
                          href={links.login}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-10 items-center justify-center rounded-full text-sm font-medium text-brand-700 transition hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-700"
                        >
                          Client Login
                        </a>
                      </div>
                    </div>

                    {/* Right: the selected section's links; re-keyed so they animate in on every switch. */}
                    <div key={`${group.label}-${colIndex}-${isOpen}`} className="min-h-[19rem] p-5">
                      {hasTabs && column.title && (
                        <p className="mb-3 flex items-center gap-2 px-3 text-[11px] font-semibold tracking-[0.2em] text-brand-700 uppercase">
                          <span className="h-px w-4 bg-gradient-to-r from-brand-700 to-transparent" />
                          {column.title}
                        </p>
                      )}
                      <ul className="grid grid-cols-2 gap-1">
                        {items.map((item, i) => (
                          <li
                            key={item.href + item.label}
                            className="animate-pass-in motion-reduce:animate-none"
                            style={{ animationDelay: `${Math.min(i * 35, 350)}ms` }}
                          >
                            <a
                              href={item.href}
                              className="group/item flex h-full flex-col rounded-xl px-3 py-2.5 transition duration-300 hover:bg-brand-700/[0.06] focus-visible:outline-2 focus-visible:outline-brand-700"
                            >
                              <span className="flex items-center gap-2 text-sm font-semibold text-ink transition duration-300 group-hover/item:text-brand-700">
                                {item.label}
                                {item.badge && (
                                  <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-brand-950 uppercase">{item.badge}</span>
                                )}
                                <Chevron className="size-3 -translate-x-1 -rotate-90 text-brand-700 opacity-0 transition duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-muted transition group-hover/item:text-ink/80">{item.desc}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className={`fixed inset-0 z-50 xl:hidden ${drawerOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className={`absolute inset-0 bg-ink/35 backdrop-blur-sm transition-opacity duration-300 ${drawerOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-line bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-18 items-center justify-between bg-brand-700 px-5">
            <Image src="/images/logo-on-purple.svg" alt="Pipze" width={150} height={36} className="h-9 w-auto" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold-400"
            >
              <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
            {nav.map((group) => {
              const isOpen = drawerSection === group.label;
              return (
                <div key={group.label} className="border-b border-line">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setDrawerSection(isOpen ? null : group.label)}
                    className="flex min-h-12 w-full items-center justify-between px-3 text-left text-base font-semibold text-ink"
                  >
                    {group.label}
                    <Chevron className={`text-brand-700 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="overflow-hidden">
                      {group.columns.flatMap((c) => c.items).map((item) => (
                        <li key={item.href + item.label}>
                          <a href={item.href} className="flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm text-muted hover:bg-brand-700/5 hover:text-brand-700">
                            {item.label}
                            {item.badge && <span className="rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold text-brand-950 uppercase">{item.badge}</span>}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </nav>
          <div className="grid grid-cols-2 gap-3 border-t border-line p-5">
            <a href={links.login} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-700/30 text-sm font-semibold text-brand-700 hover:border-brand-700/60 hover:bg-brand-700/5">
              Client Login
            </a>
            <a href={links.register} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-gold-400 text-sm font-bold text-brand-950 hover:bg-gold-300">
              Open Live Account
            </a>
          </div>
        </aside>
      </div>
    </header>
  );
}
