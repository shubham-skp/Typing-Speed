import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Route, Routes } from "react-router-dom";
import Singleplayer from "./pages/Singleplayer";
import Multiplayer from "./pages/Multiplayer";
import { SingleContextProvider } from "./contexts/SingleContext";
import { MultiContextProvider } from "./contexts/MultiConext";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <main>
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route
                        path="/singleplayer"
                        element={
                            <SingleContextProvider>
                                <Singleplayer />
                            </SingleContextProvider>
                        }
                    />
                    <Route
                        path="/multiplayer"
                        element={
                            <MultiContextProvider>
                                <Multiplayer />
                            </MultiContextProvider>
                        }
                    />
                </Routes>
            </main>
        </BrowserRouter>
    </StrictMode>,
);
