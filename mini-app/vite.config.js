import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
	plugins: [react(), tailwindcss()],
	server: {
		proxy: {
			"/kis": {
				target: "https://kis.vgltu.ru",
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/kis/, ""),
			},
		},
	},
});
