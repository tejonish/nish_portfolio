import { useEffect, useState } from "react";

const lines = [
  "AI SYSTEMS ENGINEER",
  "MULTI-AGENT RAG",
  "GEOSPATIAL ML",
  "SIGNAL PROCESSING",
  "BACKEND SYSTEMS",
];

export default function IdentitySection() {

  const [visibleLines, setVisibleLines] =
    useState([]);

  useEffect(() => {

    let index = 0;

    const interval = setInterval(() => {

      setVisibleLines((prev) => [
        ...prev,
        lines[index],
      ]);

      index++;

      if (index >= lines.length) {
        clearInterval(interval);
      }

    }, 500);

    return () =>
      clearInterval(interval);

  }, []);

  return (

    <section
  className="
    relative
    z-30
    h-screen
    flex
    items-center
    px-[8vw]
  "
  style={{
    opacity:
      window.scrollY > window.innerHeight * 1.2
        ? 1
        : 0,

    transition:
      "opacity 1.5s ease",
  }}
>

      {/* GRID OVERLAY */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.04]
          pointer-events-none
        "
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize:
            "60px 60px",
        }}
      />

      {/* RADAR SWEEP */}
      <div
        className="
          absolute
          top-0
          left-0
          w-full
          h-[2px]
          bg-cyan-400/40
          animate-pulse
        "
      />

      <div
        className="
          grid
          md:grid-cols-2
          gap-20
          items-center
          w-full
        "
      >

        {/* LEFT */}

        <div>

          <p
            className="
              text-gray-500
              uppercase
              tracking-[8px]
              text-xs
              mb-6
            "
          >
            SYSTEM AUTHORIZATION
          </p>

          <h2
            className="
              text-5xl
              md:text-[7rem]
              font-black
              leading-none
              uppercase
            "
          >
            Identity
            <br />
            Verified
          </h2>

        </div>

        {/* RIGHT */}

        <div
          className="
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-md
            p-8
            rounded-2xl
          "
        >

          <div className="space-y-6">

            {visibleLines.map((line, index) => (

              <div
                key={index}
                className="
                  flex
                  items-center
                  gap-4
                  text-lg
                  tracking-[3px]
                  uppercase
                  animate-[fadeIn_0.8s_ease]
                "
              >

                <div
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_12px_rgba(34,211,238,0.9)]
                  "
                />

                <span className="text-gray-200">
                  {line}
                </span>

              </div>

            ))}

          </div>

          {/* STATUS */}

          <div
            className="
              mt-12
              pt-6
              border-t
              border-white/10
              text-sm
              tracking-[2px]
              uppercase
              text-gray-400
              space-y-3
            "
          >

            <div>
              STATUS : ACTIVE
            </div>

            <div>
              LOCATION : BENGALURU
            </div>

            <div>
              EXPERIENCE : 9+ MONTHS
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}