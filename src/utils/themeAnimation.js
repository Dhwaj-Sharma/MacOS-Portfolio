export const clamp01 = (v) => Math.max(0, Math.min(1, v));

export const lerp = (a, b, t) => a + (b - a) * t;

export const easeSilky = (x) => {
    const c = clamp01(x);
    const sine = 0.5 - 0.5 * Math.cos(Math.PI * c);
    const cubic = c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;

    return sine * 0.65 + cubic * 0.35;
};

const getWaveStyles = ({ cx, cy, maxR }, progress) => {
    const eased = easeSilky(progress);
    const feather = 260;
    const outer = eased * (maxR + feather + 40);
    const inner = Math.max(0, outer - feather);

    const mask = `radial-gradient(circle at ${cx}px ${cy}px,
        black ${inner.toFixed(1)}px,
        transparent ${outer.toFixed(1)}px)`;

    const blur = (1 - eased) * 10;

    return {
        maskImage: mask,
        filter: blur > 0.12 ? `blur(${blur.toFixed(2)}px)` : "none",
        transform: `scale(${1 + (1 - eased) * 0.018})`,
    };
};

export const renderThemeWave = (wave, progress) => {
    const styles = getWaveStyles(wave, progress);

    Object.assign(wave.layer.style, styles);
    wave.layer.style.webkitMaskImage = styles.maskImage;
};

const getWaveBounds = (button) => {
    const { left, top, width, height } = button.getBoundingClientRect();
    const cx = left + width / 2;
    const cy = top + height / 2;

    const maxR = Math.hypot(
        Math.max(cx, window.innerWidth - cx),
        Math.max(cy, window.innerHeight - cy),
    );

    return { cx, cy, maxR };
};

export const animateWindowWave = (button) => {
    const bounds = getWaveBounds(button);
    const { cx, cy } = bounds;

    const frames = Array.from({ length: 81 }, (_, i) => ({
        ...getWaveStyles(bounds, i / 80),
        transformOrigin: `${cx}px ${cy}px`,
    }));

    return document.documentElement.animate(frames, {
        duration: 640,
        fill: "both",
        pseudoElement: "::view-transition-new(root)",
    });
};

export const createThemeWave = (scene, isDark, button) => {
    const { cx, cy, maxR } = getWaveBounds(button);

    const layer = document.createElement("div");
    const theme = isDark ? "dark" : "light";
    const scrollPositions = [];

    layer.className = "theme-wave";
    layer.dataset.windowTheme = theme;

    Array.from(scene.children).forEach((child) => {
        if (!child.matches(".desktop-scene, .glass-window")) return;
        if (
            child.style.display === "none" ||
            child.style.visibility === "hidden"
        )
            return;

        const copy = child.cloneNode(true);

        if (copy.matches(".desktop-scene")) {
            copy.dataset.theme = theme;
        }

        const selector =
            ".overflow-y-auto, .overflow-x-auto, .sidebar-scroll, .window-finder .content, canvas";

        const originals = child.querySelectorAll(selector);
        const copies = copy.querySelectorAll(selector);

        originals.forEach((element, i) => {
            const cloned = copies[i];

            if (element.scrollTop || element.scrollLeft) {
                scrollPositions.push({
                    element: cloned,
                    top: element.scrollTop,
                    left: element.scrollLeft,
                });
            }

            if (
                element instanceof HTMLCanvasElement &&
                element.width &&
                element.height
            ) {
                cloned.getContext("2d")?.drawImage(element, 0, 0);
            }
        });

        layer.appendChild(copy);
    });
    layer.inert = true;
    layer.setAttribute("aria-hidden", "true");

    layer.querySelector(".e2-morph-btn")?.remove();
    layer.querySelector("#dock-tooltip")?.remove();

    layer
        .querySelectorAll("svg > defs > filter")
        .forEach((filter) => filter.closest("svg").remove());

    layer
        .querySelectorAll("[id]")
        .forEach((element) => element.removeAttribute("id"));

    layer
        .querySelectorAll("[data-tooltip-id]")
        .forEach((element) => element.removeAttribute("data-tooltip-id"));

    layer.style.transformOrigin = `${cx}px ${cy}px`;

    const wave = { layer, isDark, cx, cy, maxR, scrollPositions };
    renderThemeWave(wave, 0);

    return wave;
};
