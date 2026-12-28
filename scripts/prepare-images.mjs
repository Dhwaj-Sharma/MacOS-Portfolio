import { readFile, writeFile } from "node:fs/promises";
import { createCanvas } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const data = new Uint8Array(await readFile("public/files/resume.pdf"));
const task = getDocument({ data });
const pdf = await task.promise;
const page = await pdf.getPage(1);
const viewport = page.getViewport({ scale: 0.5 });
const canvas = createCanvas(viewport.width, viewport.height);

await page.render({
    canvasContext: canvas.getContext("2d"),
    viewport,
}).promise;

await writeFile(
    "public/images/resume-preview.webp",
    canvas.toBuffer("image/webp", 78),
);

await task.destroy();
