/**
 * 자이로디펜스 — Godot Web Build Loader Stub
 *
 * 실제 Godot 웹 빌드가 완료되면 이 파일은 Godot가 생성하는
 * index.js 로 교체됩니다. 현재는 placeholder 상태 표시만 합니다.
 */
(function () {
    'use strict';

    const REQUIRED_FILES = ['index.pck', 'index.wasm'];
    const statusEl = document.getElementById('status');

    async function checkBuildReady() {
        const results = await Promise.all(
            REQUIRED_FILES.map(async (file) => {
                try {
                    const res = await fetch(file, { method: 'HEAD' });
                    if (!res.ok) return { file, ready: false };
                    const len = parseInt(res.headers.get('content-length') || '0', 10);
                    return { file, ready: len > 0 };
                } catch {
                    return { file, ready: false };
                }
            })
        );

        const allReady = results.every((r) => r.ready);

        if (allReady) {
            statusEl.textContent = '✅ 빌드 파일 감지 — 곧 Godot 로더로 교체하세요';
            statusEl.style.color = '#00ff88';
        } else {
            const missing = results.filter((r) => !r.ready).map((r) => r.file);
            statusEl.textContent = `⏳ 빌드 대기 중 — 누락: ${missing.join(', ')}`;
        }
    }

    checkBuildReady();
})();
