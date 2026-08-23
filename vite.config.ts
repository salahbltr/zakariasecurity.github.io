import { defineConfig } from "vite"
import { fileURLToPath, URL } from "node:url"

export default defineConfig({
    base: "/zakariasecurity.github.io/",
    resolve: {
        alias: {
            framer: fileURLToPath(new URL("./framer-preview.ts", import.meta.url)),
        },
    },
})