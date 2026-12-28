import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
gsap.registerPlugin(Draggable);
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
    animateWindowWave,
    createThemeWave,
    renderThemeWave,
} from "./utils/themeAnimation";
import useWindowStore from "#store/window";

import { Navbar, Welcome, Dock, Home } from "#components";
import windowComponents from "#windows";

const RequestedWindow = ({ load, windowKey }) => {
    const [Window, setWindow] = useState(null);

    useEffect(() => {
        let active = true;

        load()
            .then((module) => {
                if (active) setWindow(() => module.default);
            })
            .catch((error) => {
                if (!active) return;
                console.error("Window failed to load", error);
                useWindowStore.getState().closeWindow(windowKey);
                useWindowStore.setState((state) => {
                    delete state.requestedWindows[windowKey];
                });
                window.alert(
                    "Could not load this app. Refresh the page and try again.",
                );
            });

        return () => {
            active = false;
        };
    }, [load, windowKey]);

    return Window ? <Window /> : null;
};

const App = () => {
    const [isDark, setIsDark] = useState(true);
    const [desktopDark, setDesktopDark] = useState(true);
    const nextZIndex = useWindowStore((state) => state.nextZIndex);
    const requestedWindows = useWindowStore((state) => state.requestedWindows);

    const sceneRef = useRef(null);
    const waveHostRef = useRef(null);
    const activeWaves = useRef([]);
    const windowTransition = useRef(null);

    const lightReady = useRef(null);
    const waitingForLight = useRef(false);

    const prepareLight = () => {
        if (lightReady.current) return lightReady.current;

        const image = new window.Image();
        image.fetchPriority = "low";
        image.src = "/images/wallpaper.avif";

        lightReady.current = image
            .decode()
            .then(() => image)
            .catch((error) => {
                lightReady.current = null;
                console.error("Light wallpaper failed to load", error);
                return null;
            });

        return lightReady.current;
    };

    useEffect(() => {
        if (document.readyState === "complete") {
            prepareLight();
            return;
        }

        window.addEventListener("load", prepareLight, { once: true });

        return () => window.removeEventListener("load", prepareLight);
    }, []);

    useEffect(() => {
        const waves = activeWaves.current;

        return () => {
            waves.forEach((wave) => {
                wave.animation.kill();
                wave.layer.remove();
            });

            waves.length = 0;
        };
    }, []);

    const toggleTheme = async (event) => {
        if (activeWaves.current.length > 0 || windowTransition.current) return;
        const button = event.currentTarget;

        if (isDark) {
            if (waitingForLight.current) return;

            waitingForLight.current = true;
            const light = await prepareLight();
            waitingForLight.current = false;

            if (!light) return;
        }
        const scene = sceneRef.current;
        const nextDark = !isDark;
        const { windows } = useWindowStore.getState();
        const hasVisibleWindow = Object.values(windows).some(
            ({ isOpen, isMinimized, launch }) =>
                isOpen && !isMinimized && !launch,
        );

        if (hasVisibleWindow && document.startViewTransition) {
            const transition = document.startViewTransition(() => {
                flushSync(() => {
                    setIsDark(nextDark);
                    setDesktopDark(nextDark);
                });
            });

            windowTransition.current = transition;

            try {
                await transition.ready;
                animateWindowWave(button);
            } catch (error) {
                console.warn("Theme animation skipped", error);
                transition.skipTransition();
            } finally {
                await transition.finished;
                windowTransition.current = null;
            }

            return;
        }
        const host = waveHostRef.current;
        if (!scene || !host) return;

        const waves = activeWaves.current;

        const wave = createThemeWave(scene, nextDark, button);
        const progress = { value: 0 };

        host.appendChild(wave.layer);
        wave.scrollPositions.forEach(({ element, top, left }) => {
            element.scrollTop = top;
            element.scrollLeft = left;
        });
        waves.push(wave);

        setIsDark(nextDark);

        wave.animation = gsap.to(progress, {
            value: 1,
            duration: 0.64,
            ease: "none",
            onUpdate: () => renderThemeWave(wave, progress.value),
            onComplete: () => {
                wave.done = true;
                let finished;

                while (waves[0]?.done) {
                    finished = waves.shift();
                    finished.layer.remove();
                }

                if (!finished) return;

                flushSync(() => {
                    setDesktopDark(finished.isDark);
                });
            },
        });
    };

    return (
        <main ref={sceneRef} data-window-theme={desktopDark ? "dark" : "light"}>
            <div
                className="desktop-scene contents"
                data-theme={desktopDark ? "dark" : "light"}
            >
                <div className="desktop-wallpaper" aria-hidden="true" />
                <Navbar isDark={isDark} onToggle={toggleTheme} />
                <Welcome />
                <Dock />
                <Home />
            </div>

            <div
                ref={waveHostRef}
                className="theme-wave-host"
                aria-hidden="true"
                style={{ zIndex: nextZIndex }}
            />
            {Object.keys(requestedWindows).map((key) => (
                <RequestedWindow
                    key={key}
                    windowKey={key}
                    load={windowComponents[key]}
                />
            ))}
        </main>
    );
};

export default App;
