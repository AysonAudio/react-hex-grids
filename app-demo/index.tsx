"use strict";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TestHexGrid from "./test-hex.tsx";

const root = createRoot(document.getElementById("react-root") as HTMLElement);

root.render(
    <StrictMode>
        <>
            <TestHexGrid hexGridSprite="sprites/hex-dirt.svg" hexTokenSprite="sprites/hex-grass.svg" />
        </>
    </StrictMode>,
);
