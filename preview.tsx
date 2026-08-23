import React from "react"
import { createRoot } from "react-dom/client"
import Strinker from "./strinker"

createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <Strinker />
    </React.StrictMode>
)