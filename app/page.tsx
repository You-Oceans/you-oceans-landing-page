"use client";

import { type ReactElement } from "react";

import Link from "next/link";
import { useState, useRef } from "react";
import { GiEarthAmerica } from "react-icons/gi";
import { GoLaw, GoGear } from "react-icons/go";

import Navbar from "./_component/Navbar";
import Footer from "./_component/Footer";
import Icon from "./_component/Icon";


 



 function Thing(): ReactElement {
  return (
    <div className="container mx-auto flex flex-col items-center justify-center pt-36 pb-48 text-white">
      <div
        className="fade-in flex flex-col items-center justify-center gap-4 rounded-lg bg-black/50 px-8 py-6"
        style={{ backdropFilter: "blur(4px)" }}
      >
        <h1 className="text-6xl font-bold font-montserrat drop-shadow-lg">YOU-Oceans</h1>
        <p className="text-center text-2xl font-montserrat drop-shadow">
          AI and Acoustic Monitoring for Marine Mammal Conservation
        </p>
        <Link
          href="https://app.you-oceans.com"
          className="rounded-full border border-white/30 bg-blue-800/90 px-6 py-2 text-2xl font-semibold shadow-lg transition-all hover:scale-105 hover:bg-blue-700/90"
        >
          View Live Map
        </Link>
      </div>
    </div>
  );
}

export default function Page(): ReactElement {
  const [scroll, setScroll] = useState(0);
  const page = useRef<HTMLDivElement>(null);

  return (
    <div
      className="h-screen w-full overflow-y-scroll bg-[#000047] text-white font-montserrat"
      onScroll={(e) => {
        setScroll(e.currentTarget.scrollTop);
      }}
      ref={page}
    >
      <video
        autoPlay
        className="fixed z-0 h-full w-full object-cover"
        loop
        muted
        src="./loop.webm"
        style={{
          top: -scroll * 0.5,
          left: 0,
          maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 50%, transparent 100%)",
          backgroundColor: "#ffffff",
        }}
      />
      <div className="relative z-10">
        <Navbar />
        <Thing />
        <div className="flex w-full flex-row justify-center gap-4">
          <div className="flex w-full max-w-[80%] flex-row justify-center gap-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-row justify-center gap-4">
                <div className="grid grid-cols-3 w-full justify-center gap-4">
                  <Icon
                    content="We continuously gather data from open hydrophone networks worldwide, collecting underwater sound recordings in real-time. This data is converted into spectrograms for analysis."
                    text="Collecting Open Hydrophone Data"
                  >
                    <GiEarthAmerica size={50} />
                  </Icon>
                  <Icon
                    content="Using advanced machine learning algorithms, we analyze spectrogram data to detect and classify marine mammal calls and identify sources of ocean noise pollution."
                    text="Detecting Marine Mammal Calls and Ocean Noise Pollution Levels"
                  >
                    <GoGear size={50} />
                  </Icon>
                  <Icon
                    content="The analyzed data supports policymakers, NGOs, and intergovernmental organizations by offering critical insights into marine mammal movements and behavior."
                    text="Helping Policymakers, NGOs, and Intergovernmental Organizations"
                  >
                    <GoLaw size={50} />
                  </Icon>
                </div>
              </div>

              <div className="grid grid-cols-2 items-center">
                <div>
                  <h1 className="mb-4 text-4xl font-bold">Our Mission</h1>
                  <p>
                    At YOU-OCEANS, our mission is to safeguard marine mammal
                    populations and preserve oceanic ecosystems through
                    innovative technology and data-driven insights. By
                    leveraging AI and crowdsourced hydrophone data, we aim to
                    monitor and understand the impacts of human activities on
                    marine life. Our goal is to provide actionable information
                    to policymakers, NGOs, and intergovernmental organizations,
                    empowering them to develop and implement effective
                    conservation strategies. We are dedicated to fostering
                    global collaboration and raising awareness about the
                    importance of protecting our oceans for future generations.
                  </p>
                </div>

                <div className="relative h-[600px] w-full overflow-hidden">
                  <div
                    className="absolute right-[-10%] h-full w-[120%]"
                    style={{
                      maskImage:
                        "radial-gradient(ellipse 70% 50% at center, black 30%, transparent 100%)",
                      WebkitMaskImage:
                        "radial-gradient(ellipse 70% 50% at center, black 30%, transparent 100%)",
                      background: `radial-gradient(ellipse, transparent 10%, #000047 70%), url(/whale.png)`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
