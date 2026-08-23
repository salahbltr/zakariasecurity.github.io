import { defineConfig } from "vite"
import { fileURLToPath, URL } from "node:url"

export default defineConfig({
    resolve: {
        alias: {
            framer: fileURLToPath(new URL("./framer-preview.ts", import.meta.url)),
        },
    },
})