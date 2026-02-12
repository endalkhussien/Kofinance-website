"use client";

import React from "react";

interface GridBackgroundProps {
    className?: string; // Allow custom classNames (e.g., for positioning)
    lineColor?: string; // Allow customizing the line color
    children?: React.ReactNode;
}

export function GridBackground({ className = "", lineColor = "rgba(22, 163, 74, 0.1)", children }: GridBackgroundProps) {
    return (
        <div className={`absolute inset-0 z-0 h-full w-full bg-transparent overflow-hidden pointer-events-none ${className}`}>
            {/* Grid Pattern */}
            <div
                className="absolute h-full w-full"
                style={{
                    backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(circle at 50% 50%, black 40%, transparent 100%)',
                    WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 40%, transparent 100%)'
                }}
            />
            {/* Optional: subtle noise or extra glow can be added here if needed */}
            {children}
        </div>
    );
}
