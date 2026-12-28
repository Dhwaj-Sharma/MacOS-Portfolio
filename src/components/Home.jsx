import { locations } from "#constants";
import useLocationStore from "#store/location";
import useWindowStore from "#store/window";
import { useGSAP } from "@gsap/react";
import clsx from "clsx";
import { Draggable } from "gsap/Draggable";
import { useRef } from "react";

const desktopItems = [...locations.work.children, locations.resume.children[0]];

const Home = () => {
    const { setActiveLocation } = useLocationStore();
    const { openWindow } = useWindowStore();
    const homeRef = useRef(null);

    const handleOpenItem = (item) => {
        if (item.fileType === "pdf") return openWindow("resume");

        setActiveLocation(item);
        openWindow("finder");
    };

    useGSAP(
        () => {
            Draggable.create(".folder", {
                onPressInit() {
                    this.applyBounds(this.target.closest("main"));
                },
            });
        },
        { scope: homeRef },
    );

    return (
        <section ref={homeRef} id="home" className="desktop-home">
            <ul>
                {desktopItems.map((item) => (
                    <li
                        key={item.id}
                        className={clsx("group folder", item.windowPosition)}
                        onClick={() => handleOpenItem(item)}
                    >
                        <img src={item.icon} alt={item.name} />
                        <p>{item.name}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default Home;
