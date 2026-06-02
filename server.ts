import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import AdmZip from "adm-zip";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Endpoint to download ZIP of the workspace
  app.get("/api/download-zip", (req, res) => {
    try {
      console.log("Iniciando compressão do site em arquivo ZIP...");
      const zip = new AdmZip();
      const workspaceDir = process.cwd();

      // Recursive addition function that skips build targets and node modules
      const addDirToZip = (currentDir: string, zipSubDir: string) => {
        const items = fs.readdirSync(currentDir);
        for (const item of items) {
          if (
            item === "node_modules" ||
            item === "dist" ||
            item === ".git" ||
            item === ".next" ||
            item === ".cache" ||
            item === "package-lock.json"
          ) {
            continue;
          }
          const fullPath = path.join(currentDir, item);
          const stat = fs.statSync(fullPath);
          if (stat.isDirectory()) {
            addDirToZip(fullPath, zipSubDir ? path.join(zipSubDir, item) : item);
          } else {
            zip.addLocalFile(fullPath, zipSubDir);
          }
        }
      };

      addDirToZip(workspaceDir, "");

      const buffer = zip.toBuffer();
      
      console.log(`ZIP criado com sucesso! Tamanho: ${(buffer.length / 1024 / 1024).toFixed(2)} MB`);

      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": "attachment; filename=civa-clube-veiculos-antigos.zip",
        "Content-Length": buffer.length,
        "Cache-Control": "no-cache"
      });
      res.end(buffer);
    } catch (err: any) {
      console.error("Erro ao gerar zip:", err);
      res.status(500).json({ error: "Erro ao gerar arquivo compactado: " + err.message });
    }
  });

  // API Health Indicator
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
