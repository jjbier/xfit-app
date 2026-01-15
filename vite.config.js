import { defineConfig, normalizePath } from "vite";
import symfonyPlugin from "vite-plugin-symfony";
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';
export default defineConfig({
    plugins: [
        tsconfigPaths(),
        react(),
        symfonyPlugin(),
    ],
    resolve: {
        alias: {
            components: "/assets/components",
            data: "/assets/data",
            helpers: "/assets/helpers",
            hooks: "/assets/hooks",
            images: "/assets/images",
            layouts: "/assets/layouts",
            lib: "/assets/lib",
            pages: "/assets/pages",
            routes: "/assets/routes",
            reducers: "/assets/reducers",
            types: "/assets/types",
            providers: "/assets/providers",
            theme: "/assets/theme",
            '@': normalizePath(resolve(__dirname, 'assets')),
        }
    },
    build: {
        rollupOptions: {
            input: {
                app: "./assets/main.tsx"
            },
        }
    },
    compilerOptions: {
        baseUrl: ".",
        "paths": {
            "assets/*": ["./assets/*"],
        }
    },
    optimizeDeps: {
        //Set to true to force dependency pre-bundling.
        force: true,
    },
});
