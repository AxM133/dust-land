import Image from "next/image";
import Link from "next/link";
import Chevron from "@/components/Chevron";
import MobileMenu from "@/components/MobileMenu";
import { navLinks } from "@/data/navigation";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 px-4 pt-[30px] xl:pt-6">
      <div className="relative mx-auto flex max-w-page items-center justify-center xl:justify-between">
        <Link href="/">
          <Image
            src="/images/logo.svg"
            alt="Dust Land"
            width={282}
            height={152}
            loading="eager"
            className="h-auto w-[130px] xl:w-[282px]"
          />
        </Link>

        <nav className="hidden text-xl font-bold uppercase xl:flex">
          <Chevron className="fill-surface stroke-muted" />

          <div className="flex h-[50px] items-center border-y border-muted bg-surface pr-[25px]">
            {navLinks.map((link) => (
              <div key={link.href} className="flex items-center">
                <Link
                  href={link.href}
                  className="px-4 transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
                <Chevron className="fill-none stroke-muted-dark" />
              </div>
            ))}

            <div className="px-4 text-muted">
              <span className="text-white text-shadow-[0px_0px_20px_rgba(255,255,255,0.7)]">
                Eng
              </span>
              <span className="text-muted-dark"> / </span>
              <span>Ru</span>
            </div>
          </div>

          <div className="relative -ml-[25px] drop-shadow-[0px_4px_50px_#ff8e3d]">
            <Link
              href="/#register"
              className="flex h-[50px] items-center bg-accent px-[41px] [clip-path:polygon(25px_0,calc(100%-25px)_0,100%_50%,calc(100%-25px)_100%,25px_100%,0_50%)]"
            >
              Play the Beta
            </Link>
          </div>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
