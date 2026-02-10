import React from "react";

export default function Button({
    children,
    type = "button",
    bgColor = "bg-[var(--accent)] hover:bg-[var(--accent-strong)]",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--ring)] ${bgColor} ${textColor} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}