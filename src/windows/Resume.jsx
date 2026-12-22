import { WindowControls } from "#components";
import windowWrapper from "#hoc/windowWrapper";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const PDF_RENDER_WIDTH = 1152;

const Resume = () => {
    const contentRef = useRef(null);
    const [pageWidth, setPageWidth] = useState();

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
            <div id="window-header" className="shrink-0">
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
                            style={{
                                zoom: (pageWidth ?? 576) / PDF_RENDER_WIDTH,
                            }}
                        >
                            <Document file="files/resume.pdf">
                                <Page
                                    pageNumber={1}
                                    width={PDF_RENDER_WIDTH}
                                    renderTextLayer
                                    renderAnnotationLayer
                                />
                            </Document>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ResumeWindow = windowWrapper(Resume, "resume");

export default ResumeWindow;
