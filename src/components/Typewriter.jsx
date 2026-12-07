import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_LINES = [
    "Every keystroke counts. Every second matters.",
    "Type your way to the top.",
];

export default function Typewriter({
    lines = DEFAULT_LINES,
    speed = 50,
    lineDelay = 400,
    className,
}) {
    const [displayed, setDisplayed] = useState(() => lines.map(() => ""));
    const [lineIndex, setLineIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDone, setDone] = useState(false);

    useEffect(() => {
        if (isDone) return;
        if (lineIndex >= lines.length) {
            setDone(true);
            return;
        }

        const currentText = lines[lineIndex];

        if (charIndex < currentText.length) {
            const t = setTimeout(() => {
                setDisplayed((prev) => {
                    const next = [...prev];
                    next[lineIndex] = currentText.slice(0, charIndex + 1);
                    return next;
                });
                setCharIndex((c) => c + 1);
            }, speed);
            return () => clearTimeout(t);
        }

        if (lineIndex < lines.length - 1) {
            const t = setTimeout(() => {
                setLineIndex((i) => i + 1);
                setCharIndex(0);
            }, lineDelay);
            return () => clearTimeout(t);
        }

        setDone(true);
    }, [charIndex, lineIndex, isDone, lines, speed, lineDelay]);

    return (
        <div className="p-20 text-muted-foreground">
            <p
                className={cn("text-lg text-center min-h-14", className)}
                aria-live="polite"
                aria-label={lines.join(" ")}
            >
                {displayed.map((text, i) => (
                    <span key={i} className={i > 0 ? "block" : undefined}>
                        {text}
                        {!isDone && lineIndex === i && (
                            <span
                                className="inline-block w-0.5 h-[1.1em] -mb-1 ml-0.5 bg-foreground animate-[caret-blink_1s_step-end_infinite]"
                                aria-hidden="true"
                            />
                        )}
                        {isDone && i === lines.length - 1 && (
                            <span
                                className="inline-block w-0.5 h-[1.1em] -mb-1 ml-0.5 bg-foreground animate-[caret-blink_1s_step-end_infinite]"
                                aria-hidden="true"
                            />
                        )}
                    </span>
                ))}
            </p>
        </div>
    );
}
