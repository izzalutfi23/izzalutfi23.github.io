import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

/**
 * GitHub Pages tidak punya fallback SPA. Saat URL seperti /portfolio di-refresh,
 * server mencari file /portfolio/index.html dan mengembalikan 404.
 *
 * Dengan menyalin hasil build index.html menjadi 404.html, GitHub Pages akan
 * menyajikan aplikasi React untuk path apa pun. React Router lalu membaca
 * location.pathname dan me-render halaman yang sesuai.
 *
 * File ini sengaja dibuat dari dist/index.html (bukan dari public/) supaya
 * referensi ke asset ber-hash hasil build ikut tersalin.
 */
const dist = resolve(process.cwd(), "dist");
const indexPath = resolve(dist, "index.html");
const notFoundPath = resolve(dist, "404.html");

if (!existsSync(indexPath)) {
  console.error(`[make-404] dist/index.html tidak ditemukan. Jalankan build terlebih dahulu.`);
  process.exit(1);
}

copyFileSync(indexPath, notFoundPath);
console.log("[make-404] dist/404.html berhasil dibuat dari dist/index.html");