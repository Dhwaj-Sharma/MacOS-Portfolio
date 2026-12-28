import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useWindowStore = create(
    immer((set) => ({
        windows: WINDOW_CONFIG,
        requestedWindows: {},
        nextZIndex: INITIAL_Z_INDEX + 1,

        openWindow: (windowKey, data = null) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return; // If windowKey is invalid, do nothing
                state.requestedWindows[windowKey] = true;
                if (!win.isOpen) win.launch = "loading";
                win.isOpen = true;
                win.isMinimized = false;
                win.zIndex = state.nextZIndex;
                win.data = data ?? win.data;
                state.nextZIndex++;
            }),
        finishLoading: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (win?.launch === "loading") win.launch = "landing";
            }),
        showWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (win?.launch === "landing") win.launch = null;
            }),
        closeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win) return; // If windowKey is invalid, do nothing
                win.launch = null;
                win.isOpen = false;
                win.isMinimized = false;
                win.isMaximized = false;
                win.zIndex = INITIAL_Z_INDEX;
                win.data = null;
            }),
        minimizeWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win?.isOpen) return;
                win.isMinimized = true;
            }),
        toggleMaximize: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                if (!win?.isOpen) return;
                win.isMaximized = !win.isMaximized;
            }),
        focusWindow: (windowKey) =>
            set((state) => {
                const win = state.windows[windowKey];
                win.zIndex = state.nextZIndex++;
            }),
    })),
);

export default useWindowStore;
