const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const HTTP_PORT = process.env.PORT_HTTP || 3000;
const WS_PORT = process.env.PORT_WS || 8080;

const app = express();
app.use(cors());
app.use(express.static(__dirname));

app.get('/health', (req, res) => res.json({ ok: true }));

const httpServer = http.createServer(app);

httpServer.listen(HTTP_PORT, () => {
	console.log(`HTTP server listening on http://localhost:${HTTP_PORT}`);
});

const wss = new WebSocket.Server({ port: WS_PORT });
const recordingsDir = path.join(__dirname, 'recordings');
try { fs.mkdirSync(recordingsDir, { recursive: true }); } catch (e) {}

wss.on('listening', () => console.log(`WebSocket server listening on ws://localhost:${WS_PORT}`));

wss.on('connection', (socket, req) => {
	const clientAddr = req && req.socket ? req.socket.remoteAddress : 'unknown';
	console.log('WS client connected:', clientAddr);

	socket.on('message', (data, isBinary) => {
		if (isBinary) {
			const filename = `${Date.now()}-${Math.random().toString(36).slice(2,8)}.webm`;
			const filepath = path.join(recordingsDir, filename);
			fs.writeFile(filepath, data, (err) => {
				if (err) {
					console.error('Failed to save chunk:', err);
					try { socket.send(JSON.stringify({ error: 'save_failed' })); } catch (e) {}
				} else {
					console.log('Saved recording:', filepath);
					try { socket.send(JSON.stringify({ saved: filename })); } catch (e) {}
				}
			});
		} else {
			const text = data.toString();
			try {
				const obj = JSON.parse(text);
				console.log('WS text message:', obj);
			} catch (err) {
				console.log('WS text message:', text);
			}
		}
	});

	socket.on('close', () => console.log('WS client disconnected:', clientAddr));
	socket.on('error', (err) => console.error('WS error:', err));
});

