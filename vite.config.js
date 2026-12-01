import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        tesGsap: resolve(__dirname, "tes-gsap.html"),
      },
    },
  },
});
