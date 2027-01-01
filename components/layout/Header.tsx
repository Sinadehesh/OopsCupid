"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, LogIn, LogOut, BookOpen } from "lucide-react";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import ProductMenu from "@/components/offers/ProductMenu";
import QuickExit from "@/components/private/QuickExit";
import { isDiscreetPath } from "@/lib/private/discreet";
import { shopUrl } from "@/lib/shop";
import { trackShopClick } from "@/lib/track";

// Tests and programmes first; games and the daily challenge last (Dec 4).
const navLinks = [
  { label: "All Tests", href: "/quizzes", title: "All Tests" },
  { label: "Him", href: "/him", title: "Him Hub" },
  { label: "Me", href: "/me", title: "Me Hub" },
  { label: "Friends", href: "/friends", title: "Friends Hub" },
  { label: "Programmes", href: "/workbook", title: "Guided Programmes" },
  { label: "Guides", href: "/articles", title: "Guides & Articles" },
  // Games left the top nav on Dec 8, 2026 (docs/growth/PANEL.md): they stay in
  // the homepage's "Just for fun" band and the footer.
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { data: session, status } = useSession();

  // OopsCupid Private (app/private) gets a quiet header of its own: no quiz nav, no account menu.
  if (pathname?.startsWith("/private")) {
    return (
      <header
        className="sticky top-0 z-50 w-full border-b border-[#D9D3C7] bg-[#F6F3EC]/95 backdrop-blur print:hidden"
        style={{ fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3.5">
          <Link href="/private" className="flex items-baseline gap-1.5" aria-label="OopsCupid Private: all checks">
            <span className="text-[17px] font-semibold tracking-[-0.01em] text-[#1B2233]">OopsCupid</span>
            <span className="text-[19px] italic text-[#9C7A3C]" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Private
            </span>
          </Link>
          {/* Subjects someone may need to keep private get a Quick exit instead of links (lib/private/discreet.ts). */}
          {isDiscreetPath(pathname) ? (
            <QuickExit />
          ) : (
            <nav className="flex items-center gap-5 text-[14px] text-[#5B6272]" aria-label="OopsCupid Private">
              <Link href="/private" className="hover:text-[#1B2233]">Checks</Link>
              <Link href="/restore" className="hover:text-[#1B2233]">Restore</Link>
            </nav>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b-[2.5px] border-[#1A1033] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-1 px-2 py-2 min-[365px]:px-4 sm:px-6 sm:py-3 xl:px-10">

        {/* Left: Logo & Wordmark */}
        <Link
          href="/"
          aria-label="OopsCupid: Free Relationship Quizzes and Red Flag Analysis"
          className="flex items-center gap-[4px] group"
        >
          <Image
            src="/logo.png"
            alt="OopsCupid Logo"
            width={32}
            height={32}
            className="hidden min-[350px]:block mr-1 rounded-sm object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <span
            className="text-[23px] font-black tracking-[-0.04em] text-[#1A1033] transition-colors duration-200"
            style={{ fontFamily: "var(--font-nunito), system-ui, sans-serif" }}
          >
            Oops
          </span>
          <span
            className="text-[23px] tracking-[-0.02em] text-[#FF4FA3] transition-colors duration-200 group-hover:text-[#E0368A]"
            style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            Cupid
          </span>
        </Link>

        {/* Center/Right: Desktop Nav */}
        <div className="hidden xl:flex items-center gap-1">
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  title={link.title}
                  className={`rounded-full px-4 py-1.5 text-[15px] font-medium tracking-[-0.01em] transition-all duration-200
                    ${
                      isActive
                        ? "bg-[#F3ECEB] text-[#334B63]"
                        : "text-[#5E6E79] hover:bg-[#F3ECEB] hover:text-[#334B63]"
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
            {/* Merch left the top bar on Dec 9 (Panel: an exit to another site on every page).
                It stays in the phone menu, the footer and the homepage. */}
          </nav>

          {/* Auth: Desktop */}
          <div className="ml-3 pl-3 border-l border-[rgba(51,75,99,0.12)] flex items-center">
            {status === "loading" ? (
              <div className="w-8 h-8 rounded-full bg-[#F3ECEB] animate-pulse" />
            ) : session ? (
              <div className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-[#F3ECEB] transition-all duration-200"
                  aria-label="Account menu"
                >
                  {session.user?.image ? (
                    <Image
                      src={session.user.image}
                      alt={session.user.name ?? "User"}
                      width={28}
                      height={28}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#FFB8A1] flex items-center justify-center text-white text-xs font-bold">
                      {session.user?.name?.[0] ?? "?"}
                    </div>
                  )}
                  <span className="text-[14px] font-medium text-[#334B63] max-w-[100px] truncate">
                    {session.user?.name?.split(" ")[0]}
                  </span>
                </button>

                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute right-0 top-full mt-2 z-20 w-52 rounded-2xl bg-white shadow-xl border border-[rgba(51,75,99,0.1)] py-2 overflow-hidden">
                      <div className="px-4 py-3 border-b border-[rgba(51,75,99,0.08)]">
                        <p className="text-[13px] font-semibold text-[#334B63] truncate">{session.user?.name}</p>
                        <p className="text-[12px] text-[#8A9BA8] truncate">{session.user?.email}</p>
                      </div>
                      <Link
                        href="/workbook"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#5E6E79] hover:bg-[#F9F4F4] hover:text-[#334B63] transition-colors"
                      >
                        <BookOpen className="w-4 h-4" />
                        My Workbook
                      </Link>
                      <button
                        onClick={() => { setDropdownOpen(false); signOut({ callbackUrl: "/" }); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-[14px] text-[#C0756A] hover:bg-[#FFF4F2] transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-full px-4 py-1.5 bg-[#334B63] text-white text-[14px] font-semibold hover:bg-[#2A3D52] transition-all duration-200 shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                Sign in
              </Link>
            )}
          </div>
        </div>

        <ProductMenu onOpen={() => { setMobileOpen(false); setDropdownOpen(false); }} />

        {/* Mobile, right side: auth + hamburger */}
        <div className="flex xl:hidden items-center gap-1">
          {status !== "loading" && (
            session ? (
              <Link href="/workbook" className="hidden min-[380px]:flex items-center">
                {session.user?.image ? (
                  <Image
                    src={session.user.image}
                    alt={session.user.name ?? "User"}
                    width={28}
                    height={28}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="w-7 h-7 rounded-full bg-[#FFB8A1] flex items-center justify-center text-white text-xs font-bold">
                    {session.user?.name?.[0] ?? "?"}
                  </div>
                )}
              </Link>
            ) : (
              // On a phone the header's one button is taking a test, not
              // signing in: nobody arriving from TikTok has an account yet.
              // Sign in stays in the menu.
              <Link
                href="/quizzes"
                className="hidden min-[450px]:flex items-center gap-1.5 rounded-full px-3.5 py-1.5 bg-[#FF4FA3] text-white text-[13px] font-black border-2 border-[#1A1033] shadow-[2px_2px_0_#1A1033] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
              >
                Free tests
              </Link>
            )
          )}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex rounded-full p-2 text-[#5E6E79] hover:bg-[#F3ECEB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="flex flex-col border-t border-[rgba(51,75,99,0.08)] bg-[#F9F4F4] px-6 pb-6 pt-4 xl:hidden"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              title={link.title}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[16px] font-medium text-[#5E6E79] border-b border-[rgba(51,75,99,0.06)] last:border-0 hover:text-[#334B63] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={shopUrl("header-mobile")}
            target="_blank"
            rel="noopener"
            onClick={() => { trackShopClick("header-mobile"); setMobileOpen(false); }}
            className="py-3 text-[16px] font-medium text-[#5E6E79] border-b border-[rgba(51,75,99,0.06)] hover:text-[#334B63] transition-colors duration-200"
          >
            Shop the merch ↗
          </a>
          {session ? (
            <button
              onClick={() => { setMobileOpen(false); signOut({ callbackUrl: "/" }); }}
              className="mt-3 flex items-center gap-2 text-[15px] font-medium text-[#C0756A] hover:text-[#A0554A] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center gap-2 text-[15px] font-semibold text-[#334B63] hover:text-[#5A7492] transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Sign in
            </Link>
          )}
        </nav>
      )}
    </header>
  );
}
