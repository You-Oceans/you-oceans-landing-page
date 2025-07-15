import { ReactElement } from "react";
import Image from "next/image";


const icon =
  "https://static.wixstatic.com/media/1447a3_c8937dffbea1445da66866e156c1fbb4~mv2.png/v1/fill/w_158,h_164,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/image_2024-07-18_154148431-removebg-preview.png";

export default function Footer(): ReactElement {
    return (
      <div
        className="container mx-auto mb-4 mt-8 rounded-lg border-t border-white/25 bg-blue-950/80 p-6 text-sm"
        style={{ backdropFilter: "blur(2px)" }}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-row items-center gap-4">
            <div className="relative flex h-[40px] w-[40px] flex-col items-center">
              <Image
                alt="icon"
                className="h-full w-full rounded-full"
                height={50}
                src={icon}
                width={50}
              />
            </div>
            <span className="font-bold font-montserrat text-xl">YOU-Oceans</span>
          </div>
  
          <div className="flex w-full sm:w-[300px] flex-col gap-2">
            <h2 className="font-bold">Follow my project!</h2>
            <input
              className="rounded-lg border-[1px] border-white/25 bg-black/25 px-2 py-1 outline-none"
              placeholder="Email"
              type="email"
            />
          </div>
  
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-bold">Contact</span>
              <a href="mailto:Artash@YOU-Oceans.com" className="font-extralight hover:underline">Artash@YOU-Oceans.com</a>
              <a href="mailto:Artash@Stanford.edu" className="font-extralight hover:underline">Artash@Stanford.edu</a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-bold">Socials</span>
              <a
                href="https://www.linkedin.com/in/artash-nath/"
                className="font-extralight hover:underline"
              >
                LinkedIn
              </a>
              <a href="https://www.ArtashNath.com" className="font-extralight hover:underline">ArtashNath.com</a>
            </div>
          </div>
        </div>
      </div>
    );
  }