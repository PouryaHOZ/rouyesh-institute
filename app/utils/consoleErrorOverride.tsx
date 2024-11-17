'use client'
import { createRoot } from 'react-dom/client';
const originalConsoleError = console.error;

const showErrorPopup = (msg: string | null | undefined) => {
    if (!msg) {
        console.error('Error message is null or undefined');
        return;
    }
    const popup = (
        <div
            onClick={() => {
                if (container === null) {
                    console.error('Container is null');
                    return;
                }
                container.remove();
            }}
            className="hover:opacity-50 z-[1000] duration-500 hover:cursor-pointer text-red-500 fixed bottom-10 right-10 gap-2 flex items-center flex-col shadow-xl rounded-2xl bg-white border-2 border-gray-100 w-96 h-fit py-2"
        >
            <p className="text-center w-fit font-bold">خطا</p>
            <div className="border-b-2 border-red-500 animate-[popup-loader_5s_infinite] h-1" />
            <p className="overflow-ellipsis overflow-hidden line-clamp-3 text-left px-4" style={{ direction: 'ltr' }}>
                {msg}
            </p>
        </div>
    );
    const container: HTMLElement | null = document.createElement('div');
    const root = createRoot(container);
    root.render(popup);
    document.body.appendChild(container);

    setTimeout(() => {
        if (container === null) {
            console.error('Container is null');
            return;
        }
        container.remove();
    }, 5000); // Auto-remove after 5 seconds
};

export const showSuccessPopup = (msg: string): void => {
    if (!msg) {
        console.error('Error message is null or undefined');
        return;
    }

    const popup = (
        <div
            onClick={() => {
                if (container === null) {
                    console.error('Container is null');
                    return;
                }
                container.remove();
            }}
            className="hover:opacity-50 z-[1000] duration-500 hover:cursor-pointer text-emerald-700 fixed bottom-10 right-10 gap-2 flex items-center flex-col shadow-xl rounded-2xl bg-white border-2 border-gray-100 w-96 h-fit py-2"
        >
            <div className="border-b-2 border-emerald-700 animate-[popup-loader_5s_infinite] h-1" />
            <p className="overflow-ellipsis overflow-hidden line-clamp-3 text-left px-4">{msg}</p>
        </div>
    );
    const container: HTMLElement | null = document.createElement('div');
    if (!container) {
        console.error('Container is null');
        return;
    }
    const root = createRoot(container);
    root.render(popup);
    document.body.appendChild(container);

    setTimeout(() => {
        if (container === null) {
            console.error('Container is null');
            return;
        }
        container.remove();
    }, 5000); // Auto-remove after 5 seconds
};

console.error = (...args) => {
    originalConsoleError(...args);
    showErrorPopup(args.join(' '));
};
