import http from "node:http";
import fs from "node:fs";
import zlib from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "site");
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".framercms": "application/octet-stream",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const server = http.createServer((req, res) => {
  const u = new URL(req.url, `http://127.0.0.1:${PORT}`);
  const clean = decodeURIComponent(u.pathname);
  // Dossier de travail dev (_review) : jamais servi en production
  if (clean === "/_review" || clean.startsWith("/_review/")) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not Found");
  }
  let filePath = path.join(ROOT, clean === "/" ? "index.html" : clean.replace(/^\/+/, ""));

  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, "index.html");
  }
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found: " + clean);
  }

  const ext = path.extname(filePath).toLowerCase();
  const ct = MIME[ext] || "application/octet-stream";

  // Support Framer CMS byte-range multi-slice query parameter (?range=start-end,start-end)
  const rangeParam = u.searchParams.get("range");
  if (rangeParam && ext === ".framercms") {
    const buf = fs.readFileSync(filePath);
    const slices = [];
    for (const part of rangeParam.split(",")) {
      const [sStr, eStr] = part.trim().split("-");
      const start = Number(sStr);
      const end = Number(eStr);
      if (Number.isFinite(start) && Number.isFinite(end) && end >= start && start >= 0) {
        slices.push(buf.subarray(start, Math.min(buf.length, end + 1)));
      }
    }
    const payload = Buffer.concat(slices);
    res.writeHead(200, {
      "Content-Type": ct,
      "Content-Length": payload.length,
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache",
    });
    return res.end(payload);
  }

  // Variantes pré-générées opt/ pour les URLs Framer ?scale-down-to=512 ou ?width=1024
  if (ext === ".jpg" || ext === ".jpeg" || ext === ".png") {
    const demanded = Number(u.searchParams.get("scale-down-to") || u.searchParams.get("width") || 0);
    if (Number.isFinite(demanded) && demanded > 0) {
      const base = path.basename(filePath, ext);
      const variantPath = path.join(path.dirname(filePath), "opt", `${base}-${demanded}${ext}`);
      if (fs.existsSync(variantPath)) {
        const webpPath = path.join(path.dirname(filePath), "opt", "webp", `${base}-${demanded}.webp`);
        const acceptWebp = (req.headers.accept || "").includes("image/webp");
        const servePath = acceptWebp && fs.existsSync(webpPath) ? webpPath : variantPath;
        const vstat = fs.statSync(servePath);
        res.writeHead(200, {
          "Content-Type": servePath.endsWith(".webp") ? "image/webp" : ct,
          "Content-Length": vstat.size,
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=31536000, immutable",
        });
        return fs.createReadStream(servePath).pipe(res);
      }
    }
  }

  const stat = fs.statSync(filePath);
  const headers = { "Content-Type": ct, "Access-Control-Allow-Origin": "*" };
  // Assets Framer à nom hashé : cache long immutable (change de nom à chaque contenu)
  if (clean.startsWith("/palmera/") && (clean.includes("/assets/") || clean.includes("/images/") || clean.includes("/sites/") || clean.includes("/modules/") || clean.includes("/cms/") || /\.(woff2|mjs)$/.test(clean))) {
    headers["Cache-Control"] = "public, max-age=31536000, immutable";
  }
  const acceptsGzip = (req.headers["accept-encoding"] || "").includes("gzip");
  const compressible = [".html", ".css", ".js", ".mjs", ".json", ".svg", ".txt", ".xml"].includes(ext);
  if (acceptsGzip && compressible && stat.size > 1024) {
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    res.writeHead(200, headers);
    return fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
  }
  headers["Content-Length"] = stat.size;
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, () => {
  console.log(`FRAMER_CLONE_SERVER_READY http://localhost:${PORT}/`);
});
