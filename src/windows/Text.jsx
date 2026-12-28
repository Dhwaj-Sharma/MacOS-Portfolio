import windowWrapper from "#hoc/windowWrapper";
import { WindowControls } from "#components";
import useWindowStore from "#store/window";
import { useLayoutEffect, useRef } from "react";

const Text = () => {
    const { windows } = useWindowStore();
    const drafts = useRef({});
    const data = windows.txtfile?.data;
    const preparing = Boolean(windows.txtfile?.launch);
    const editorRef = useRef(null);
    const caretRef = useRef(null);
    const draftKey = data?.draftKey;
    const originalDescription = data?.description;

    useLayoutEffect(() => {
        const editor = editorRef.current;
        if (!editor) return;

        const paragraphs =
            drafts.current[draftKey] ??
            (Array.isArray(originalDescription) ? originalDescription : []);

        editor.replaceChildren(
            ...paragraphs.map((text) => {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;
                return paragraph;
            }),
        );

        if (preparing) return;

        const frame = requestAnimationFrame(() => {
            editor.focus({ preventScroll: true });

            const lastParagraph = editor.lastElementChild ?? editor;
            const lastText = lastParagraph.lastChild;
            const selection = window.getSelection();

            if (lastText?.nodeType === Node.TEXT_NODE) {
                selection?.collapse(lastText, lastText.length);
            } else {
                selection?.collapse(
                    lastParagraph,
                    lastParagraph.childNodes.length,
                );
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [draftKey, originalDescription, preparing]);

    useLayoutEffect(() => {
        const editor = editorRef.current;
        const caret = caretRef.current;
        const wrapper = caret?.parentElement;

        if (!editor || !caret || !wrapper) return;

        let fadeTimer;

        const hideCaret = () => {
            clearTimeout(fadeTimer);
            caret.classList.remove("is-idle");
            caret.hidden = true;
            editor.style.caretColor = "";
        };

        const placeCaret = () => {
            const selection = window.getSelection();

            if (
                document.activeElement !== editor ||
                !selection?.isCollapsed ||
                !selection.rangeCount ||
                !editor.contains(selection.anchorNode)
            ) {
                hideCaret();
                return;
            }

            const position = selection.getRangeAt(0).getBoundingClientRect();
            const bounds = wrapper.getBoundingClientRect();

            if (!position.height || !wrapper.offsetWidth) {
                hideCaret();
                return;
            }

            const scale = bounds.width / wrapper.offsetWidth;
            const pixelRatio = window.devicePixelRatio;
            const snap = (value) => Math.round(value * pixelRatio) / pixelRatio;

            const x = (snap(position.left) - bounds.left) / scale;
            const y = (snap(position.top) - bounds.top) / scale;

            caret.style.height = `${position.height / scale}px`;
            caret.style.transform = `translate(${x}px, ${y}px)`;
            caret.hidden = false;
            editor.style.caretColor = "transparent";
            clearTimeout(fadeTimer);
            caret.classList.remove("is-idle");
            fadeTimer = setTimeout(() => caret.classList.add("is-idle"), 400);
        };

        document.addEventListener("selectionchange", placeCaret);
        editor.addEventListener("focus", placeCaret);
        editor.addEventListener("input", placeCaret);
        editor.addEventListener("blur", hideCaret);

        return () => {
            document.removeEventListener("selectionchange", placeCaret);
            editor.removeEventListener("focus", placeCaret);
            editor.removeEventListener("input", placeCaret);
            editor.removeEventListener("blur", hideCaret);
            hideCaret();
        };
    }, [draftKey]);

    if (!data) return null;

    const { name, image, subtitle } = data;

    return (
        <div className="flex h-full flex-col">
            <div className="window-header shrink-0">
                <WindowControls target="txtfile" />
                <h2>{name}</h2>
            </div>

            <div className="win-body">
                <div className="win-panel flex-1" data-glass-reflection>
                    <div className="glass-rim" aria-hidden="true" />

                    <div className="min-h-0 flex-1 overflow-y-auto px-3 py-2 space-y-6">
                        {image ? (
                            <div className="w-full">
                                <img
                                    src={image}
                                    alt={name}
                                    className="w-full h-auto rounded"
                                />
                            </div>
                        ) : null}

                        {subtitle ? (
                            <h3 className="text-lg font-semibold">
                                {subtitle}
                            </h3>
                        ) : null}

                        <div className="relative">
                            <div
                                ref={editorRef}
                                className="min-h-6 space-y-3 leading-relaxed text-base whitespace-pre-wrap wrap-anywhere outline-hidden"
                                contentEditable="plaintext-only"
                                role="textbox"
                                aria-label="File contents"
                                aria-multiline="true"
                                onInput={(event) => {
                                    if (!draftKey) return;
                                    drafts.current[draftKey] =
                                        event.currentTarget.innerText.split(
                                            "\n\n",
                                        );
                                }}
                            />
                            <span
                                ref={caretRef}
                                className="text-caret"
                                aria-hidden="true"
                                hidden
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TextWindow = windowWrapper(Text, "txtfile");

export default TextWindow;
