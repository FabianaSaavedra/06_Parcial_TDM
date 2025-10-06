const http = require("http"); 
const path = require("path"); 
const fs = require("fs"); 
const PORT = 3000;
const PUBLIC_PATH = path.join(__dirname, "..", "public");
const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    let filePath = req.url === "/" ? "index.html" : req.url;
    const exname = path.extname(filePath);
    mimeTypes = {
        ".html": "text/html",
        ".css": "text/css", 
        ".js": "text/javascript",
        ".json": "application/json",
        ".png": "image/png", 
        ".jpg": "image/jpg",
        ".gif": "image/gif"
    };
    const fullPath = path.join(PUBLIC_PATH, filePath);
    fs.readFile(fullPath, (err, content) => {
        if (err) { 
            res.writeHead(err.code === "ENOEN" ? 404 : 500);
            res.end(err.code === "ENOEN" ? "404 Ruta no encontrada" : `Error: ${err.code}`);
        }else { 
            res.writeHead(200, {
                "Content-type": mimeTypes[exname] || "text/plain"
            });

            res.end(content);
        }

    });
});
server.listen(PORT, "localhost", () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
});