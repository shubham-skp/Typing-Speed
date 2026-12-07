import { useEffect, useState } from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Input } from "@/components/ui/input";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSingleContext } from "@/contexts/SingleContext";
import Timer from "@/components/singleplayer/Timer";

function Singleplayer() {
    const {
        textStyle,
        setTextStyle,
        source,
        setSource,
        effectiveTime,
        setEffectiveTime,
        startTimer,
        setTimer,
    } = useSingleContext();

    const [timerMode, setTimerMode] = useState("30");
    const [customTime, setCustomTime] = useState("");

    const handleTextStyle = (selectedStyle) => {
        setTextStyle(selectedStyle);
        setTimer(true);
    };

    useEffect(() => {
        setEffectiveTime(timerMode === "custom" ? customTime : timerMode);
    }, [timerMode, customTime])

    // console.log(effectiveTime);

    return (
        <div className="dark flex flex-col bg-muted min-h-screen items-center">
            <div className="flex gap-6">
                {/* Source Selection Group */}
                <ToggleGroup
                    className="p-3 text-foreground bg-card rounded-2xl mt-15"
                    size="lg"
                    variant="outline"
                    value={[source]}
                    onValueChange={(newValue) => {
                        if (newValue.length > 0) setSource(newValue[0]);
                    }}
                >
                    <ToggleGroupItem value="random">Random</ToggleGroupItem>
                    <ToggleGroupItem value="quotes">Quotes</ToggleGroupItem>
                </ToggleGroup>

                {/* Text Style Group */}
                {source === "random" && (
                    <ToggleGroup
                        className="p-3 text-foreground bg-card rounded-2xl mt-15"
                        multiple
                        size="lg"
                        variant="outline"
                        onValueChange={handleTextStyle}
                    >
                        <ToggleGroupItem value="punc">
                            Punctuation
                        </ToggleGroupItem>
                        <ToggleGroupItem value="nums">Numbers</ToggleGroupItem>
                    </ToggleGroup>
                )}

                {/* Time Selection Group */}

                <ToggleGroup>
                    
                </ToggleGroup>
                <ToggleGroup
                    className="p-3 text-foreground bg-card rounded-2xl mt-15"
                    size="lg"
                    variant="outline"
                    value={[timerMode]}
                    onValueChange={(newValue) => {
                        if (newValue.length > 0) setTimerMode(newValue[0]);
                    }}
                >
                    <ToggleGroupItem value="15">15</ToggleGroupItem>
                    <ToggleGroupItem value="30">30</ToggleGroupItem>
                    <ToggleGroupItem value="60">60</ToggleGroupItem>
                    <ToggleGroupItem
                        value="custom"
                        className="aria-pressed:bg-card"
                    >
                        {timerMode === "custom" ? (
                            <Input
                                placeholder="eg. 120"
                                className="h-6 w-auto min-w-[6ch] max-w-28 border-0 bg-transparent px-1.5 py-0 text-sm shadow-none focus-visible:ring-0 field-sizing-content placeholder:text-muted-foreground/70"
                                value={customTime}
                                autoFocus
                                onChange={(e) => {
                                    if (/\d*$/.test(e.target.value)) {
                                        setCustomTime(e.target.value);
                                    }
                                }}
                            />
                        ) : (
                            "Custom"
                        )}
                    </ToggleGroupItem>
                </ToggleGroup>
            </div>
            <div className="flex">
                <Timer />
                {startTimer && (
                    <Button
                        onClick={() => {
                            setTimer(false);
                        }}
                        className="text-foreground/70 text-2xl gap-2 m-7 p-3 bg-card rounded-2xl h-14 hover:bg-foreground/5"
                    >
                        <RotateCcw size="30" /> <p>Restart</p>
                    </Button>
                )}
            </div>
        </div>
    );
}

export default Singleplayer;
