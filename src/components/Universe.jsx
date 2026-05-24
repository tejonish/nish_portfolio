import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import Cursor from "./Cursor";
import { ambient, hover, click } from "../utils/sound";

/* ======================================================
   CAMERA
====================================================== */

function CameraRig({ progress }) {

    const { camera } = useThree();

    useFrame((state, delta) => {

        camera.position.z +=
            (8 - camera.position.z)
            * delta * 2;

        camera.position.x =
            Math.sin(
                state.clock.elapsedTime * 0.2
            ) * 0.08;

        camera.position.y =
            Math.cos(
                state.clock.elapsedTime * 0.18
            ) * 0.05;

        camera.lookAt(0, 0, 0);

    });

    return null;
}

/* ======================================================
   STARS
====================================================== */

function Stars() {

    const starsRef = useRef([]);

    useFrame((state, delta) => {

        starsRef.current.forEach((star) => {

            if (!star) return;

            star.position.z += delta * 0.08;

            if (star.position.z > 2) {

                const angle =
                    Math.random() * Math.PI * 2;

                const radius =
                    Math.random() * 260;

                star.position.x =
                    Math.cos(angle) * radius;

                star.position.y =
                    Math.sin(angle) * radius;

                star.position.z = -420;
            }

        });

    });

    return (
        <>
            {[...Array(900)].map((_, i) => {

                const angle =
                    Math.random() * Math.PI * 2;

                const radius =
                    Math.random() * 260;

                return (
                    <mesh
                        key={i}
                        ref={(el) =>
                            (starsRef.current[i] = el)
                        }
                        position={[
                            Math.cos(angle) * radius,
                            Math.sin(angle) * radius,
                            -Math.random() * 420,
                        ]}
                    >

                        <sphereGeometry
                            args={[0.06, 4, 4]}
                        />

                        <meshBasicMaterial
                            color="#dff6ff"
                            transparent
                            opacity={0.9}
                        />

                    </mesh>
                );
            })}
        </>
    );
}

/* ======================================================
   INTRO
====================================================== */

function IntroText() {

    const titleRef = useRef();

    const [bootText, setBootText] =
        useState("");

    const [displayText, setDisplayText] =
        useState("");

    useEffect(() => {



        const text =
            "TRANSMISSION INITIALIZING...";

        let index = 0;

        const interval = setInterval(() => {

            setBootText(
                text.slice(0, index)
            );

            index++;

            if (index > text.length) {
                clearInterval(interval);
            }

        }, 28);

        const original = "NISHANTH B";

        const glitchChars =
            "アイウエオカキ未来01001<>[]{}!<>-_\\/[]{}—=+*^?#__";

        gsap.fromTo(
            titleRef.current,
            {
                opacity: 0,
                y: 60,
                filter: "blur(10px)",
            },
            {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "power3.out",
            }
        );

        const runGlitch = () => {

            let iterations = 0;

            const interval = setInterval(() => {

                const newText =
                    original
                        .split("")
                        .map((letter, index) => {

                            if (index < iterations) {
                                return original[index];
                            }

                            return glitchChars[
                                Math.floor(
                                    Math.random() *
                                    glitchChars.length
                                )
                            ];

                        })
                        .join("");

                setDisplayText(newText);

                iterations += 0.35;

                if (iterations >= original.length) {

                    clearInterval(interval);

                    setDisplayText(original);
                }

            }, 75);

        };

        setTimeout(() => {

            setDisplayText("NISHANTH B");

            setTimeout(() => {

                runGlitch();

            }, 800);

        }, 1200);

        return () => {
            clearInterval(interval);
        };

    }, []);

    return (
        <div
            className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                z-20
                pointer-events-none
            "
        >

            <div className="text-center relative z-30">

                <p
                    className="
                        text-gray-500
                        tracking-[10px]
                        uppercase
                        mb-8
                        text-xs
                    "
                >
                    {bootText}
                </p>

                <div className="crt-container">

                    {/* RED RGB */}
                    <h1
                        className="
                            crt-red
                            text-6xl
                            md:text-[9rem]
                            font-black
                            tracking-[18px]
                            uppercase
                        "
                    >
                        {displayText}
                    </h1>

                    {/* CYAN RGB */}
                    <h1
                        className="
                            crt-cyan
                            text-6xl
                            md:text-[9rem]
                            font-black
                            tracking-[18px]
                            uppercase
                        "
                    >
                        {displayText}
                    </h1>

                    {/* MAIN */}
                    <h1
                        ref={titleRef}
                        className="
                            crt-main
                            text-white
                            text-6xl
                            md:text-[9rem]
                            font-black
                            tracking-[18px]
                            uppercase
                        "
                    >
                        {displayText}
                    </h1>

                    {/* CRT */}
                    <div className="crt-lines" />

                    <div className="crt-tear" />

                </div>

            </div>

        </div>
    );
}

/* ======================================================
   ABOUT
====================================================== */

function AboutSection({ progress }) {

    return (
        <section
            className="
                relative
                z-20
                min-h-screen
                flex
                items-center
                px-[10vw]
            "
            style={{
                opacity:
                    progress > 0.08 ? 1 : 0,

                transform:
                    progress > 0.08
                        ? "translateY(0px)"
                        : "translateY(220px)",

                transition:
                    "all 1.2s ease",
            }}
        >


            <div

                className="
                        group
                        card-shine
                        float-1

                        relative
                        overflow-hidden

                        max-w-5xl

                        backdrop-blur-2xl

                        border
                        border-cyan-400/30

                        bg-gradient-to-br
                        from-cyan-500/[0.08]
                        via-black
                        to-purple-500/[0.08]

                        rounded-[40px]

                        p-10
                        md:p-16

                        hover:-translate-y-4
                        hover:border-cyan-400/80
                        hover:shadow-[0_0_120px_rgba(34,211,238,0.28)]

                        transition-all
                        duration-700
                    "


            >


                <div
                    className="
                            absolute
                            w-72
                            h-72
                            rounded-full

                            bg-cyan-400/20

                            blur-3xl

                            top-[-120px]
                            right-[-100px]

                            opacity-80

                            group-hover:scale-150

                            transition-all
                            duration-1000

                            pointer-events-none
                        "
                />


                <div
                    className="
                            absolute
                            w-72
                            h-72
                            rounded-full

                            bg-purple-400/15

                            blur-3xl

                            bottom-[-120px]
                            left-[-100px]

                            opacity-70

                            group-hover:scale-150

                            transition-all
                            duration-1000

                            pointer-events-none
                        "
                />





                <p
                    className="
                        text-gray-500
                        uppercase
                        tracking-[8px]
                        text-xs
                        mb-6
                    "
                >
                    ABOUT ME
                </p>

                <h2
                    className="
                        text-4xl
                        md:text-7xl
                        font-black
                        leading-tight
                        uppercase
                        mb-10
                    "
                >
                    AI Engineer
                    Building
                    Intelligent
                    Systems
                </h2>

                <p
                    className="
                        text-gray-300
                        text-lg
                        leading-[2]
                        max-w-4xl
                    "
                >
                    AI/ML Engineer with experience building production-ready systems across Multi-Agent RAG pipelines,
                    Geospatial Machine Learning,
                    Deep Learning systems, semantic search,
                    and intelligent backend architectures.

                    Passionate about building AI that solves real-world problems at scale.
                </p>


                <div className="flex flex-wrap gap-4 mt-12">

                    {["Python",
                        "C#",
                        "Java",
                        "C++",
                        "LLMs",
                        "RAG",
                        "Multi-Agent AI",
                        "LangChain",
                        "FAISS",
                        "TensorFlow",
                        "XGBoost",
                        "CNN",
                        "GAN",
                        "NLP",
                        "FastAPI",
                        "Docker",
                        "CI/CD",
                        "PostgreSQL",
                        "JWT",
                        "OAuth",
                        "GCP",
                        "Gemini",
                        "Streamlit",
                    ].map((item) => (

                        <div
                            key={item}
                            className="
                px-5
                py-3
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-400/5
                text-cyan-300
                text-sm
                tracking-[2px]
                uppercase

                hover:bg-cyan-400/20
                hover:scale-105

                transition-all
                duration-500
            "
                        >
                            {item}
                        </div>

                    ))}

                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-14">

                    <div
                        className="
            backdrop-blur-xl
            border
            border-cyan-400/20
            bg-cyan-400/5
            rounded-3xl
            p-8
            float-2

            hover:scale-105
            transition-all
            duration-500
        "
                    >
                        <h3 className="text-5xl font-black text-cyan-300">
                            30%
                        </h3>

                        <p className="text-gray-400 mt-3 uppercase tracking-[4px] text-xs">
                            Faster AI Systems
                        </p>
                    </div>

                    <div
                        className="
                            backdrop-blur-xl
                            border
                            border-purple-400/20
                            bg-purple-400/5
                            rounded-3xl
                            p-8
                            float-3

                            hover:scale-105
                            transition-all
                            duration-500
                        "
                    >

                        <h3 className="text-5xl font-black text-purple-300">
                            10.1 7%
                        </h3>

                        <p className="text-gray-400 mt-3 uppercase tracking-[4px] text-xs">
                            Forecasting MAPE
                        </p>


                    </div>

                    <div
                        className="
            backdrop-blur-xl
            border
            border-white/10
            bg-white/[0.03]
            rounded-3xl
            p-8
            float-4

            hover:scale-105
            transition-all
            duration-500
        "
                    >
                        <h3 className="text-5xl font-black text-white">
                            9+
                        </h3>

                        <p className="text-gray-400 mt-3 uppercase tracking-[4px] text-xs">
                            Months Industry Exp
                        </p>
                    </div>

                </div>



            </div>

        </section>
    );
}

/* ======================================================
   PROJECTS
====================================================== */

function ProjectsSection({ progress }) {

    return (
        <section

            className="
            
                relative
                z-20
                min-h-screen
                px-[8vw]
                py-40
            "
        >

            <h2
                className="
                    text-5xl
                    md:text-7xl
                    font-black
                    uppercase
                    mb-24
                "
            >
                Projects
            </h2>

            <div

                style={{
                    opacity:
                        progress > 0.12 ? 1 : 0,

                    transform:
                        progress > 0.12
                            ? "translateY(0px)"
                            : "translateY(180px)",

                    transition:
                        "all 1.4s ease",
                }}


                className="
                            grid
                            lg:grid-cols-2
                            gap-8
                            items-start
                            max-w-7xl
                            mx-auto
                        "

            >

                {/* PROJECT */}

                <div
                    href="https://github.com"
                    target="_blank"



                    className="
                        group
                        card-shine
                        float-2
                        lg:mt-0
                        relative
                        backdrop-blur-xl
                        bg-white/[0.03]
                        border
                        border-white/10
                        rounded-[26px]
                        p-7

                        transition-all
                        duration-700

                        hover:-translate-y-5
                        hover:border-cyan-400/80
                        hover:shadow-[0_0_50px_rgba(34,211,238,0.18)]

                       
                    "
                >

                    <div
                        className="
                            absolute
                            w-40
                            h-40
                            rounded-full
                            bg-cyan-400/10
                            blur-3xl
                            top-[-40px]
                            right-[-30px]
                            group-hover:scale-150
                            transition-all
                            duration-1000
                            pointer-events-none
                        "
                    />

                    <div
                        className="project-tilt"
                        onMouseMove={(e) => {

                            const rect =
                                e.currentTarget.getBoundingClientRect();

                            const x =
                                e.clientX - rect.left;

                            const y =
                                e.clientY - rect.top;

                            const rotateY =
                                ((x / rect.width) - 0.5) * 22;

                            const rotateX =
                                ((y / rect.height) - 0.5) * -12;

                            e.currentTarget.style.transform =
                                `
                                perspective(1000px)
                                rotateX(${rotateX}deg)
                                rotateY(${rotateY}deg)
                                translateZ(40px)
                                scale(1.03)
                                `;
                        }}

                        onMouseLeave={(e) => {

                            e.currentTarget.style.transform =
                                `
                                perspective(1000px)
                                rotateX(0deg)
                                rotateY(0deg)
                                scale(1)
                                `;
                        }}
                    >

                        <p className="text-gray-500 text-xs tracking-[6px] uppercase mb-5">
                            DEPLOYED SYSTEM
                        </p>

                        <h3 className="text-3xl font-bold mb-6 uppercase">
                            AI Hiring Copilot
                        </h3>


                        <div className="space-y-3 mb-6">

                            <p className="
                                text-cyan-300
                                text-sm
                                leading-[1.8]
                            ">
                                Python · LangChain · FAISS ·
                                Sentence Transformers ·
                                LLaMA-3/Groq · Streamlit
                            </p>

                            <p className="
                                text-gray-300
                                leading-[1.8]
                            ">
                                Built a multi-agent RAG system
                                for semantic resume-to-job matching
                                using vector search and LLM reasoning.
                            </p>

                            <div className="
                                space-y-3
                                text-gray-400
                                text-sm
                                leading-[1.8]
                            ">

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-cyan-300
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Improved matching relevance
                                        by 30% compared to keyword-based systems.
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-cyan-300
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Agents perform reasoning,
                                        skill-gap analysis,
                                        and personalized learning roadmap generation.
                                    </p>

                                </div>

                            </div>

                        </div>


                        <div className="flex gap-4 mt-7">

                            {/* GITHUB */}
                            <a

                                onClick={() => { click.currentTime = 0; click.play(); }}
                                href="https://github.com/tejonish/Rag_bot"
                                target="_blank"
                                className="
                                            px-5
                                            py-3
                                            rounded-full
                                            border
                                            border-cyan-400/30
                                            text-cyan-400
                                            text-sm
                                            uppercase
                                            tracking-[3px]

                                            hover:bg-cyan-400
                                            hover:text-black

                                            transition-all
                                            duration-500
                                        "
                            >
                                GitHub
                            </a>

                            {/* LIVE */}
                            <a

                                onClick={() => { click.currentTime = 0; click.play(); }}
                                href="https://tejonish-rag-bot.streamlit.app"
                                target="_blank"
                                className="
                                            px-5
                                            py-3
                                            rounded-full
                                            bg-cyan-400
                                            text-black
                                            text-sm
                                            uppercase
                                            tracking-[3px]

                                            hover:scale-105

                                            transition-all
                                            duration-500
                                        "
                            >
                                Live Demo
                            </a>

                        </div>

                    </div>

                </div>

                {/* PROJECT */}

                <div
                    onClick={() => { click.currentTime = 0; click.play(); }}
                    href="https://github.com"
                    target="_blank"
                    className="
                        group
                        card-shine
                        float-3
                        lg:mt-16
                        relative
                        overflow-hidden
                        backdrop-blur-xl
                        bg-white/[0.03]
                        border
                        border-white/10
                        rounded-[26px]
                        p-7

                        transition-all
                        duration-700

                        hover:-translate-y-5
                        hover:border-purple-400/40
                        hover:shadow-[0_0_50px_rgba(168,85,247,0.18)]
                    "
                >

                    <div
                        className="
                            absolute
                            w-40
                            h-40
                            rounded-full
                            bg-purple-400/10
                            blur-3xl
                            bottom-[-40px]
                            left-[-30px]
                            group-hover:scale-150
                            transition-all
                            duration-1000
                            pointer-events-none
                        "
                    />

                    <div
                        className="
                            absolute
                            w-40
                            h-40
                            rounded-full
                            bg-purple-400/10
                            blur-3xl
                            bottom-[-40px]
                            left-[-30px]
                            group-hover:scale-150
                            transition-all
                            duration-1000
                            pointer-events-none
                        "
                    />

                    <div
                        className="project-tilt"
                        onMouseMove={(e) => {

                            const rect =
                                e.currentTarget.getBoundingClientRect();

                            const x =
                                e.clientX - rect.left;

                            const y =
                                e.clientY - rect.top;

                            const rotateY =
                                ((x / rect.width) - 0.5) * 22;

                            const rotateX =
                                ((y / rect.height) - 0.5) * -12;

                            e.currentTarget.style.transform =
                                `
                                perspective(1000px)
                                rotateX(${rotateX}deg)
                                rotateY(${rotateY}deg)
                                translateZ(40px)
                                scale(1.03)
                                `;
                        }}

                        onMouseLeave={(e) => {

                            e.currentTarget.style.transform =
                                `
                                perspective(1000px)
                                rotateX(0deg)
                                rotateY(0deg)
                                scale(1)
                                `;
                        }}
                    >

                        <p className="text-gray-500 text-xs tracking-[6px] uppercase mb-5">
                            AI FORECASTING
                        </p>

                        <h3 className="text-3xl font-bold mb-6 uppercase">
                            Demand Forecasting
                        </h3>


                        <div className="space-y-3 mb-6">

                            <p className="
                                text-purple-300
                                text-sm
                                leading-[1.8]
                            ">
                                XGBoost · Pandas · Docker ·
                                CI/CD · Streamlit
                            </p>

                            <p className="
                                text-gray-300
                                leading-[1.8]
                            ">
                                Built an end-to-end retail demand
                                forecasting pipeline on the
                                Rossmann dataset.
                            </p>

                            <div className="
                                space-y-3
                                text-gray-400
                                text-sm
                                leading-[1.8]
                            ">

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-purple-300
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Achieved MAE 633,
                                        RMSE 909,
                                        and MAPE 10.17%.
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-purple-300
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Used lag/rolling features
                                        with temporal cross-validation
                                        to prevent data leakage.
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-purple-300
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Containerized using Docker
                                        and deployed through CI/CD
                                        into a live Streamlit dashboard.
                                    </p>

                                </div>

                            </div>

                        </div>



                        <div className="flex gap-4 mt-7">

                            {/* GITHUB */}
                            <a
                                onClick={() => { click.currentTime = 0; click.play(); }}
                                href="https://github.com/tejonish/retail-demand-forecasting"
                                target="_blank"
                                className="
                                px-5
                                py-3
                                rounded-full
                                border
                                border-purple-400/30
                                text-purple-300
                                text-sm
                                uppercase
                                tracking-[3px]

                                hover:bg-purple-400
                                hover:text-black

                                transition-all
                                duration-500
                            "
                            >
                                GitHub
                            </a>

                            {/* LIVE */}
                            <a
                                onClick={() => { click.currentTime = 0; click.play(); }}
                                href="https://tejonish-demand-forecasting.streamlit.app"
                                target="_blank"
                                className="
                                px-5
                                py-3
                                rounded-full
                                bg-purple-400
                                text-black
                                text-sm
                                uppercase
                                tracking-[3px]

                                hover:scale-105

                                transition-all
                                duration-500
                            "
                            >
                                Live Demo
                            </a>

                        </div>

                    </div>


                </div>


                <div
                    className="
                            group
                            card-shine
                            float-4
                            lg:-mt-10
                            relative
                            overflow-hidden
                            backdrop-blur-xl
                            bg-white/[0.06]
                            border
                            border-white/20
                            rounded-[26px]
                            p-7

                            transition-all
                            duration-700

                            hover:-translate-y-5
                            hover:shadow-[0_0_100px_rgba(255,255,255,0.22)]
                        "
                >

                    <div
                        className="
                                absolute
                                w-40
                                h-40
                                rounded-full
                                bg-white/10
                                blur-3xl
                                top-[-40px]
                                right-[-30px]
                                group-hover:scale-150
                                transition-all
                                duration-1000
                            "
                    />


                    <div
                        className="project-tilt"

                        onMouseMove={(e) => {

                            const rect =
                                e.currentTarget.getBoundingClientRect();

                            const x =
                                e.clientX - rect.left;

                            const y =
                                e.clientY - rect.top;

                            const rotateY =
                                ((x / rect.width) - 0.5) * 22;

                            const rotateX =
                                ((y / rect.height) - 0.5) * -12;

                            e.currentTarget.style.transform =
                                `
                                    perspective(1000px)
                                    rotateX(${rotateX}deg)
                                    rotateY(${rotateY}deg)
                                    translateZ(40px)
                                    scale(1.03)
                                    `;
                        }}

                        onMouseLeave={(e) => {

                            e.currentTarget.style.transform =
                                `
                                    perspective(1000px)
                                    rotateX(0deg)
                                    rotateY(0deg)
                                    scale(1)
                                    `;
                        }}
                    >


                        <p className="
                            text-gray-500
                            text-xs
                            tracking-[6px]
                            uppercase
                            mb-5
                        ">
                            SIGNAL INTELLIGENCE
                        </p>


                        <h3 className="
                            text-3xl
                            font-bold
                            mb-6
                            uppercase
                        ">
                            Sonar Classification
                        </h3>

                        <div className="space-y-3 mb-6">

                            <p className="
                                text-white
                                text-sm
                                leading-[1.8]
                            ">
                                TensorFlow · CNN · GAN ·
                                Signal Processing
                            </p>

                            <p className="
                                text-gray-300
                                leading-[1.8]
                            ">
                                Built a sonar signal intelligence
                                pipeline using spectrogram-based
                                deep learning classification.
                            </p>

                            <div className="
                                space-y-3
                                text-gray-400
                                text-sm
                                leading-[1.8]
                            ">

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-white
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Converted sonar signals
                                        into spectrograms and trained
                                        CNN classifiers.
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-white
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Classified underwater signals
                                        into fish, mine, and rock categories.
                                    </p>

                                </div>

                                <div className="flex gap-3">

                                    <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-white
                                        mt-2
                                    " />

                                    <p className="max-w-[92%]">
                                        Developing GAN-based synthetic
                                        augmentation to solve
                                        sonar data scarcity.
                                    </p>

                                </div>

                            </div>

                        </div>

                        <a
                            onClick={() => {

                                click.currentTime = 0;

                                click.play();
                            }}

                            href="https://github.com/tejonish/sonar_classification"
                            target="_blank"

                            className="
                                px-5
                                py-3
                                rounded-full

                                border
                                border-white/30

                                text-white
                                text-sm
                                uppercase
                                tracking-[3px]

                                hover:bg-white
                                hover:text-black

                                transition-all
                                duration-500
                            "
                        >
                            GitHub
                        </a>

                    </div>




                </div>
            </div>

        </section>
    );
}

/* ======================================================
   EXPERIENCE
====================================================== */

function ExperienceSection({ progress }) {

    const [activeCard, setActiveCard] = useState(null);

    return (
        <section


            className="
                relative
                z-20
                min-h-screen
                px-[10vw]
                py-40
            "
        >



            <h2
                className="
                    text-5xl
                    md:text-7xl
                    font-black
                    uppercase
                    mb-24
                "
            >
                Experience
            </h2>

            <div

                style={{
                    opacity:
                        progress > 0.32 ? 1 : 0,

                    transform:
                        progress > 0.32
                            ? "translateY(0px)"
                            : "translateY(180px)",

                    transition:
                        "all 1.4s ease",
                }}

                className="
                    space-y-12
                    max-w-4xl
                "
            >


                <div className="space-y-10 max-w-5xl" onClick={() => { click.currentTime = 0; click.play(); }}>

                    {[
                        {
                            title:
                                "R&D Software Development Trainee",

                            company:
                                "SECON Pvt Ltd",

                            duration:
                                "Feb – May 2026",

                            glow:
                                "cyan",

                            details: [
                                "Engineered a runtime-configurable role-based workflow engine using C# + Entity Framework Core.",
                                "Reduced permission deployment cycles from days to zero.",
                                "Cut admin overhead by ~40% enabling non-technical role management.",
                                "Integrated JWT + Google OAuth 2.0 authentication for 3-tier security.",
                                "Built GSAP-animated frontend improving workflow interaction experience."
                            ]
                        },

                        {
                            title:
                                "Assistant Engineer Intern",

                            company:
                                "SECON Pvt Ltd",

                            duration:
                                "Apr – Aug 2025",

                            glow:
                                "purple",

                            details: [
                                "Built geospatial ML models for solar and wind site suitability.",
                                "Used 8+ environmental and geographic parameters.",
                                "Models influenced Tamil Nadu renewable energy infrastructure planning.",
                                "Developed 4 RESTful backend services using C#/.NET + EF Core.",
                                "Reduced backend pipeline errors by ~20%."
                            ]
                        },

                        {
                            title:
                                "R&D Engineer Intern",

                            company:
                                "DRONA AUTOMATION",

                            duration:
                                "Nov – Dec 2024",

                            glow:
                                "white",

                            details: [
                                "Optimized Arduino-based laser modulation and power circuitry.",
                                "Reduced wood penetration time by ~30%.",
                                "Validated telemetry using RPM, voltage and current monitoring.",
                                "Performed debugging and stable production integration.",
                                "Executed 20+ real-time testing cycles."
                            ]
                        }

                    ].map((job, index) => (

                        <div

                            key={index}

                            onClick={() =>
                                setActiveCard(
                                    activeCard === index
                                        ? null
                                        : index
                                )
                            }

                            className={`
                relative
                overflow-hidden
                cursor-pointer
                rounded-[32px]
                border
                backdrop-blur-xl
                p-10

                transition-all
                duration-700

                hover:-translate-y-3

                ${index === 0
                                    ? "float-2"
                                    : index === 1
                                        ? "float-3"
                                        : "float-4"
                                }

                ${job.glow === "cyan"
                                    ? `
                        border-cyan-400/20
                        bg-cyan-400/10
                        hover:shadow-[0_0_120px_rgba(34,211,238,0.55)]
                      `
                                    : job.glow === "purple"
                                        ? `
                        border-purple-400/20
                        bg-purple-400/10
                        hover:shadow-[0_0_120px_rgba(168,85,247,0.55)]
                      `
                                        : `
                        border-white/10
                        bg-white/[0.06]
                        hover:shadow-[0_0_100px_rgba(255,255,255,0.28)]
                      `
                                }
            `}

                        >

                            {/* GLOW ORB */}
                            <div
                                className={`
                    absolute
                    w-52
                    h-52
                    rounded-full
                    blur-3xl
                    top-[-80px]
                    right-[-60px]
                    opacity-70

                    ${job.glow === "cyan"
                                        ? "bg-cyan-400/40"
                                        : job.glow === "purple"
                                            ? "bg-purple-400/40"
                                            : "bg-white/20"
                                    }
                `}
                            />

                            <div className="relative z-10">

                                <div className="
                    flex
                    flex-col
                    md:flex-row
                    md:items-center
                    md:justify-between
                    gap-4
                ">

                                    <div>

                                        <h3 className="
                            text-3xl
                            font-black
                            uppercase
                        ">
                                            {job.title}
                                        </h3>

                                        <p className="
                            text-gray-400
                            tracking-[3px]
                            uppercase
                            mt-2
                            text-sm
                        ">
                                            {job.company}
                                        </p>

                                    </div>

                                    <p className="
                        text-gray-500
                        uppercase
                        tracking-[3px]
                        text-sm
                    ">
                                        {job.duration}
                                    </p>

                                </div>

                                <div
                                    className={`
                        grid
                        transition-all
                        duration-700

                        ${activeCard === index
                                            ? "grid-rows-[1fr] opacity-100 mt-7"
                                            : "grid-rows-[0fr] opacity-0"
                                        }
                    `}
                                >

                                    <div className="overflow-hidden">

                                        <div className="
                            space-y-4
                            text-gray-300
                            leading-[1.8]
                        ">

                                            {job.details.map(
                                                (detail, i) => (

                                                    <div
                                                        key={i}
                                                        className="
                                        flex
                                        gap-4
                                    "
                                                    >

                                                        <div className="
                                        w-2
                                        h-2
                                        rounded-full
                                        bg-cyan-300
                                        mt-3
                                    " />

                                                        <p>{detail}</p>

                                                    </div>

                                                ))}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>



            </div>

        </section>
    );
}

/* ======================================================
   Qualification & certifications
====================================================== */


function QualificationsSection({ progress }) {

    return (

        <section
            className="
                relative
                z-20
                min-h-screen
                px-[8vw]
                py-40
            "
        >

            <p className="
                uppercase
                tracking-[10px]
                text-gray-500
                text-xs
                mb-6
            ">
                EDUCATION & ACHIEVEMENTS
            </p>

            <h2 className="
                text-5xl
                md:text-7xl
                font-black
                uppercase
                mb-20
            ">
                Qualifications
            </h2>

            <div
                style={{
                    opacity:
                        progress > 0.65 ? 1 : 0,

                    transform:
                        progress > 0.65
                            ? "translateY(0px)"
                            : "translateY(120px)",

                    transition:
                        "all 1.2s ease",
                }}

                className="
                    grid
                    lg:grid-cols-2
                    gap-10
                    items-start
                "
            >

                {/* EDUCATION */}

                <div
                    className="
                        group
                        float-2
                        card-shine

                        relative
                        overflow-hidden

                        rounded-[30px]

                        border
                        border-cyan-400/20

                        bg-cyan-400/[0.06]
                        backdrop-blur-2xl

                        p-8

                        hover:-translate-y-4
                        hover:border-cyan-400/70
                        hover:shadow-[0_0_120px_rgba(34,211,238,0.25)]

                        transition-all
                        duration-700
                    "
                >

                    <div className="
                        absolute
                        w-72
                        h-72
                        rounded-full
                        bg-cyan-400/20
                        blur-3xl
                        top-[-120px]
                        right-[-100px]
                        opacity-70
                    " />

                    <div className="relative z-10">

                        <p className="
                            text-cyan-300
                            text-xs
                            tracking-[6px]
                            uppercase
                            mb-6
                        ">
                            Education
                        </p>

                        <div className="space-y-8">

                            <div>


                                <div className="
                                    flex
                                    items-center
                                    gap-4
                                    mb-4
                                ">


                                    <div
                                        className="
                                relative
                                flex
                                items-center
                                justify-center
                            "
                                    >

                                        <div
                                            className="
                                    absolute

                                    w-16
                                    h-16

                                    rounded-full

                                    bg-cyan-400/20

                                    blur-xl

                                    animate-pulse
                                "
                                        />

                                        <img
                                            src="/bmsce.png"





                                            className="
                                        relative
                                        z-10

                                        w-14
                                        h-14

                                        object-contain

                                        transition-all
                                        duration-700

                                        group-hover:scale-110

                                        drop-shadow-[0_0_30px_rgba(34,211,238,0.35)]
                                    "
                                        />

                                        <h3 className="
                                        text-2xl
                                        font-bold
                                        uppercase
                                    ">
                                            MCA
                                        </h3>

                                    </div>
                                </div>



                                <p className="
                                    text-gray-300
                                    leading-[1.8]
                                ">
                                    BMS College of Engineering,
                                    Bengaluru
                                </p>

                                <p className="
                                    text-cyan-300
                                    mt-2
                                ">

                                    <span className="text-gray-400">
                                        2023 – 2025 ·
                                    </span>

                                    <span className="
                                    text-cyan-300
                                    font-black
                                    text-xl
                                    ml-2
                                ">
                                        8.20 CGPA
                                    </span>


                                </p>

                            </div>

                            <div>


                                <div className="
                                    flex
                                    items-center
                                    gap-4
                                    mb-4
                                ">


                                    <div
                                        className="
                                    relative
                                    flex
                                    items-center
                                    justify-center
                                "
                                    >

                                        <div
                                            className="
                                        absolute

                                        w-16
                                        h-16

                                        rounded-full

                                        bg-purple-400/20

                                        blur-xl

                                        animate-pulse
                                    "
                                        />

                                        <img
                                            src="/pinnacle.png"





                                            className="
                                        relative
                                        z-10

                                        w-14
                                        h-14

                                        object-contain

                                        transition-all
                                        duration-700

                                        group-hover:scale-110

                                        drop-shadow-[0_0_30px_rgba(34,211,238,0.35)]
                                    "




                                        />

                                        <h3 className="
                                        text-2xl
                                        font-bold
                                        uppercase
                                    ">
                                            BCA
                                        </h3>

                                    </div>
                                </div>


                                <p className="
                                    text-gray-300
                                    leading-[1.8]
                                ">
                                    Pinnacle Institute of
                                    Management and Science,
                                    Bengaluru
                                </p>

                                <p className="
                                    text-cyan-300
                                    mt-2
                                ">

                                    <span className="text-gray-400">
                                        2021 – 2023 ·
                                    </span>

                                    <span className="
                                    text-cyan-300
                                    font-black
                                    text-xl
                                    ml-2
                                ">
                                        9.45 CGPA
                                    </span>


                                </p>

                                <p className="
                                    text-gray-400
                                    mt-2
                                    text-sm
                                ">
                                    University Rank 9 ·
                                    College Topper
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

                {/* CERTIFICATIONS */}

                <div
                    className="
                        group
                        float-3
                        card-shine

                        relative
                        overflow-hidden

                        rounded-[30px]

                        border
                        border-purple-400/20

                        bg-purple-400/[0.06]
                        backdrop-blur-2xl

                        p-8

                        hover:-translate-y-4
                        hover:border-purple-400/70
                        hover:shadow-[0_0_120px_rgba(168,85,247,0.25)]

                        transition-all
                        duration-700
                    "
                >

                    <div className="
                        absolute
                        w-72
                        h-72
                        rounded-full
                        bg-purple-400/20
                        blur-3xl
                        bottom-[-120px]
                        left-[-100px]
                        opacity-70
                    " />

                    <div className="relative z-10">

                        <p className="
                            text-purple-300
                            text-xs
                            tracking-[6px]
                            uppercase
                            mb-6
                        ">
                            Certifications & Achievements
                        </p>

                        <div className="
                            space-y-5
                            text-gray-300
                            leading-[1.8]
                        ">

                            <a

                                onClick={() => {

                                    click.currentTime = 0;

                                    click.play();
                                }}


                                href="https://www.credly.com/badges/819bfc70-8b34-484b-89e5-3600b0f85d02"
                                target="_blank"


                                className="
                                    group

                                    flex
                                    items-center
                                    justify-between

                                    gap-4

                                    rounded-2xl

                                    border
                                    border-white/10

                                    bg-white/[0.04]

                                    px-5
                                    py-4

                                    hover:bg-white/[0.08]
                                    hover:border-cyan-400/40
                                    hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]

                                    transition-all
                                    duration-500
                                "


                            >

                                <>
                                    <span>
                                        Google Cloud CTS Gemini AI Labs
                                    </span>

                                    <span className="
                                        text-cyan-300
                                        text-xs
                                        tracking-[3px]
                                        uppercase

                                        group-hover:translate-x-1

                                        transition-all
                                    ">
                                        DOCK →
                                    </span>
                                </>


                            </a>

                            <a

                                onClick={() => {

                                    click.currentTime = 0;

                                    click.play();
                                }}

                                href="https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/gabev3vXhuACr48eb_SKZxezskWgmFjRvj9_69954fa918d142dd6433b304_1776868915946_completion_certificate.pdf"
                                target="_blank"


                                className="
                                    group

                                    flex
                                    items-center
                                    justify-between

                                    gap-4

                                    rounded-2xl

                                    border
                                    border-white/10

                                    bg-white/[0.04]

                                    px-5
                                    py-4

                                    hover:bg-white/[0.08]
                                    hover:border-cyan-400/40
                                    hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]

                                    transition-all
                                    duration-500
                                "


                            >

                                <>
                                    <span>
                                        BCG X GenAI Job Simulation
                                    </span>

                                    <span className="
                                        text-cyan-300
                                        text-xs
                                        tracking-[3px]
                                        uppercase

                                        group-hover:translate-x-1

                                        transition-all
                                    ">
                                        DOCK →
                                    </span>
                                </>
                            </a>

                            <a

                                onClick={() => {

                                    click.currentTime = 0;

                                    click.play();
                                }}

                                href="https://www.credly.com/badges/e0c8d0d9-9106-4818-aa26-04aeaa510fa6"
                                target="_blank"


                                className="
                                group

                                flex
                                items-center
                                justify-between

                                gap-4

                                rounded-2xl

                                border
                                border-white/10

                                bg-white/[0.04]

                                px-5
                                py-4

                                hover:bg-white/[0.08]
                                hover:border-cyan-400/40
                                hover:shadow-[0_0_40px_rgba(34,211,238,0.18)]

                                transition-all
                                duration-500
                            "


                            >

                                <>
                                    <span>
                                        IBM Cloud Essentials
                                    </span>

                                    <span className="
                                        text-cyan-300
                                        text-xs
                                        tracking-[3px]
                                        uppercase

                                        group-hover:translate-x-1

                                        transition-all
                                    ">
                                        DOCK →
                                    </span>
                                </>
                            </a>

                            <div className="
                                border-t
                                border-white/10
                                pt-6
                                mt-6
                            ">

                                <p>
                                    Winner — National Youth Conference 2025
                                </p>

                                <p className="mt-3">
                                    Department Coordinator —
                                    PhaseShift 2024 (BMSCE)
                                </p>

                                <p className="mt-3">
                                    IEEE Anchor — INCCCS 2024
                                </p>

                                <p className="mt-6 text-gray-500">
                                    Languages:
                                    English · German (A1-A2/B1 Progress) ·
                                    Japanese (JLPT N5)
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}




/* ======================================================
   CONTACT
====================================================== */

function ContactSection({ progress }) {

    return (
        <section


            className="
                relative

                z-20
                min-h-screen
                flex
                items-center
                justify-center
                px-10
            "
        >


            <div
                className="
                    max-w-6xl
                    mx-auto
                    w-full
                "
            >

                <p
                    className="
                        uppercase
                        tracking-[10px]
                        text-gray-500
                        text-xs
                        mb-6
                    "
                >
                    CONTACT
                </p>

                <h2
                    className="
                        text-4xl
                        md:text-6xl
                        font-black
                        uppercase
                        mb-16
                    "
                >
                    Catch me if you can.. for <br />
                    Something Incredible!!
                </h2>


                <div


                    onMouseEnter={() => {

                        ambient.volume = 0.14;

                        hover.currentTime = 0;

                        hover.play();
                    }}




                    onMouseMove={(e) => {

                        const rect =
                            e.currentTarget.getBoundingClientRect();

                        const x =
                            e.clientX - rect.left;

                        const y =
                            e.clientY - rect.top;

                        const rotateY =
                            ((x / rect.width) - 0.5) * 10;

                        const rotateX =
                            ((y / rect.height) - 0.5) * -10;

                        e.currentTarget.style.transform =
                            `
                            perspective(1400px)
                            rotateX(${rotateX}deg)
                            rotateY(${rotateY}deg)
                            `;
                    }}

                    onMouseLeave={(e) => {

                        ambient.volume = 0.55;

                        e.currentTarget.style.transform =
                            `
                            perspective(1400px)
                            rotateX(0deg)
                            rotateY(0deg)
                            `;
                    }}

                    className="
                        relative
                        card-shine
                        float-2
                        overflow-hidden

                        rounded-[40px]

                        border
                        border-cyan-400/30

                        bg-gradient-to-br
                        from-cyan-500/[0.08]
                        via-black
                        to-purple-500/[0.08]
                        backdrop-blur-2xl

                        p-10
                        md:p-16

                        transition-all
                        duration-500

                        hover:border-cyan-400/70
                        hover:shadow-[0_0_120px_rgba(34,211,238,0.25)]

                        flaot-4
                    "
                >

                    {/* GLOW */}
                    <div
                        className="
                                absolute
                                w-[400px]
                                h-[400px]
                                rounded-full
                                bg-cyan-400/20
                                blur-3xl

                                top-[-120px]
                                right-[-100px]

                                opacity-70
                            "
                    />

                    <div className="relative z-10">

                        <div className="
                                    flex
                                    flex-col
                                    md:flex-row
                                    md:items-center
                                    md:justify-between
                                    gap-10
                                ">

                            {/* LEFT */}
                            <div>

                                <p
                                    className="
                                        uppercase
                                        tracking-[5px]
                                        text-gray-500
                                        text-xs
                                        mb-5
                                    "
                                >
                                    Contact
                                </p>

                                <h3
                                    className="
                                        text-4xl
                                        md:text-6xl
                                        font-black
                                        uppercase
                                        leading-tight
                                    "
                                >
                                    Let's Build
                                    <br />
                                    The Future
                                </h3>

                            </div>

                            {/* RIGHT */}
                            <div className="
                                    flex
                                    flex-col
                                    gap-6
                                    text-right
                                ">

                                <a
                                    onClick={() => { click.currentTime = 0; click.play(); }}
                                    href="mailto:nishanthb284@gmail.com"

                                    className="
                                        text-cyan-300
                                        text-lg
                                        md:text-2xl
                                        font-bold

                                        hover:translate-x-[-10px]

                                        transition-all
                                        duration-500

                                        break-all
                                    "
                                >
                                    nishanthb284@gmail.com
                                </a>

                                <a
                                    onClick={() => { click.currentTime = 0; click.play(); }}
                                    href="https://github.com/tejonish"
                                    target="_blank"

                                    className="
                                        text-purple-300
                                        text-lg
                                        md:text-2xl
                                        font-bold

                                        hover:translate-x-[-10px]

                                        transition-all
                                        duration-500

                                        break-all
                                    "
                                >
                                    github.com/tejonish
                                </a>

                                <a
                                    onClick={() => { click.currentTime = 0; click.play(); }}
                                    href="https://linkedin.com/in/tejonish"
                                    target="_blank"

                                    className="
                                        text-white
                                        text-lg
                                        md:text-2xl
                                        font-bold

                                        hover:translate-x-[-10px]

                                        transition-all
                                        duration-500

                                        break-all
                                    "
                                >
                                    linkedin.com/in/tejonish
                                </a>

                            </div>

                        </div>


                        <div className="
                            absolute
                            w-3
                            h-3
                            rounded-full
                            bg-cyan-300
                            top-[20%]
                            left-[30%]
                            blur-sm
                            animate-pulse
                        " />

                        <div className="
                            absolute
                            w-2
                            h-2
                            rounded-full
                            bg-purple-300
                            top-[70%]
                            left-[60%]
                            blur-sm
                            animate-pulse
                        " />

                        <div className="
                            absolute
                            w-4
                            h-4
                            rounded-full
                            bg-white
                            top-[40%]
                            right-[20%]
                            blur-sm
                            animate-pulse
                        " />



                    </div>

                </div>





            </div>



        </section>
    );
}

/* ======================================================
   MASTER
====================================================== */

export default function Universe() {

    const [progress, setProgress] =
        useState(0);

    const [started, setStarted] = useState(false);

    useEffect(() => {

        const handleScroll = () => {

            const maxScroll =
                document.body.scrollHeight -
                window.innerHeight;

            const value =
                window.scrollY / maxScroll;

            setProgress(value);

        };

        window.addEventListener(
            "scroll",
            handleScroll
        );

        return () =>
            window.removeEventListener(
                "scroll",
                handleScroll
            );

    }, []);


    const startExperience = async () => {

        try {

            ambient.volume = 0.55;

            await ambient.play();

            setStarted(true);

        } catch (err) {

            console.log(err);
        }
    };



    return (
        <div className="relative bg-black text-white">



            {!started && (

                <div
                    onClick={startExperience}


                    className="
                    fixed
                    inset-0
                    z-[999]

                    flex
                    items-center
                    justify-center

                    overflow-hidden

                    bg-black

                    cursor-pointer
                "


                >


                    <div
                        className="
                                relative
                                overflow-hidden

                                border
                                border-cyan-400/30

                                bg-white/[0.03]
                                backdrop-blur-2xl

                                rounded-[40px]

                                px-20
                                py-16

                                card-shine
                                float-2

                                hover:border-cyan-400/80
                                hover:shadow-[0_0_120px_rgba(34,211,238,0.35)]

                                transition-all
                                duration-700
                            "
                    >


                        <p className="
                            text-gray-500
                            tracking-[8px]
                            uppercase
                            text-xs
                            mb-6
                            ">
                            INITIALIZING TRANSMISSION
                            Audio Enabled Experience
                        </p>

                        <h1 className="
                            text-5xl
                            md:text-7xl
                            font-black
                            uppercase
                            ">
                            Enter The Void
                            <p className=" mt-6 text-gray-500 uppercase tracking-[6px] text-xs "> Headphones Recommended </p>
                        </h1>

                    </div>


                    <div
                        className="
                                    absolute
                                    w-72
                                    h-72
                                    rounded-full
                                    bg-cyan-400/20
                                    blur-3xl

                                    top-[-120px]
                                    right-[-100px]

                                    opacity-70
                                "
                    />



                </div>

            )}



            {/* FIXED SPACE */}
            <div className="fixed inset-0 z-0">

                <Canvas

                    gl={{
                        antialias: false,
                        powerPreference: "high-performance",
                    }}
                    dpr={[1, 1.5]}

                    camera={{
                        position: [0, 0, 8],
                        fov: 50,
                    }}
                >

                    <color
                        attach="background"
                        args={["black"]}
                    />

                    <fog
                        attach="fog"
                        args={["#000000", 120, 420]}
                    />


                    <ambientLight intensity={0.4} />

                    <CameraRig progress={progress} />

                    <Stars />

                </Canvas>

            </div>

            {/* HERO */}
            <section className="relative h-screen">

                {started && <IntroText />}

            </section>

            {/* ABOUT */}
            <AboutSection progress={progress} />

            {/* PROJECTS */}
            <ProjectsSection progress={progress} />

            {/* EXPERIENCE */}
            <ExperienceSection progress={progress} />

            {/* QUALIFICATION SECTION */}

            <QualificationsSection progress={progress} />

            {/* CONTACT */}
            <ContactSection progress={progress} />

            <Cursor />

        </div>
    );
}

