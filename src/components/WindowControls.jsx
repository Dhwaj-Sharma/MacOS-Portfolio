import useWindowStore from "#store/window";
import { X, Minus, Plus } from "lucide-react";

const WindowControls = ({ target }) => {
    const { closeWindow, minimizeWindow, toggleMaximize } = useWindowStore();

    return (
        <div className="window-controls" data-clickable="true">
            <div className="close" onClick={() => closeWindow(target)}>
                <X />
            </div>

            <div className="minimize" onClick={() => minimizeWindow(target)}>
                <Minus />
            </div>

            <div className="maximize" onClick={() => toggleMaximize(target)}>
                <Plus />
            </div>
        </div>
    );
};

export default WindowControls;
