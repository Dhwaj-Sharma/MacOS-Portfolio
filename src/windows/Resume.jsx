import { WindowControls } from "#components";
import windowWrapper from "#hoc/windowWrapper";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PDF_RENDER_WIDTH = 1152;

const Resume = ({ onContentReady }) => {
    const contentRef = useRef(null);
    const [pageWidth, setPageWidth] = useState();

    const [viewer, setViewer] = useState(null);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        onContentReady(status !== "loading");
    }, [status, onContentReady]);

    useEffect(() => {
        let active = true;

        const loadResume = async () => {
            try {
                const [module, response] = await Promise.all([
                    import("./ResumeViewer"),
                    fetch("/files/resume.pdf"),
                ]);

                if (!response.ok) throw new Error("Resume download failed");

                const file = await response.blob();

                if (active) setViewer({ Component: module.default, file });
            } catch (error) {
                console.error("Resume failed to load", error);
                if (active) setStatus("error");
            }
        };

        loadResume();

        return () => {
            active = false;
        };
    }, []);

    useEffect(() => {
        const content = contentRef.current;
        if (!content) return;

        const observer = new ResizeObserver(([entry]) => {
            const width = Math.floor(entry.contentRect.width);
            if (width > 0) setPageWidth(width);
        });

        observer.observe(content);

        return () => observer.disconnect();
    }, []);

    return (
        <div className="flex h-full flex-col">
            <div className="window-header shrink-0">
                <WindowControls target="resume" />
                <h2>Resume.pdf</h2>

                <a
                    href="files/resume.pdf"
                    download
                    className="cursor-pointer"
                    title="Download Resume"
                >
                    <Download className="icon" />
                </a>
            </div>

            <div className="win-body">
                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div
                        ref={contentRef}
                        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto"
                    >
                        <div
                            className="relative"
                            style={{
                                width: PDF_RENDER_WIDTH,
                                zoom: (pageWidth ?? 576) / PDF_RENDER_WIDTH,
                            }}
                        >
                            {status === "loading" && (
                                <img
                                    src="/images/resume-preview.webp"
                                    alt="Loading résumé"
                                    width={306}
                                    height={396}
                                    className="absolute inset-0 z-10 w-full pointer-events-none"
                                />
                            )}

                            {status === "error" && (
                                <p role="alert">
                                    Couldn’t display the résumé. Use the
                                    download button above.
                                </p>
                            )}

                            {viewer && status !== "error" && (
                                <viewer.Component
                                    file={viewer.file}
                                    width={PDF_RENDER_WIDTH}
                                    onReady={() => setStatus("ready")}
                                    onError={() => setStatus("error")}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ResumeWindow = windowWrapper(Resume, "resume");

export default ResumeWindow;
