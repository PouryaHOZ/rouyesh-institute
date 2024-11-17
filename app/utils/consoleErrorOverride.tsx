'use client'
const originalConsoleError = console.error;

const showErrorPopup = (msg: string | null | undefined) => {
    if (!!document){
    if (!msg) {
        console.error('Error message is null or undefined');
        return;
    }

    const container = document.createElement('div');
    container.className =
        'hover:opacity-50 z-[1000] duration-500 hover:cursor-pointer text-red-500 fixed bottom-10 right-10 gap-2 flex items-center flex-col shadow-xl rounded-2xl bg-white border-2 border-gray-100 w-96 h-fit py-2';
    container.innerHTML = `<p class="text-center w-fit font-bold">خطا</p><div class="border-b-2 border-red-500 animate-[popup-loader_5s_infinite] h-1"></div><p class="overflow-ellipsis overflow-hidden line-clamp-3 text-left px-4">${msg}</p>`;
    container.onclick = () => {
        container.remove()
    }

    document.body.appendChild(container);

    setTimeout(() => container.remove(), 5000); // Auto-remove after 5 seconds
    } else return;
};

export const showSuccessPopup = (msg: string): void => {
    if (!!document){
        if (!msg) {
            console.error('Error message is null or undefined');
            return;
        }

    const container = document.createElement('div');
    container.className =
        'hover:opacity-50 z-[1000] duration-500 hover:cursor-pointer text-emerald-700 fixed bottom-10 right-10 gap-2 flex items-center flex-col shadow-xl rounded-2xl bg-white border-2 border-gray-100 w-96 h-fit py-2';
    container.innerHTML = `<div class="border-b-2 border-emerald-700 animate-[popup-loader_5s_infinite] h-1"></div><p class="overflow-ellipsis overflow-hidden line-clamp-3 text-left px-4">${msg}</p>`;
    container.onclick = () => {
        container.remove()
    }

    document.body.appendChild(container);

    setTimeout(() => container.remove(), 5000); // Auto-remove after 5 seconds
    } else return;
};

console.error = (...args) => {
    try {
        if (!args || args.length === 0) {
            throw new Error('No error message provided');
        }
        
        const message = args.join(' ');
        
        originalConsoleError(...args);
        
        if (message) {
            showErrorPopup(message);
        } else {
            throw new Error('Error message is empty');
        }
    } catch (error) {
        originalConsoleError('An error occurred in console.error override:', error);
    }
};
