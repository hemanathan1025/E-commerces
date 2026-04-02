import { FaCheckCircle } from "react-icons/fa";

const positionClasses = {
    "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
    "bottom-left": "bottom-6 left-4 md:left-6",
    "bottom-right": "bottom-6 right-4 md:right-6",
    center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

const ToastMessage = ({ message, position = "bottom-center" }) => {
    if (!message) {
        return null;
    }

    const placement = positionClasses[position] || positionClasses["bottom-center"];

    return (
        <div
            className={`pointer-events-none fixed z-[100] w-[calc(100%-2rem)] max-w-md animate-[fadeIn_0.25s_ease-out] ${placement}`}
        >
            <div className="overflow-hidden rounded-2xl border border-emerald-200/80 bg-white/95 shadow-[0_22px_60px_-24px_rgba(5,150,105,0.45)] backdrop-blur-md">
                <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-lime-400 to-emerald-300" />
                <div className="flex items-start gap-3 px-4 py-3">
                    <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <FaCheckCircle className="text-lg" />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
                            Updated
                        </p>
                        <p className="text-sm font-medium leading-6 text-gray-800">
                            {message}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ToastMessage;
