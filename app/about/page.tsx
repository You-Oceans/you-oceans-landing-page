"use client";

import { ReactElement, useRef, useState } from "react";
import Navbar from "../_component/Navbar";
import Footer from "../_component/Footer";

export default function AboutPage(): ReactElement {
  const [scroll, setScroll] = useState(0);
  const page = useRef<HTMLDivElement>(null);

  return (
    <div
      className="h-screen w-full overflow-y-scroll bg-[#000047] font-sf text-white"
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
        src="../loop.webm"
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
        <div className="container mx-auto flex min-h-screen flex-col items-center gap-8 py-20">
          <h1 className="mb-4 text-5xl font-bold">About YOU-Oceans</h1>

          <div
            className="flex w-full max-w-4xl flex-col items-center gap-8 rounded-lg bg-black/50 p-4 md:flex-row md:items-start"
            style={{ backdropFilter: "blur(4px)" }}
          >
            <img
              alt="Artash Nath"
              className="h-48 w-48 rounded-lg border-2 border-white/25 object-cover"
              src="https://media.licdn.com/dms/image/v2/D5603AQHhwG1CwjEx1A/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1694727082018?e=2147483647&v=beta&t=alLnAjYauqJ0x3jCGwH60gdxeQoG742Y2K9DQv4BEVM"
            />
            <div className="flex flex-col gap-2 text-lg font-light">
              <h2 className="text-2xl font-semibold">Artash Nath</h2>
              <p className="font-medium">Founder, YOU-Oceans | Student @ Stanford University</p>
              <p>
                My work spans the frontiers of oceans, space exploration, robotics,
                pandemics, and AI, focusing on solving intergenerational challenges
                with cutting-edge algorithms, advanced computations, and big data.
                I&apos;ve shared my expertise through 80+ talks at prestigious conferences,
                including the UN Ocean Conference, and the American Geophysical Union.
              </p>
              <p>
                LinkedIn:{" "}
                <a className="underline hover:opacity-80" href="https://www.linkedin.com/in/artash-nath/">
                  www.linkedin.com/in/artash-nath/
                </a>
              </p>
              <p>
                Personal Site:{" "}
                <a className="underline hover:opacity-80" href="https://www.ArtashNath.com">
                  www.ArtashNath.com
                </a>
              </p>
            </div>
          </div>

          <div className="max-w-4xl space-y-6 text-lg font-light">
            <h2 className="pt-8 text-3xl font-bold">Mission</h2>
            <p>
              YOU-OCEANS is dedicated to the conservation and protection of marine
              mammal populations by leveraging cutting-edge technology and data-driven
              insights. Our mission is to monitor and mitigate the impacts of human
              activities on marine life, providing actionable information to
              policymakers, NGOs, and intergovernmental organizations to develop and
              implement effective conservation strategies.
            </p>

            <h2 className="pt-8 text-3xl font-bold">The Challenge</h2>
            <p>
              Increased industrialization of oceans for trade, offshore energy,
              commercial fishing, and possibly deep-sea mining in future are leading to
              increased underwater noise pollution. The noise impacts the ability of
              marine mammals to use sound to communicate, migrate, reproduce, and care
              for their young, leading to stress, collision with ships and mortality.
              Combined with ocean acidification and climate change pressures, it has
              put 25% of marine mammals at risk of extinction, according to the
              International Union for the Conservation of Nature (IUCN). 6 out of the
              13 great whale species are endangered.
            </p>
            <p>
              Nutrient-rich whale poop fertilizes the ocean surface leading to
              phytoplankton blooms that feed billions of fish while capturing carbon
              from the atmosphere. The decline in whale populations destabilizes the
              ocean and climate ecosystems and threatens fisheries, coral reefs and the
              food chain. It hurts coastal and indigenous communities that rely on them
              for economies, tourism and sustenance.
            </p>

            <h2 className="pt-8 text-3xl font-bold">Our Solution</h2>
            <p>
              A three-step solution is proposed through You-OCEANS. First, identify
              ocean hotspots where global shipping superhighways overlap with global
              whale superhighways used to migrate between feeding and breeding grounds.
              Then, create and apply artificial intelligence algorithms to acoustic
              data from hydrophone networks in these hotspots to detect the presence of
              endangered marine mammals. Second, crowdsource and combine data from
              multiple hydrophones and other assets in hotspots to understand the
              movements and behaviour of marine mammals. Third, support conservation
              measures to reduce the impact of anthropogenic activities on marine
              mammals, such as sending text alerts when the presence of endangered
              whales is detected or temporary movement of shipping lanes. Low-cost
              hydrophones could be tested and deployed where no hydrophones are found
              near the ocean hotspots. An interactive portal will be created where
              analysis from different oceanic regions will be posted.
            </p>

            <h2 className="pt-8 text-3xl font-bold">Innovation</h2>
            <p>
              At present, monitoring endangered marine mammals and their behaviour is
              done through visual observations from drones, planes, boats and spotting
              scopes. This method requires presence near the coast or in the ocean,
              during the daytime, when whales are surfacing, and planning, equipment
              and trained researchers. The researchers and their vehicles have to
              respect maritime boundaries, as the migration path of whales cuts across
              borders.
            </p>
            <p>
              YOU-OCEANS uses hydrophone data to continuously detect endangered whales
              day and night, from remote and even when whales are underwater. The AI
              algorithm would not require dedicated researchers to make a detection.
              This information could automatically be sent out as a text alert. It
              would protect the whales as countries like Canada and the USA have
              policies to temporarily close crab fisheries when endangered whales, such
              as the Right Whales, are detected. Continuous monitoring of networks of
              hydrophones would give advance warnings to officials and fisherpeople.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
