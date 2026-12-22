import { Mail, Search } from "lucide-react";
import windowWrapper from "#hoc/windowWrapper";
import { WindowControls } from "#components";
import { gallery, photosLinks } from "#constants";
import useWindowStore from "#store/window";

const Photos = () => {
    const { openWindow } = useWindowStore();
    return (
        <div className="flex h-full flex-col">
            <div id="window-header" className="shrink-0">
                <WindowControls target="photos" />

                <div className="w-full flex justify-end items-center gap-3">
                    <Mail className="icon" />
                    <Search className="icon" />
                </div>
            </div>

            <div className="win-body">
                <div className="sidebar win-panel" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />
                    <div className="sidebar-scroll">
                        <h2>Photos</h2>

                        <ul>
                            {photosLinks.map(({ id, icon, title }) => (
                                <li key={id}>
                                    <img src={icon} alt={title} />
                                    <p>{title}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div className="gallery min-h-0 overflow-y-auto">
                        <ul>
                            {gallery.map(({ id, img }) => (
                                <li
                                    key={id}
                                    onClick={() =>
                                        openWindow("imgfile", {
                                            id,
                                            name: "Gallery Image",
                                            icon: "/images/image.png",
                                            kind: "file",
                                            fileType: "img",
                                            imageUrl: img,
                                        })
                                    }
                                >
                                    <img
                                        src={img}
                                        alt={`Gallery image ${id}`}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PhotosWindow = windowWrapper(Photos, "photos");

export default PhotosWindow;
