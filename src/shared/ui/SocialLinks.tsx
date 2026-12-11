import Image from "next/image";
import { socials } from "@/shared/config";

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-[10px]">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="transition-opacity hover:opacity-70"
        >
          <Image
            src={`/images/socials/${social.name}.svg`}
            alt=""
            width={42}
            height={42}
          />
        </a>
      ))}
    </div>
  );
}
