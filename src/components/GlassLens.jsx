import { useEffect, useRef } from "react";

function resizeLensMap(flt, mapImg, w, h) {
    flt.setAttribute("width", w);
    flt.setAttribute("height", h);
    mapImg.setAttribute("width", w);
    mapImg.setAttribute("height", h);
}

function buildOpticalLensMap(nav, flt, mapImg) {
    {
        const { offsetWidth, offsetHeight } = nav;
        if (!offsetWidth || !offsetHeight) return false;

        const w = Math.max(240, offsetWidth),
            h = Math.max(32, offsetHeight);
        const rad = Math.min(
            parseFloat(getComputedStyle(nav).borderRadius) || 0,
            h * 0.495,
        );
        const bevel = Math.min(16, h * 0.48),
            ior = 1.52;
        resizeLensMap(flt, mapImg, w, h);
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const ctx = c.getContext("2d");
        if (!ctx) return false;

        const img = ctx.createImageData(w, h);
        const d = img.data;
        const hw = w * 0.5,
            hh = h * 0.5,
            bw = Math.max(0, hw - rad),
            bh = Math.max(0, hh - rad);
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const px = x + 0.5 - hw,
                    py = y + 0.5 - hh;
                const qx = Math.abs(px) - bw,
                    qy = Math.abs(py) - bh;
                const dist = -(
                    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
                    Math.min(Math.max(qx, qy), 0) -
                    rad
                );
                let dx = -(px / hw) * 0.055,
                    dy = -(py / hh) * 0.14;
                if (dist >= 0 && dist < bevel) {
                    const u = Math.max(0.035, dist / bevel),
                        om = 1 - u;
                    const slope =
                        Math.pow(om, 3) / Math.pow(1 - Math.pow(om, 4), 0.75);
                    const sinI = slope / Math.hypot(1, slope),
                        sinT = sinI / ior;
                    const cosT = Math.sqrt(Math.max(0.001, 1 - sinT * sinT));
                    const mag = Math.min(
                        1,
                        (sinI - (sinT / cosT) * (1 / Math.hypot(1, slope))) *
                            2.15,
                    );
                    let nx = 0,
                        ny = 0;
                    if (qx > 0 && qy > 0) {
                        const l = Math.hypot(qx, qy) || 1;
                        nx = (px >= 0 ? -1 : 1) * (qx / l);
                        ny = (py >= 0 ? -1 : 1) * (qy / l);
                    } else if (qx > qy) nx = px >= 0 ? -1 : 1;
                    else ny = py >= 0 ? -1 : 1;
                    dx += nx * mag;
                    dy += ny * mag;
                }
                const i = (y * w + x) * 4;
                d[i] = Math.max(0, Math.min(255, Math.round(128 + dx * 122)));
                d[i + 1] = Math.max(
                    0,
                    Math.min(255, Math.round(128 + dy * 122)),
                );
                d[i + 2] = 128;
                d[i + 3] = 255;
            }
        }
        ctx.putImageData(img, 0, 0);
        mapImg.setAttribute("href", c.toDataURL("image/png"));
        return true;
    }
}
const GlassLens = ({
    surfaceRef,
    pointerRef = surfaceRef,
    filterId,
    resizeDelay = 0,
    onReady,
    isActive = true,
}) => {
    const filterRef = useRef(null);
    const mapRef = useRef(null);

    useEffect(() => {
        if (!isActive) return;
        const surface = surfaceRef.current;
        const target = pointerRef.current;
        if (!surface || !target) return;

        const surfaces = [
            surface,
            ...target.querySelectorAll("[data-glass-reflection]"),
        ];

        const moveReflection = (event) => {
            if (target.closest(".is-dragging")) return;
            surfaces.forEach((element) => {
                const { left, top, width, height } =
                    element.getBoundingClientRect();

                if (!width || !height) return;

                element.style.setProperty(
                    "--mx",
                    `${((event.clientX - left) / width) * 100}%`,
                );

                element.style.setProperty(
                    "--my",
                    `${((event.clientY - top) / height) * 100}%`,
                );
            });
        };

        target.addEventListener("pointermove", moveReflection);
        return () => target.removeEventListener("pointermove", moveReflection);
    }, [surfaceRef, pointerRef, isActive]);

    useEffect(() => {
        const nav = surfaceRef.current;
        const filter = filterRef.current;
        const map = mapRef.current;
        const isChromium = /\b(Chrome|Chromium|Edg)\//.test(
            navigator.userAgent,
        );

        if (!nav || !filter || !map || !isChromium) {
            onReady?.(true);
            return;
        }

        let active = true;
        let firstFrame;
        let nextFrame;
        let prepared = false;

        const markReady = () => {
            if (!active || prepared) return;
            prepared = true;
            onReady?.(true);
        };

        const updateLens = () => {
            if (!buildOpticalLensMap(nav, filter, map)) {
                markReady();
                return;
            }

            nav.style.backdropFilter = `url(#${filterId}) saturate(175%) contrast(104%) brightness(1.02)`;

            if (onReady && !prepared) {
                const image = new Image();
                image.src = map.getAttribute("href");
                image.decode().then(markReady, markReady);
            }
        };

        let resizeTimer;

        const observer = new ResizeObserver(() => {
            clearTimeout(resizeTimer);

            const { offsetWidth, offsetHeight } = nav;
            if (!offsetWidth || !offsetHeight) return;

            if (onReady && !prepared) {
                if (!firstFrame) {
                    firstFrame = requestAnimationFrame(() => {
                        nextFrame = requestAnimationFrame(() => {
                            firstFrame = null;

                            if (active && nav.offsetWidth && nav.offsetHeight) {
                                updateLens();
                            }
                        });
                    });
                }
                return;
            }

            if (!resizeDelay || !map.getAttribute("href")) {
                updateLens();
                return;
            }

            resizeLensMap(
                filter,
                map,
                Math.max(240, offsetWidth),
                Math.max(32, offsetHeight),
            );

            resizeTimer = setTimeout(updateLens, resizeDelay);
        });
        observer.observe(nav);

        return () => {
            clearTimeout(resizeTimer);
            active = false;
            cancelAnimationFrame(firstFrame);
            cancelAnimationFrame(nextFrame);
            observer.disconnect();
            nav.style.removeProperty("backdrop-filter");
        };
    }, [surfaceRef, filterId, resizeDelay, onReady]);

    return (
        <svg className="pointer-events-none fixed size-0" aria-hidden="true">
            <defs>
                <filter
                    ref={filterRef}
                    id={filterId}
                    filterUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="1040"
                    height="50"
                    colorInterpolationFilters="sRGB"
                >
                    <feGaussianBlur
                        in="SourceGraphic"
                        stdDeviation="2.0"
                        edgeMode="duplicate"
                        result="soft"
                    />
                    <feImage
                        ref={mapRef}
                        x="0"
                        y="0"
                        width="1040"
                        height="50"
                        preserveAspectRatio="none"
                        result="lensMap"
                    />
                    <feDisplacementMap
                        in="soft"
                        in2="lensMap"
                        scale="59.0"
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="rShift"
                    />
                    <feColorMatrix
                        in="rShift"
                        type="matrix"
                        values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
                        result="rOnly"
                    />
                    <feDisplacementMap
                        in="soft"
                        in2="lensMap"
                        scale="35.0"
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="gShift"
                    />
                    <feColorMatrix
                        in="gShift"
                        type="matrix"
                        values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
                        result="gOnly"
                    />
                    <feDisplacementMap
                        in="soft"
                        in2="lensMap"
                        scale="11.0"
                        xChannelSelector="R"
                        yChannelSelector="G"
                        result="bShift"
                    />
                    <feColorMatrix
                        in="bShift"
                        type="matrix"
                        values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
                        result="bOnly"
                    />
                    <feBlend in="rOnly" in2="gOnly" mode="screen" result="rg" />
                    <feBlend
                        in="rg"
                        in2="bOnly"
                        mode="screen"
                        result="refracted"
                    />
                </filter>
            </defs>
        </svg>
    );
};

export default GlassLens;
