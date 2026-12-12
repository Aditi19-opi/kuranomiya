import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        about: resolve(__dirname, "about.html"),
        gold: resolve(__dirname, "gold.html"),
        price: resolve(__dirname, "price.html"),
        achieve: resolve(__dirname, "achieve.html"),
        contact: resolve(__dirname, "contact.html"),
      },
    },
  },
});
