import { techStack } from "#constants";
import windowWrapper from "#hoc/windowWrapper";
import { Check, Flag } from "lucide-react";
import { WindowControls } from "#components";

const Terminal = () => {
    return (
        <div className="flex h-full flex-col">
            <div className="window-header shrink-0">
                <WindowControls target="terminal" />
                <h2>Tech Stack</h2>
            </div>

            <div className="win-body">
                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div className="techstack min-h-0 flex-1 overflow-y-auto">
                        <p>
                            <span className="font-bold">@Dhwaj % </span>
                            Show Tech Stack
                        </p>
                        <div className="label">
                            <p className="w-32">Category</p>
                            <p>Technologies</p>
                        </div>

                        <ul className="content">
                            {techStack.map(({ category, items }) => (
                                <li key={category}>
                                    <Check className="check" size={20} />
                                    <h3>{category}</h3>
                                    <ul>
                                        {items.map((item, i) => (
                                            <li key={i}>
                                                {item}
                                                {i < items.length - 1
                                                    ? ","
                                                    : ""}
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ul>
                        <div className="footnote">
                            <p>
                                <Check size={20} /> {techStack.length} of{" "}
                                {techStack.length} loaded successfully (100%)
                            </p>

                            <p className="render-time">
                                <Flag size={15} fill="currentColor" />
                                Render time: 59ms
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TerminalWindow = windowWrapper(Terminal, "terminal");

export default TerminalWindow;
