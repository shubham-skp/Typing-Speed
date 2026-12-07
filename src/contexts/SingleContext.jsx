import { createContext, useContext, useState, useEffect } from "react";

const SingleConext = createContext();

const useSingleContext = () => useContext(SingleConext);

function SingleContextProvider({ children }) {
    const [textStyle, setTextStyle] = useState([]);
    const [source, setSource] = useState("random");
    const [effectiveTime, setEffectiveTime] = useState(0);
    const [startTimer, setTimer] = useState(false);

    const value = {
        textStyle, setTextStyle,
        source, setSource,
        effectiveTime, setEffectiveTime,
        startTimer, setTimer
    };
    
    return <SingleConext.Provider value={value}>{children}</SingleConext.Provider>
}

export {SingleContextProvider, useSingleContext}