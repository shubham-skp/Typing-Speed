import { Button } from "./components/ui/button";
import { useNavigate } from "react-router-dom";
import Typewriter from "./components/Typewriter";

function App() {
    const navigate = useNavigate();

    const single = () => navigate("/singleplayer");
    const multi = () => navigate("/multiplayer");

    return (
        <div className="dark flex min-h-screen flex-col items-center justify-around bg-background p-6 text-foreground">
            <h1 className="font-press-start text-center text-6xl pt-20 leading-[1.2]">
                TYPING SPEED <br /> ARENA
            </h1>

            <Typewriter />

            <div className="flex w-full max-w-90 pb-20 flex-col gap-4">
                <Button
                    onClick={single}
                    size="lg"
                    className="rounded-none border-2 border-white bg-white font-ibm-plex text-2xl tracking-wide text-black hover:bg-neutral-300 h-14"
                >
                    SINGLEPLAYER
                </Button>
                <Button
                    onClick={multi}
                    size="lg"
                    className="rounded-none border-2 border-white bg-transparent font-ibm-plex text-2xl tracking-wide text-white hover:bg-white hover:text-black h-14"
                >
                    MULTIPLAYER
                </Button>
            </div>
        </div>
    );
}

export default App;
