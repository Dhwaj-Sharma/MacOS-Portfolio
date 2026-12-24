import { readFile, writeFile } from "node:fs/promises";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

for (const name of ["wallpaper-Dark", "wallpaper"]) {
    const image = await loadImage(`public/images/${name}.webp`);

    for (const width of [1600, 2560, 3840]) {
        const height = Math.round((image.height * width) / image.width);
        const canvas = createCanvas(width, height);
        const context = canvas.getContext("2d");

        context.imageSmoothingQuality = "high";
        context.drawImage(image, 0, 0, width, height);

        await writeFile(
            `public/images/${name}-${width}.webp`,
            canvas.toBuffer("image/webp", 95),
        );
    }
}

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
