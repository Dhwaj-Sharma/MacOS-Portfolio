import { WindowControls } from "#components";
import { blogPosts } from "#constants";
import windowWrapper from "#hoc/windowWrapper";
import {
    ChevronLeft,
    ChevronRight,
    Copy,
    MoveRight,
    PanelLeft,
    Plus,
    Search,
    Share,
    ShieldHalf,
} from "lucide-react";

const Safari = () => {
    return (
        <div className="flex h-full flex-col">
            <div className="window-header shrink-0">
                <WindowControls target="safari" />

                <PanelLeft className="ml-10 icon" />

                <div className="flex items-center gap-1 ml-5">
                    <ChevronLeft className="icon" />
                    <ChevronRight className="icon" />
                </div>

                <div className="mx-2 min-w-0 flex-1 flex-center gap-3">
                    <ShieldHalf className="icon" />

                    <div className="search glass-capsule" data-clickable="true">
                        <Search className="icon" />

                        <input
                            type="text"
                            placeholder="Search or enter website name"
                            className="min-w-0 flex-1"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-5">
                    <Share className="icon" />
                    <Plus className="icon" />
                    <Copy className="icon" />
                </div>
            </div>
            <div className="win-body">
                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div className="min-h-0 flex-1 overflow-y-auto">
                        <div className="blog">
                            <h2>Research & Certifications</h2>

                            <div className="space-y-4">
                                {blogPosts.map(
                                    ({
                                        id,
                                        image,
                                        title,
                                        date,
                                        link,
                                        action,
                                    }) => (
                                        <div key={id} className="blog-post">
                                            <div className="col-span-2">
                                                {" "}
                                                <img src={image} alt={title} />
                                            </div>
                                            <div className="content">
                                                <h3>{title}</h3>
                                                <p>{date}</p>
                                                {link && (
                                                    <a
                                                        href={link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        {action}
                                                        <MoveRight className="icon-hover" />
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SafariWindow = windowWrapper(Safari, "safari");

export default SafariWindow;
