import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?worker&url";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

const ResumeViewer = ({ file, width, onReady, onError }) => {
    const [pageCount, setPageCount] = useState(0);

    return (
        <Document
            file={file}
            loading={null}
            onSourceError={onError}
            onLoadError={onError}
            onLoadSuccess={({ numPages }) => setPageCount(numPages)}
            className="flex flex-col gap-3"
        >
            {Array.from({ length: pageCount }, (_, index) => (
                <Page
                    key={index + 1}
                    pageNumber={index + 1}
                    width={width}
                    renderTextLayer
                    renderAnnotationLayer
                    loading={null}
                    onLoadError={onError}
                    onRenderError={onError}
                    onRenderSuccess={index === 0 ? onReady : undefined}
                />
            ))}
        </Document>
    );
};

export default ResumeViewer;
