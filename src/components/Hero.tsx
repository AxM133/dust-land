import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";

export default function Hero() {
  return (
    <section className="flex min-h-[505px] flex-col xl:h-svh xl:max-h-[1000px] xl:min-h-[720px]">
      <div className="flex flex-1 items-center justify-center px-4 pt-[94px] xl:pt-[120px]">
        <h1 className="text-center text-[32px] leading-[0.9] font-extrabold uppercase sm:text-6xl md:text-8xl">
          <span className="block text-accent">Try to</span>
          <span className="block text-shadow-[0px_2px_50px_rgb(255_255_255/0.3)]">
            Survive
          </span>
        </h1>
      </div>

      <p className="mx-auto mb-3 max-w-[300px] text-center text-sm leading-[1.2] font-bold uppercase xl:mb-4 xl:max-w-[519px] xl:text-[26px]">
        Join the Beta Test Right Now and Win valuable prizes!
      </p>

      <div className="grid [--cut:23px] xl:grid-cols-3 xl:gap-3.5 xl:[--cut:40px]">
        <div className="hidden h-[118px] items-center justify-center bg-plate cut-top-right xl:flex min-[1880px]:justify-start min-[1880px]:gap-5 min-[1880px]:px-[39px]">
          <span className="hidden text-4xl font-bold uppercase min-[1880px]:block">
            Socials
          </span>
          <SocialLinks />
        </div>

        <Link
          href="/#register"
          className="cut-top flex h-[68px] items-center justify-center bg-cta text-xl font-bold uppercase xl:h-[118px] xl:text-4xl"
        >
          Register for Beta
        </Link>

        <div className="flex h-[68px] items-center justify-center bg-plate text-base leading-[1.1] font-bold text-silver uppercase xl:cut-top-left xl:h-[118px] xl:text-3xl">
          February 21-23th, 2023
        </div>
      </div>
    </section>
  );
}
