import React from "react";

const Modal = ({ isModelOpen, setIsModelOpen, children }) => {
    if (!isModelOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-50 flex min-h-screen items-center justify-center overflow-y-auto bg-gray-800/75 px-4 py-6 sm:px-6"
            onClick={() => setIsModelOpen(false)}
        >
            <div 
                className="relative my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full text-2xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
                    onClick={() => setIsModelOpen(false)}
                >
                    &times;
                </button>

                {children}
            </div>
        </div>
    );
};

export default Modal;
