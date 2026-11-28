import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#d8d1c6] bg-white px-6 py-12 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#6e2c2c]">
              Cendrel
            </span>
            <p className="mt-3 text-sm leading-6 text-[#55555c]">
              Helping local businesses grow through professional web development,
              Google Business Profile management, and local SEO.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="text-sm font-medium text-[#222225]">Pages</p>
            <nav className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="#services" className="transition hover:opacity-70">
                Services
              </Link>
              <Link href="#about" className="transition hover:opacity-70">
                About
              </Link>
              <Link href="#portfolio" className="transition hover:opacity-70">
                Portfolio
              </Link>
              <Link href="#faq" className="transition hover:opacity-70">
                FAQ
              </Link>
              <Link href="#contact" className="transition hover:opacity-70">
                Contact
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-medium text-[#222225]">Contact</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <a
                href="mailto:sam@getcendrel.com"
                className="transition hover:opacity-70"
              >
                sam@getcendrel.com
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-[#e5ded2] pt-6 text-xs text-[#8a8a91]">
          &copy; {currentYear} Cendrel. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
