import { Clock } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useSingleContext } from "@/contexts/SingleContext";

function parseTime(val) {
    const parsed = parseInt(val, 10);
    return isNaN(parsed) || parsed < 0 ? 0 : parsed;
}

function formatTime(seconds) {
    const totalSeconds = isNaN(seconds) ? 0 : seconds;
    const minutes = Math.floor(totalSeconds / 60);
    const remainingSeconds = totalSeconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}

function Timer() {
    const { effectiveTime, startTimer } = useSingleContext();
    const [timer, setTimer] = useState(() => parseTime(effectiveTime));

    useEffect(() => {
        if (!startTimer) {
            setTimer(parseTime(effectiveTime));
        }
    }, [effectiveTime, startTimer]);

    useEffect(() => {
        if (!startTimer || timer <= 0) return;

        const id = setInterval(() => {
            setTimer((prev) => {
                if (prev <= 1) {
                    clearInterval(id);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(id);
    }, [startTimer, timer]);

    return (
        <div
            className={cn(
                "flex gap-2 text-2xl items-center text-foreground/70 font-bold m-7 p-3 bg-card rounded-2xl",
            )}
        >
            <Clock size={30} />
            <span>{formatTime(timer)}</span>
        </div>
    );
}

export default Timer;
