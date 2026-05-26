import { defineConfig } from "vite";

const phasermsg = () => {
    return {
        buildEnd() {
            process.stdout.write(`✨ Done ✨\n`);
        },
        buildStart() {
            process.stdout.write(`Building for production...\n`);
        },
        name: "phasermsg",
    };
};

export default defineConfig({
    base: "./",
    build: {
        minify: "terser",
        rollupOptions: {
            output: {
                manualChunks: {
                    phaser: ["phaser"],
                },
            },
        },
        terserOptions: {
            compress: {
                passes: 2,
            },
            format: {
                comments: false,
            },
            mangle: true,
        },
    },
    logLevel: "warning",
    plugins: [phasermsg()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "../src"),
        },
    },
    server: {
        port: 8080,
    },
});
