import { useEffect, useRef, useState } from "react";
import { WindowControls } from "#components";
import { locations } from "#constants";
import windowWrapper from "#hoc/windowWrapper";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import clsx from "clsx";
import { Search } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";

const positionPill = (pill, item) => {
    const { offsetWidth, offsetHeight, offsetLeft, offsetTop } = item;

    pill.style.width = `${offsetWidth}px`;
    pill.style.height = `${offsetHeight}px`;
    pill.style.transform = `translate3d(${offsetLeft}px, ${offsetTop}px, 0)`;
    pill.style.opacity = "1";
};

const Finder = () => {
    const { openWindow, windows } = useWindowStore();
    const { isOpen, isMinimized } = windows.finder;
    const { activeLocation, setActiveLocation } = useLocationStore();
    const contentRef = useRef(null);
    const hoverPillRef = useRef(null);
    const sidebarRef = useRef(null);
    const activePillRef = useRef(null);
    const searchInputRef = useRef(null);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const visibleItems = activeLocation.children.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
    );

    useEffect(() => {
        if (isSearchOpen) searchInputRef.current?.focus();
    }, [isSearchOpen]);

    useGSAP(
        () => {
            const content = contentRef.current;
            if (!content) return;
            const icons = Draggable.create(".icon-item", {
                cursor: "pointer",
                onPressInit() {
                    this.applyBounds(contentRef.current);
                },
            });
            let columnCount = 0;

            const observer = new ResizeObserver(() => {
                if (!content.clientWidth) return;

                const nextCount =
                    getComputedStyle(content).gridTemplateColumns.split(
                        /\s+/,
                    ).length;

                if (columnCount && nextCount !== columnCount) {
                    icons.forEach((icon) => {
                        gsap.set(icon.target, { x: 0, y: 0 });
                        icon.update();
                    });
                }

                columnCount = nextCount;
            });

            observer.observe(content);
            return () => observer.disconnect();
        },
        {
            scope: contentRef,
            dependencies: [activeLocation, searchQuery],
            revertOnUpdate: true,
        },
    );

    const openItem = (item) => {
        if (item.fileType === "pdf") return openWindow("resume");
        if (item.kind === "folder") return setActiveLocation(item);
        if (["fig", "url"].includes(item.fileType) && item.href)
            return window.open(item.href, "_blank");
        if (item.fileType === "txt") {
            return openWindow("txtfile", {
                ...item,
                draftKey: `${activeLocation.id}:${item.id}`,
            });
        }
        openWindow(`${item.fileType}${item.kind}`, item);
    };

    const hidePill = () => {
        if (hoverPillRef.current) hoverPillRef.current.style.opacity = "0";
    };

    const showPill = (event) => {
        const pill = hoverPillRef.current;
        const item = event.currentTarget;

        if (!pill) return;

        if (item.classList.contains("active")) {
            hidePill();
            return;
        }

        positionPill(pill, item);
    };

    useEffect(() => {
        if (!isOpen || isMinimized) return;
        const sidebar = sidebarRef.current;
        const pill = activePillRef.current;

        if (!sidebar || !pill) return;

        const updateActivePill = () => {
            const item = sidebar.querySelector("li.active");

            if (!item?.offsetWidth) {
                pill.style.opacity = "0";
                return;
            }

            const firstPosition = pill.style.opacity !== "1";

            if (firstPosition) pill.style.transition = "none";

            positionPill(pill, item);

            if (firstPosition) {
                void pill.offsetWidth;
                pill.style.removeProperty("transition");
            }
        };

        updateActivePill();

        const observer = new ResizeObserver(updateActivePill);
        observer.observe(sidebar);

        return () => observer.disconnect();
    }, [activeLocation, isOpen, isMinimized]);

    const renderList = (name, items) => (
        <div>
            <h3>{name}</h3>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        onPointerEnter={showPill}
                        onPointerLeave={hidePill}
                        onClick={() => {
                            setActiveLocation(item);
                            hidePill();
                        }}
                        className={clsx(
                            item.id === activeLocation.id
                                ? "active"
                                : "not-active",
                        )}
                    >
                        <img
                            src={item.icon}
                            className="size-[17px] shrink-0 object-contain"
                            alt={item.name}
                        />
                        <p className="text-sm font-medium truncate">
                            {item.name}
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );

    return (
        <>
            <div id="window-header" className="shrink-0">
                <WindowControls target="finder" />
                <div
                    className={clsx(
                        "win-search-wrap glass-capsule",
                        isSearchOpen && "open",
                    )}
                    onBlur={(event) => {
                        if (
                            !event.currentTarget.contains(event.relatedTarget)
                        ) {
                            setIsSearchOpen(false);
                        }
                    }}
                    data-clickable="true"
                >
                    <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search..."
                        aria-label="Search files"
                        tabIndex={isSearchOpen ? 0 : -1}
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                    />
                    <button
                        type="button"
                        aria-label="Toggle search"
                        aria-expanded={isSearchOpen}
                        onClick={() => {
                            setIsSearchOpen(!isSearchOpen);
                            if (isSearchOpen) setSearchQuery("");
                        }}
                    >
                        <Search size={16} />
                    </button>
                </div>
            </div>

            <div className="win-body">
                <div className="sidebar win-panel" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />
                    <div
                        className="sidebar-scroll"
                        onScroll={hidePill}
                        ref={sidebarRef}
                    >
                        <div
                            ref={hoverPillRef}
                            className="sidebar-hover-pill"
                            aria-hidden="true"
                        />
                        <div
                            ref={activePillRef}
                            className="sidebar-active-pill"
                            aria-hidden="true"
                        />
                        {renderList("Favourites", Object.values(locations))}
                        {renderList("My Projects", locations.work.children)}
                    </div>
                </div>
                <div className="win-main-shell win-panel" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />
                    <ul ref={contentRef} className="content">
                        {visibleItems.map((item) => (
                            <li
                                key={item.id}
                                className="icon-item cursor-pointer select-none"
                                onClick={() => openItem(item)}
                            >
                                <img
                                    className="icon-item-graphic"
                                    src={item.icon}
                                    alt={item.name}
                                />
                                <p className="icon-item-label">{item.name}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
};

const FinderWindow = windowWrapper(Finder, "finder");

export default FinderWindow;
