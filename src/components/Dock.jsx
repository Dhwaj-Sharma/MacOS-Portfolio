import { useLayoutEffect, useRef } from "react";
import { Tooltip } from "react-tooltip";
import gsap from "gsap";
import { dockApps } from "#constants";
import { useGSAP } from "@gsap/react";
import useWindowStore from "#store/window";
import GlassLens from "./GlassLens";

const Dock = () => {
    const { windows, openWindow, closeWindow } = useWindowStore();
    const dockRef = useRef(null);
    const glassRef = useRef(null);

    useGSAP(() => {
        const dock = dockRef.current;
        if (!dock) return;
        const observer = new ResizeObserver((entries) => {
            entries.forEach(({ target, contentRect }) => {
                if (!contentRect.width) return;

                target.parentElement?.style.setProperty(
                    "--dock-slot-width",
                    contentRect.width + "px",
                );
            });
        });

        dock.querySelectorAll(".dock-entry").forEach((entry) =>
            observer.observe(entry),
        );

        const nudgeTimers = new Map();

        const nudgeNeighbors = (slot) => {
            const visibleSlots = Array.from(
                dock.querySelectorAll('.dock-slot[data-visible="true"]'),
            );
            const index = visibleSlots.indexOf(slot);
            if (index < 0) return;

            const neighbors = [
                [visibleSlots[index - 1], "nudge-left"],
                [visibleSlots[index + 1], "nudge-right"],
            ];

            neighbors.forEach(([neighbor, className]) => {
                if (!neighbor) return;

                neighbor.classList.remove("nudge-left", "nudge-right");
                void neighbor.offsetWidth;
                neighbor.classList.add(className);
            });
        };

        const visibilityObserver = new MutationObserver((changes) => {
            changes.forEach(({ target, oldValue }) => {
                const visible = target.dataset.visible;
                if (oldValue === visible) return;

                const entry = target.querySelector(".dock-entry");
                const icon = entry?.querySelector(".dock-icon");
                if (!entry || !icon) return;

                gsap.killTweensOf(icon);
                gsap.set(icon, { scale: 1, y: 0 });

                entry.classList.remove("is-arriving", "is-removing");
                entry.classList.add(
                    visible === "true" ? "is-arriving" : "is-removing",
                );
                entry.classList.toggle("is-shimmering", visible === "true");

                clearTimeout(nudgeTimers.get(target));
                nudgeTimers.delete(target);

                if (visible === "true") {
                    const timer = setTimeout(() => {
                        nudgeTimers.delete(target);
                        nudgeNeighbors(target);
                    }, 150);

                    nudgeTimers.set(target, timer);
                }
            });
        });

        visibilityObserver.observe(dock, {
            subtree: true,
            attributes: true,
            attributeFilter: ["data-visible"],
            attributeOldValue: true,
        });

        const getIcons = () => dock.querySelectorAll(".dock-icon");

        const animateIcons = (mouseX) => {
            const { left } = dock.getBoundingClientRect();

            getIcons().forEach((icon) => {
                if (icon.closest("[inert], .is-arriving, .is-removing")) return;
                const { left: iconLeft, width } = icon.getBoundingClientRect();
                const center = iconLeft - left + width / 2;
                const distance = Math.abs(mouseX - center);
                const intensity = Math.exp(-(distance ** 2.5) / 2000);

                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: "power1.out",
                });
            });
        };

        const handleMouseMove = (e) => {
            const { left } = dock.getBoundingClientRect();
            animateIcons(e.clientX - left);
        };
        const resetIcons = () =>
            getIcons().forEach((icon) =>
                gsap.to(icon, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power1.out",
                }),
            );
        dock.addEventListener("mousemove", handleMouseMove);
        dock.addEventListener("mouseleave", resetIcons);

        return () => {
            observer.disconnect();
            visibilityObserver.disconnect();
            nudgeTimers.forEach((timer) => clearTimeout(timer));
            dock.removeEventListener("mousemove", handleMouseMove);
            dock.removeEventListener("mouseleave", resetIcons);
        };
    }, []);

    useLayoutEffect(() => {
        let active = true;

        for (const [id, win] of Object.entries(windows)) {
            if (win.launch !== "landing") continue;

            const icon = dockRef.current.querySelector(
                `[data-app="${id}"] img`,
            );
            const hop = icon
                ?.getAnimations()
                .find(
                    (animation) =>
                        animation.animationName === "macClassicDouble",
                );

            const show = () => {
                if (active) useWindowStore.getState().showWindow(id);
            };

            if (
                !hop ||
                !icon.offsetWidth ||
                hop.currentTime <= hop.effect.getTiming().delay
            ) {
                show();
                continue;
            }

            const { delay, duration } = hop.effect.getTiming();
            const cycle = (hop.currentTime - delay) / duration;
            const landing = cycle % 1 < 0.46 ? 0.46 : 1;

            hop.effect.updateTiming({
                iterations: Math.floor(cycle) + landing,
            });

            hop.finished.then(show, show);
        }

        return () => {
            active = false;
        };
    }, [windows]);

    const toggleApp = (app) => {
        if (!app.canOpen) return;

        const window = windows[app.id];

        if (!window) {
            console.error(`Window not found for app: ${app.id}`);
            return;
        }

        if (window.isOpen && !window.isMinimized) {
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }
    };

    return (
        <section id="dock" className="desktop-dock">
            <div ref={dockRef} className="dock-container">
                <div
                    ref={glassRef}
                    className="glass-surface dock-glass"
                    aria-hidden="true"
                >
                    <div className="glass-rim" />
                </div>
                {dockApps.map(({ id, name, icon, canOpen, showWhenOpen }) => {
                    const isVisible =
                        !showWhenOpen || Boolean(windows[id]?.isOpen);

                    return (
                        <div
                            key={id}
                            className="dock-slot relative flex justify-center z-10"
                            data-visible={isVisible}
                            inert={!isVisible}
                            onAnimationEnd={(event) => {
                                if (event.target !== event.currentTarget)
                                    return;
                                event.currentTarget.classList.remove(
                                    "nudge-left",
                                    "nudge-right",
                                );
                            }}
                        >
                            <div
                                className="dock-entry"
                                data-bouncing={Boolean(windows[id]?.launch)}
                                data-temporary={Boolean(showWhenOpen)}
                                onAnimationEnd={(event) => {
                                    if (event.target !== event.currentTarget)
                                        return;
                                    event.currentTarget.classList.remove(
                                        "is-arriving",
                                        "is-removing",
                                    );
                                }}
                            >
                                <button
                                    type="button"
                                    className="dock-icon"
                                    data-app={id}
                                    aria-label={name}
                                    data-tooltip-id={
                                        isVisible ? "dock-tooltip" : undefined
                                    }
                                    data-tooltip-content={name}
                                    data-tooltip-delay-show={150}
                                    disabled={!canOpen}
                                    onClick={() => toggleApp({ id, canOpen })}
                                >
                                    <img
                                        src={`/images/${icon}`}
                                        alt={name}
                                        loading="lazy"
                                        className={canOpen ? "" : "opacity-60"}
                                    />
                                    <span
                                        className="dock-shimmer"
                                        aria-hidden="true"
                                        onAnimationEnd={(event) => {
                                            event.currentTarget
                                                .closest(".dock-entry")
                                                ?.classList.remove(
                                                    "is-shimmering",
                                                );
                                        }}
                                    />
                                </button>
                            </div>
                        </div>
                    );
                })}
                <Tooltip id="dock-tooltip" place="top" className="tooltip" />
            </div>

            <GlassLens
                surfaceRef={glassRef}
                pointerRef={dockRef}
                filterId="dock-liquid-lens"
            />
        </section>
    );
};

export default Dock;
