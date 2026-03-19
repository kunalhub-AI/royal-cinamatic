"use client";

import { useState, useEffect } from 'react';

export default function SplashScreen() {
    const [isFadingOut, setIsFadingOut] = useState(false);

    useEffect(() => {
        // The animation is 2s, we wait 1s, then start fading out.
        const timer = setTimeout(() => {
            setIsFadingOut(true);
        }, 3000); // Start fade-out after 3 seconds
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-1000 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}
        >
            <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl lg:text-8xl w-max mx-auto overflow-hidden whitespace-nowrap border-r-4 animate-typing-hero">
                SK Cinematic
            </h1>
        </div>
    );
}
