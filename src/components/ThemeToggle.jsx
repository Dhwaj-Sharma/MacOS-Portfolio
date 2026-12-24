import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { easeSilky, lerp } from "../utils/themeAnimation";

const SUN_PTS = [
    10.829, 7.915, 8.864, 8.478, 7.578, 10.36, 7.768, 12.395, 7.958, 14.43,
    9.57, 16.042, 11.605, 16.232, 13.64, 16.422, 15.522, 15.136, 16.085, 13.171,
    16.511, 11.686, 16.098, 10.087, 15.005, 8.995, 13.913, 7.902, 12.314, 7.489,
    10.829, 7.915,
];

const MOON_PTS = [
    9.8, 4.552, 6.194, 5.586, 3.835, 9.04, 4.184, 12.775, 4.532, 16.51, 7.49,
    19.468, 11.225, 19.816, 14.96, 20.165, 18.414, 17.806, 19.448, 14.2, 16.797,
    16.937, 12.417, 16.972, 9.723, 14.277, 7.028, 11.583, 7.063, 7.203, 9.8,
    4.552,
];

const RAY_ANGLES = [-90, -45, 0, 45, 90, 135, 180, 225];

const strokeColorAt = gsap.utils.interpolate(["#181512", "#848a9e", "#eef1ff"]);

const buildContourPath = (t) => {
    const p = SUN_PTS.map((point, i) => lerp(point, MOON_PTS[i], t).toFixed(2));

    return `M${p[0]} ${p[1]}
        C${p[2]} ${p[3]} ${p[4]} ${p[5]} ${p[6]} ${p[7]}
        C${p[8]} ${p[9]} ${p[10]} ${p[11]} ${p[12]} ${p[13]}
        C${p[14]} ${p[15]} ${p[16]} ${p[17]} ${p[18]} ${p[19]}
        C${p[20]} ${p[21]} ${p[22]} ${p[23]} ${p[24]} ${p[25]}
        C${p[26]} ${p[27]} ${p[28]} ${p[29]} ${p[30]} ${p[31]} Z`;
};

const ThemeToggle = ({ isDark, onToggle, slotRef, zIndex }) => {
    const buttonRef = useRef(null);
    const morphProgress = useRef({ value: isDark ? 1 : 0 });

    useLayoutEffect(() => {
        const button = buttonRef.current;
        const slot = slotRef.current;
        const navRight = slot?.closest(".nav-right");
        if (!button || !slot || !navRight) return;

        const syncPosition = () => {
            const { left, top, width } = slot.getBoundingClientRect();

            button.style.visibility = width ? "visible" : "hidden";
            button.style.left = left + "px";
            button.style.top = top + "px";
        };

        syncPosition();

        const observer = new ResizeObserver(syncPosition);
        observer.observe(navRight);
        observer.observe(slot);
        window.addEventListener("resize", syncPosition);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", syncPosition);
        };
    }, [slotRef]);

    useLayoutEffect(() => {
        const button = buttonRef.current;
        if (!button) return;

        const contour = button.querySelector(".e2-contour");
        const stage = button.querySelector(".e2-stage");
        const aura = button.querySelector(".e2-aura");
        const rays = button.querySelectorAll(".e2-ray");
        const star1 = button.querySelector(".e2-star-1");
        const star2 = button.querySelector(".e2-star-2");
        const progress = morphProgress.current;
        const target = isDark ? 1 : 0;

        const renderMorph = () => {
            const p = progress.value;
            const t = easeSilky((p - 0.06) / 0.88);
            const rotation = -Math.sin(Math.PI * p) * 14;

            contour.setAttribute("d", buildContourPath(t));
            stage.style.stroke = strokeColorAt(easeSilky(p));
            stage.setAttribute("transform", `rotate(${rotation} 12 12)`);
            aura.style.opacity = (Math.sin(Math.PI * p) * 0.24).toFixed(3);

            rays.forEach((ray, i) => {
                const stagger = (i % 4) * 0.025;
                const rt = easeSilky((p - stagger) / 0.44);
                const angle = ((RAY_ANGLES[i] + rt * 24) * Math.PI) / 180;
                const inner = lerp(7.35, 5.4, rt);
                const outer = lerp(9.65, 5.4, rt);
                const x = Math.cos(angle);
                const y = Math.sin(angle);

                ray.setAttribute("x1", (12 + x * inner).toFixed(2));
                ray.setAttribute("y1", (12 + y * inner).toFixed(2));
                ray.setAttribute("x2", (12 + x * outer).toFixed(2));
                ray.setAttribute("y2", (12 + y * outer).toFixed(2));
                ray.style.opacity = (1 - rt).toFixed(3);
            });

            const s1 = easeSilky((p - 0.54) / 0.38);
            const s2 = easeSilky((p - 0.66) / 0.34);

            star1.style.opacity = s1.toFixed(3);
            star1.style.transform = `scale(${0.3 + s1 * 0.7}) rotate(${(1 - s1) * -28}deg)`;

            star2.style.opacity = (s2 * 0.88).toFixed(3);
            star2.style.transform = `scale(${0.3 + s2 * 0.7}) rotate(${(1 - s2) * 24}deg)`;
        };

        renderMorph();
        if (progress.value === target) return;

        const animation = gsap.to(progress, {
            value: target,
            duration: Math.max(0.18, 0.45 * Math.abs(target - progress.value)),
            ease: "none",
            onUpdate: renderMorph,
        });

        return () => animation.kill();
    }, [isDark]);

    return (
        <button
            ref={buttonRef}
            className="e2-morph-btn"
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Toggle Dark Mode"
            onClick={onToggle}
            style={{ zIndex }}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <defs>
                    <radialGradient id="e2Aura" cx="50%" cy="50%" r="50%">
                        <stop
                            offset="0%"
                            stopColor="#ffffff"
                            stopOpacity="0.72"
                        />
                        <stop
                            offset="55%"
                            stopColor="#c7d2fe"
                            stopOpacity="0.28"
                        />
                        <stop
                            offset="100%"
                            stopColor="#c7d2fe"
                            stopOpacity="0"
                        />
                    </radialGradient>
                </defs>

                <circle
                    className="e2-aura"
                    cx="12"
                    cy="12"
                    r="10.5"
                    fill="url(#e2Aura)"
                />

                <g className="e2-stage">
                    <g className="e2-rays-group">
                        {RAY_ANGLES.map((angle) => (
                            <line key={angle} className="e2-ray" />
                        ))}
                    </g>

                    <path className="e2-contour" d={buildContourPath(0)} />
                </g>

                <path
                    className="e2-star e2-star-1"
                    d="M17.8 4.4l.48 1.42 1.42.48-1.42.48-.48 1.42-.48-1.42-1.42-.48 1.42-.48z"
                />

                <path
                    className="e2-star e2-star-2"
                    d="M20.3 9.2l.30.90.90.30-.90.30-.30.90-.30-.90-.90-.30.90-.30z"
                />
            </svg>
        </button>
    );
};

export default ThemeToggle;
