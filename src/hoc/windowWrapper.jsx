import GlassLens from "#components/GlassLens";
import useWindowStore from "#store/window";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { memo, useLayoutEffect, useRef, useState } from "react";

const resizeHandles = [
    { edge: "n", position: "inset-x-3 top-0 h-1.5 cursor-ns-resize" },
    { edge: "s", position: "inset-x-3 bottom-0 h-1.5 cursor-ns-resize" },
    { edge: "w", position: "inset-y-3 left-0 w-1.5 cursor-ew-resize" },
    { edge: "e", position: "inset-y-3 right-0 w-1.5 cursor-ew-resize" },
    { edge: "nw", position: "left-0 top-0 size-3 cursor-nwse-resize" },
    { edge: "ne", position: "right-0 top-0 size-3 cursor-nesw-resize" },
    { edge: "sw", position: "bottom-0 left-0 size-3 cursor-nesw-resize" },
    { edge: "se", position: "bottom-0 right-0 size-3 cursor-nwse-resize" },
];

const windowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, finishLoading, windows } = useWindowStore();
        const { launch, data } = windows[windowKey];
        const [glassReady, setGlassReady] = useState(false);
        const [contentReady, setContentReady] = useState(
            windowKey !== "resume",
        );
        const { isOpen, isMinimized, isMaximized, zIndex } = windows[windowKey];
        const ref = useRef(null);
        const glassRef = useRef(null);
        const uiRef = useRef(null);
        const [hasOpened, setHasOpened] = useState(false);

        const resizeStart = useRef(null);

        const restoreBounds = useRef(null);

        const startResize = (event, edge) => {
            const el = ref.current;
            if (!el || event.button !== 0) return;

            event.preventDefault();
            event.currentTarget.setPointerCapture(event.pointerId);

            resizeStart.current = {
                edge,
                pointerId: event.pointerId,
                pointerX: event.clientX,
                pointerY: event.clientY,
                width: el.offsetWidth,
                height: el.offsetHeight,
                x: Number(gsap.getProperty(el, "x")),
                y: Number(gsap.getProperty(el, "y")),
            };
        };

        const moveResize = (event) => {
            const el = ref.current;
            const start = resizeStart.current;
            if (!el || !start || event.pointerId !== start.pointerId) return;

            const dx = event.clientX - start.pointerX;
            const dy = event.clientY - start.pointerY;
            const fromLeft = start.edge.includes("w");
            const fromTop = start.edge.includes("n");

            let width = start.width;
            let height = start.height;

            if (fromLeft) width -= dx;
            if (start.edge.includes("e")) width += dx;
            if (fromTop) height -= dy;
            if (start.edge.includes("s")) height += dy;

            const { minWidth, minHeight } = getComputedStyle(el);
            width = Math.max(width, parseFloat(minWidth) || 0);
            height = Math.max(height, parseFloat(minHeight) || 0);

            gsap.set(el, {
                width,
                height,
                x: start.x + (fromLeft ? start.width - width : 0),
                y: start.y + (fromTop ? start.height - height : 0),
            });
        };

        const finishResize = (event) => {
            if (resizeStart.current?.pointerId !== event.pointerId) return;

            resizeStart.current = null;
            Draggable.get(ref.current)?.update();
        };

        useLayoutEffect(() => {
            if (!isOpen || launch !== "loading" || !glassReady || !contentReady)
                return;

            let active = true;
            const images = Array.from(uiRef.current.querySelectorAll("img"));

            Promise.allSettled(images.map((image) => image.decode())).then(
                () => {
                    if (active) finishLoading(windowKey);
                },
            );

            return () => {
                active = false;
            };
        }, [isOpen, launch, glassReady, contentReady, data, finishLoading]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el || !isOpen || launch) return;

            el.style.display = "block";

            const animation = gsap.fromTo(
                el,
                { scale: 0.8 },
                {
                    scale: 1,
                    duration: 0.4,
                    ease: "power3.out",
                    onComplete: () => setHasOpened(true),
                },
            );

            return () => {
                animation.kill();
                gsap.set(el, { scale: 1 });
            };
        }, [isOpen, launch]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            const header = el.querySelector(".window-header");
            if (!header) return;

            const [instance] = Draggable.create(el, {
                trigger: header,
                dragClickables: false,
                zIndexBoost: false,
                minimumMovement: 1,
                onDragStart: () => el.classList.add("is-dragging"),
                onDragEnd: () => el.classList.remove("is-dragging"),
            });

            return () => {
                instance.kill();
                el.classList.remove("is-dragging");
            };
        }, [isOpen]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;
            el.style.display = isOpen && !isMinimized ? "block" : "none";
            if (!isOpen) {
                setGlassReady(false);
                setHasOpened(false);
            }
        }, [isOpen, isMinimized]);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;

            if (isMaximized) {
                restoreBounds.current = {
                    width: el.style.width,
                    height: el.style.height,
                    x: Number(gsap.getProperty(el, "x")),
                    y: Number(gsap.getProperty(el, "y")),
                };

                const desktop = el.parentElement;
                if (!desktop) return;

                const navbar = desktop.querySelector("nav");
                const dock = desktop.querySelector("#dock");
                const top = navbar ? navbar.offsetTop + navbar.offsetHeight : 0;
                const bottom = dock?.offsetHeight
                    ? dock.offsetTop
                    : desktop.clientHeight;

                gsap.set(el, {
                    width: desktop.clientWidth,
                    height: bottom - top,
                    x: -el.offsetLeft,
                    y: top - el.offsetTop,
                });

                Draggable.get(el)?.disable();

                return;
            }

            if (!restoreBounds.current) return;

            const { width, height, x, y } = restoreBounds.current;
            el.style.width = width;
            el.style.height = height;
            gsap.set(el, { x, y });
            restoreBounds.current = null;
            Draggable.get(el)?.enable().update();
        }, [isMaximized]);

        return (
            <section
                id={windowKey}
                ref={ref}
                onPointerDownCapture={() => focusWindow(windowKey)}
                inert={Boolean(launch)}
                style={{ zIndex, visibility: launch ? "hidden" : undefined }}
                className={`absolute glass-window window-${windowKey}`}
            >
                <div
                    ref={glassRef}
                    className="glass-surface win-glass-backdrop"
                    aria-hidden="true"
                >
                    <div className="glass-rim" />
                </div>

                <div ref={uiRef} className="win-ui-surface">
                    <Component
                        {...props}
                        hasOpened={hasOpened}
                        onContentReady={setContentReady}
                    />
                </div>

                <GlassLens
                    surfaceRef={glassRef}
                    pointerRef={uiRef}
                    filterId={`${windowKey}-liquid-lens`}
                    resizeDelay={80}
                    onReady={isOpen ? setGlassReady : undefined}
                    isActive={isOpen && !isMinimized}
                />
                {!isMaximized &&
                    resizeHandles.map(({ edge, position }) => (
                        <div
                            key={edge}
                            onPointerDown={(event) => startResize(event, edge)}
                            onPointerMove={moveResize}
                            onLostPointerCapture={finishResize}
                            className={`absolute z-10 touch-none ${position}`}
                        />
                    ))}
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.Name || "Component"})`;

    return memo(Wrapped);
};

export default windowWrapper;
