import { ReactElement } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
const icon =
  "https://static.wixstatic.com/media/1447a3_c8937dffbea1445da66866e156c1fbb4~mv2.png/v1/fill/w_158,h_164,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/image_2024-07-18_154148431-removebg-preview.png";

export default function Navbar(): ReactElement {
  const pathname = usePathname();

  return (
    <nav>
      <div className="p-4">
        <div
          className="container mx-auto flex w-fit flex-row items-center justify-between rounded-lg border-[1px] border-white/25 bg-blue-950/80 px-8 py-2"
          style={{ backdropFilter: "blur(2px)" }}
        >
          <div className="relative flex flex-row items-center rounded-lg bg-white p-1 pr-2 text-black">
            <div className="relative h-[40px] w-[40px] flex-col items-center">
              <Image
                alt="icon"
                className="absolute z-10 h-full w-full rounded-full"
                height={50}
                src={icon}
                width={50}
              />
            </div>
            <span className="ml-2 font-bold font-montserrat text-xl">
              YOU-Oceans
            </span>
          </div>
          <div className="w-[30vw]" />
          <div className="relative flex flex-row gap-4 text-base font-extralight text-white">
            {[
              { name: "Home", href: "/" },
              { name: "Demo", href: "/demo" },
              { name: "About", href: "/about" },
              { name: "Acknowledgements", href: "/acknowledgements" },
              { name: "Contact", href: "/contact" },
              { name: "More", href: "/more" },
            ].map(({ name, href }) => (
              <Link
                key={name}
                className="transition-all ease-in-out hover:scale-105"
                href={href}
              >
                <div
                  className={`cursor-pointer ${
                    pathname === href ? "glow" : "opacity-50"
                  }`}
                >
                  {name}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
