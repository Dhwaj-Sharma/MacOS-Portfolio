import { WindowControls } from "#components";
import windowWrapper from "#hoc/windowWrapper";
import useWindowStore from "#store/window";

const Image = () => {
    const { windows } = useWindowStore();
    const data = windows.imgfile?.data;

    if (!data) return null;

    const { name, imageUrl } = data;
    return (
        <div className="flex h-full flex-col">
            <div id="window-header" className="shrink-0">
                <WindowControls target="imgfile" />
                <h2>{name}</h2>
            </div>

            <div className="win-body">
                <div className="win-panel flex-1 p-5" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={name}
                            className="min-h-0 h-full w-full max-h-[70vh] object-contain rounded"
                        />
                    ) : null}
                </div>
            </div>
        </div>
    );
};

const ImageWindow = windowWrapper(Image, "imgfile");

export default ImageWindow;
