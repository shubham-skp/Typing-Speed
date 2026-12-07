import { createContext, useContext, useState, useEffect } from "react";

const MultiConext = createContext();

const useMultiContext = () => useContext(MultiConext);

function MultiContextProvider({ children }) { 
    const value = {};

    return <MultiConext.Provider value={value}>{children}</MultiConext.Provider>
}

export {MultiContextProvider, useMultiContext}