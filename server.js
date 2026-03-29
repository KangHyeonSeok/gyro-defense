const express = require('express');
const path = require('path');

const PORT = 3001;
const app = express();

// Godot WASM requires SharedArrayBuffer → COOP/COEP headers
app.use((req, res, next) => {
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
    res.setHeader('Cross-Origin-Embedder-Policy', 'require-corp');
    next();
});

// 정적 파일 서빙
app.use(express.static(path.join(__dirname), {
    setHeaders(res, filePath) {
        const ext = path.extname(filePath).toLowerCase();
        if (ext === '.wasm') res.setHeader('Content-Type', 'application/wasm');
        if (ext === '.pck') res.setHeader('Content-Type', 'application/octet-stream');
    }
}));

app.listen(PORT, () => {
    console.log(`자이로디펜스 서버 실행 중 → http://localhost:${PORT}`);
});
