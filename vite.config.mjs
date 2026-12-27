import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// src/vue/<이름>/main.js → src/assets/js/vue/<이름>.js (자동 생성). 이후 11ty가 assets와 함께 복사
// 여러 데모가 같이 쓰는 Vue 본체는 runtime.js 하나로 나뉨
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      gsap: fileURLToPath(new URL("./src/vue/gsap.js", import.meta.url)),
    },
  },
  build: {
    outDir: "src/assets/js/vue",
    // 다시 빌드할 때 폴더를 비우면 11ty가 복사할 파일이 잠깐 사라지므로 덮어쓰기만 함
    emptyOutDir: false,
    modulePreload: false,
    rollupOptions: {
      input: {
        tabs: "src/vue/tabs/main.js",
        modal: "src/vue/modal/main.js",
      },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "runtime.js",
      },
    },
  },
});
