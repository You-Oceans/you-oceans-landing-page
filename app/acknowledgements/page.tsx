"use client";

import { ReactElement } from "react";
import Navbar from "../_component/Navbar";
import Footer from "../_component/Footer";

export default function AcknowledgementsPage(): ReactElement {
  return (
    <div className="min-h-screen w-full overflow-y-scroll bg-[#000047] font-sf text-white">
      <div className="relative z-10">
        <Navbar />
        <div className="container mx-auto flex min-h-screen flex-col items-center gap-8 py-20">
          <h1 className="mb-4 text-5xl font-bold">Acknowledgements</h1>

          <div className="max-w-4xl space-y-6 text-lg font-light">
            <p>
              YOU-OCEANS is an organization dedicated to marine conservation. While governments and conservation efforts are often limited by national boundaries, marine mammals do not respect these borders. Partnering with institutions across the globe, YOU-OCEANS aims to protect marine life on an international scale. Our work would not be possible without the support of our partners and collaborators.
            </p>

            <h2 className="pt-8 text-3xl font-bold">Funding</h2>
            <div className="flex flex-row items-start gap-4">
              <img
                alt="RISE For The World"
                className="h-20 w-20 rounded-md object-contain"
                src="https://images.ctfassets.net/0t98t0c4kteu/2OvSR9wnexMaenAbXLStJS/4307e881f25ca119a75c825fceb705a4/Screen_Shot_2021-10-22_at_4.59.47_PM.png"
              />
              <p>
                We thank RISE For The World for their support through The Eric and Wendy Schmidt Fund for Strategic Innovation and the Rhodes Trust Horizon Fund. This grant, provided as part of the RISE Entrepreneurship Fund, has helped us launch YOU-OCEANS and take the first steps towards achieving our mission of protecting marine life through advanced technology and data-driven insights.
              </p>
            </div>

            <h2 className="pt-8 text-3xl font-bold">Hydrophone Stations</h2>
            <div className="flex flex-row items-start gap-4">
              <img
                alt="MBARI"
                className="h-20 w-20 rounded-md object-contain"
                src="https://yt3.googleusercontent.com/SiGcyDJKrgtflOMNm3cBVGor5C5qzwKgv4Ao73upVewpTUAVvgdi8tCSgJS7I1noyBydAivl=s900-c-k-c0x00ffffff-no-rj"
              />
              <p>
                Thank you to the Monterey Bay Aquarium Research Institute (MBARI) for making their hydrophone data from Monterey Bay open source, and for their numerous notebooks and resources in the Pacific Sound project, which have greatly inspired our work.
              </p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
