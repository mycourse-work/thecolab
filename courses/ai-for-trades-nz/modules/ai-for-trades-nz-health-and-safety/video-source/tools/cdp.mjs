// Minimal zero-dependency Chrome DevTools Protocol driver (node >= 22: built-in WebSocket + fetch).
// Serves the film root over HTTP, launches headless Chromium and opens film pages you can render in.
//   CHROME=<binary>          default: newest Playwright chromium in ~/.cache/ms-playwright; a headless-shell binary also works
//   CHROME_GL=off|swiftshader|egl   off (default) = --disable-gpu, 2D only and fastest;
//                            swiftshader = software WebGL on any host; egl = real GPU (omarchy)
//   TMPDIR=/dev/shm          the browser profile goes there (keeps renders off the disk)
//   CDP_CONSOLE=1            echo page console.log lines
// From dronetrust-rules-60/svg-src/tools/cdp.mjs (zero-dep driver) + colab-news-kev (--headless=new, GL flags).
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, normalize, resolve } from 'node:path';

const MIME = {
	'.html': 'text/html; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.mjs': 'text/javascript; charset=utf-8',
	'.css': 'text/css',
	'.json': 'application/json',
	'.woff2': 'font/woff2',
	'.ttf': 'font/ttf',
	'.otf': 'font/otf',
	'.png': 'image/png',
	'.jpg': 'image/jpeg',
	'.jpeg': 'image/jpeg',
	'.webp': 'image/webp',
	'.svg': 'image/svg+xml',
	'.glb': 'model/gltf-binary',
	'.gltf': 'model/gltf+json',
	'.bin': 'application/octet-stream',
	'.ktx2': 'image/ktx2',
	'.hdr': 'application/octet-stream',
	'.wasm': 'application/wasm',
	'.wav': 'audio/wav',
	'.mp4': 'video/mp4',
};

// The film root (parent of tools/): pages open /src/index.html and can fetch ../assets, ../audio.
export const FILM_ROOT = resolve(new URL('..', import.meta.url).pathname);

export async function serve(root = FILM_ROOT, port = 0) {
	const srv = createServer(async (req, res) => {
		const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
		const file = join(root, p.endsWith('/') ? p + 'index.html' : p);
		if (!file.startsWith(root)) return res.writeHead(403), res.end();
		try {
			const body = await readFile(file);
			res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
			res.end(body);
		} catch {
			res.writeHead(404);
			res.end('not found');
		}
	});
	await new Promise((r) => srv.listen(port, '127.0.0.1', r));
	return { url: `http://127.0.0.1:${srv.address().port}`, close: () => srv.close() };
}

// any installed Playwright Chromium (the version number changes with playwright updates), newest first
const PW = `${process.env.HOME}/.cache/ms-playwright`;
const pwDirs = (pre) => { try { return readdirSync(PW).filter((d) => d.startsWith(pre)).sort().reverse().map((d) => `${PW}/${d}`); } catch { return []; } };
const DEFAULT_CHROME = [
	...pwDirs('chromium-').map((d) => `${d}/chrome-linux64/chrome`),
	...pwDirs('chromium_headless_shell-').map((d) => `${d}/chrome-headless-shell-linux64/chrome-headless-shell`),
	'/usr/bin/chromium',
].find((p) => existsSync(p));

export function glFlags(mode = process.env.CHROME_GL || 'off') {
	if (mode === 'swiftshader') return ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
	if (mode === 'egl') return ['--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu-rasterization'];
	return ['--disable-gpu'];
}

export async function launch(o = {}) {
	const bin = process.env.CHROME || DEFAULT_CHROME;
	if (!bin) throw new Error('no Chromium: set CHROME=/path/to/chrome');
	const userDir = await mkdtemp(join(tmpdir(), 'ms-chrome-'));
	const headless = /headless[-_]shell/.test(bin) ? [] : ['--headless=new'];
	const proc = spawn(
		bin,
		[
			...headless,
			'--remote-debugging-port=0',
			`--user-data-dir=${userDir}`,
			'--no-first-run',
			'--renderer-process-limit=2',
			'--no-default-browser-check',
			'--hide-scrollbars',
			'--mute-audio',
			'--force-device-scale-factor=1',
			'--disable-background-timer-throttling',
			'--disable-renderer-backgrounding',
			'--disable-backgrounding-occluded-windows',
			'--no-sandbox', // Ubuntu userns restriction; we only load our own localhost page
			'--font-render-hinting=none',
			...glFlags(o.gl),
			'about:blank',
		],
		{ stdio: ['ignore', 'ignore', 'pipe'] },
	);
	const wsUrl = await new Promise((res, rej) => {
		let buf = '';
		const to = setTimeout(() => rej(new Error(`chromium did not start: ${buf.slice(-400)}`)), 30000);
		proc.stderr.on('data', (d) => {
			buf += d;
			const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
			if (m) clearTimeout(to), res(m[1]);
		});
		proc.on('exit', (c) => rej(new Error(`chromium exited ${c}: ${buf.slice(-400)}`)));
	});
	const port = new URL(wsUrl).port;
	const browser = await connect(wsUrl);
	return {
		browser,
		async newPage(w = 1080, h = 1920) {
			const { targetId } = await browser.send('Target.createTarget', { url: 'about:blank' });
			const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
			const page = await connect(list.find((x) => x.id === targetId).webSocketDebuggerUrl);
			await page.send('Page.enable');
			await page.send('Runtime.enable');
			page.size = (w2, h2) => page.send('Emulation.setDeviceMetricsOverride', { width: w2, height: h2, deviceScaleFactor: 1, mobile: false });
			await page.size(w, h);
			page.goto = async (url) => {
				const loaded = page.once('Page.loadEventFired');
				await page.send('Page.navigate', { url });
				await loaded;
			};
			page.eval = async (expr) => {
				const r = await page.send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
				if (r.exceptionDetails) throw new Error((r.exceptionDetails.exception?.description || JSON.stringify(r.exceptionDetails)).slice(0, 1200));
				return r.result.value;
			};
			// Render frame t and return it as PNG bytes (the canvas itself, independent of the viewport).
			page.frame = async (t) => {
				const url = await page.eval(`(async () => { await window.renderAt(${t}); return document.getElementById('c').toDataURL('image/png'); })()`);
				return Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
			};
			return page;
		},
		async close() {
			try {
				await Promise.race([browser.send('Browser.close'), new Promise(r => setTimeout(r, 2000))]);
			} catch {}
			browser.close();
			proc.kill();
			await rm(userDir, { recursive: true, force: true }).catch(() => {});
		},
	};
}

// Open the film in capture mode and wait for __ready (fonts, beats.json, FILM.load, frame 0).
// qs: extra query string, e.g. 'samples=4&fast=8&aspect=16x9'. Returns { page, info }.
export async function filmPage(chrome, srv, qs = '') {
	const page = await chrome.newPage();
	await page.goto(`${srv.url}/src/index.html?capture=1${qs ? '&' + qs : ''}`);
	await page.eval(`(async () => { while (!window.__ready) await new Promise((r) => setTimeout(r, 10)); await window.__ready; return 1; })()`);
	const info = await page.eval('window.FILM_INFO()');
	await page.size(info.W, info.H);
	return { page, info };
}

export const arg = (args, k, d) => {
	const i = args.indexOf(k);
	return i >= 0 ? args[i + 1] : d;
};

async function connect(url) {
	const ws = new WebSocket(url);
	await new Promise((r, j) => {
		ws.onopen = r;
		ws.onerror = j;
	});
	let id = 0;
	const pending = new Map();
	const waiters = new Map();
	ws.onclose = () => { for (const {rej} of pending.values()) rej(new Error('DevTools connection closed')); pending.clear(); };
	ws.onmessage = (ev) => {
		const msg = JSON.parse(ev.data);
		if (msg.id && pending.has(msg.id)) {
			const { res, rej } = pending.get(msg.id);
			pending.delete(msg.id);
			msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
		} else if (msg.method && waiters.has(msg.method)) {
			for (const w of waiters.get(msg.method)) w(msg.params);
			waiters.delete(msg.method);
		} else if (msg.method === 'Runtime.consoleAPICalled') {
			const s = msg.params.args.map((a) => a.value ?? a.description).join(' ');
			if (process.env.CDP_CONSOLE || msg.params.type === 'error') console.error('[page]', s);
		} else if (msg.method === 'Runtime.exceptionThrown') {
			console.error('[page exception]', msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text);
		}
	};
	return {
		send(method, params = {}) {
			return new Promise((res, rej) => {
				const i = ++id;
				pending.set(i, { res, rej });
				ws.send(JSON.stringify({ id: i, method, params }));
			});
		},
		once(method) {
			return new Promise((r) => {
				if (!waiters.has(method)) waiters.set(method, []);
				waiters.get(method).push(r);
			});
		},
		close: () => ws.close(),
	};
}
