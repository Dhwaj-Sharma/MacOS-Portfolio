import useWindowStore from "#store/window";
import { navIcons, navLinks } from "../constants";
import dayjs from "dayjs";
import { useEffect, useRef, useState } from "react";
import GlassLens from "./GlassLens";

const getClockText = () => dayjs().format("ddd MMM D h:mm A");

const Navbar = () => {
    const { openWindow, nextZIndex } = useWindowStore();
    const navRef = useRef(null);
    const pillRef = useRef(null);
    const [clockText, setClockText] = useState(getClockText);

    useEffect(() => {
        const timer = setInterval(() => setClockText(getClockText()), 1000);
        return () => clearInterval(timer);
    }, []);

    const showPill = (event) => {
        const nav = navRef.current;
        const pill = pillRef.current;
        if (!nav || !pill) return;

        const navRect = nav.getBoundingClientRect();
        const button = event.currentTarget.getBoundingClientRect();

        pill.style.width = `${button.width}px`;
        pill.style.transform = `translate3d(${button.left - navRect.left}px, -50%, 0)`;
        pill.style.opacity = "1";
    };

    const hidePill = () => {
        if (pillRef.current) pillRef.current.style.opacity = "0";
    };

    return (
        <>
            <nav
                ref={navRef}
                className="glass-nav glass-surface"
                style={{ zIndex: nextZIndex }}
                onPointerLeave={hidePill}
            >
                <div className="glass-rim" aria-hidden="true" />
                <div
                    ref={pillRef}
                    className="nav-hover-pill"
                    aria-hidden="true"
                />

                <div className="nav-left">
                    <img
                        src="/images/logo.svg"
                        alt=""
                        className="-translate-y-px"
                    />
                    <p className="n-btn n-brand cursor-default">
                        Dhwaj's Portfolio
                    </p>

                    <ul className="nav-center">
                        {navLinks.map(({ id, name, type }) => (
                            <li key={id}>
                                <button
                                    type="button"
                                    className="n-btn"
                                    onClick={() => openWindow(type)}
                                    onPointerEnter={showPill}
                                    onPointerLeave={hidePill}
                                    onFocus={showPill}
                                    onBlur={hidePill}
                                >
                                    {name}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="nav-right">
                    <ul className="nav-status">
                        {navIcons.map(({ id, img }) => (
                            <li key={id}>
                                <img src={img} alt="" />
                            </li>
                        ))}
                    </ul>
                    <span className="nav-divider" aria-hidden="true" />
                    <time className="n-clock">{clockText}</time>
                </div>
            </nav>

            <GlassLens surfaceRef={navRef} filterId="macos-liquid-lens" />
        </>
    );
};

export default Navbar;
