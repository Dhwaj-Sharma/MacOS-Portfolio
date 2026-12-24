import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url,
).toString();

const ResumeViewer = ({ file, width, onReady, onError }) => {
    return (
        <Document
            file={file}
            loading={null}
            onSourceError={onError}
            onLoadError={onError}
        >
            <Page
                pageNumber={1}
                width={width}
                renderTextLayer
                renderAnnotationLayer
                loading={null}
                onLoadError={onError}
                onRenderError={onError}
                onRenderSuccess={onReady}
            />
        </Document>
    );
};

export default ResumeViewer;
