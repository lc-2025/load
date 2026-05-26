import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    base: "./",
    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    phaser: ["phaser"],
                },
            },
        },
    },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "../src"),
        },
    },
    server: {
        host: true,
        port: 8080,
    },
});
