import { useEffect, useState } from "react";

export default function Cursor() {

    const [position, setPosition] =
        useState({
            x: 0,
            y: 0,
        });

    useEffect(() => {

        const moveCursor = (e) => {

            setPosition({
                x: e.clientX,
                y: e.clientY,
            });

        };

        window.addEventListener(
            "mousemove",
            moveCursor
        );

        return () =>
            window.removeEventListener(
                "mousemove",
                moveCursor
            );

    }, []);

    return (
        <>
            {/* MAIN */}
            <div
                style={{
                    left: position.x,
                    top: position.y,
                }}
                className="
                    fixed
                    w-4
                    h-4
                    rounded-full
                    border
                    border-white
                    bg-white/10
                    backdrop-blur-sm
                    pointer-events-none
                    z-[99999]
                    -translate-x-1/2
                    -translate-y-1/2
                    shadow-[0_0_18px_rgba(255,255,255,0.8)]
                "
            />

            {/* GLOW */}
            <div
                style={{
                    left: position.x,
                    top: position.y,
                }}
                className="
                    fixed
                    w-12
                    h-12
                    rounded-full
                    bg-white/10
                    blur-2xl
                    pointer-events-none
                    z-[99998]
                    -translate-x-1/2
                    -translate-y-1/2
                "
            />
        </>
    );
}

