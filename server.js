const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// 🔐 USUARIO E SENHA FIXO NO CODIGO
const USER = "vitor";
const PASS = "123456";

const server = http.createServer((req, res) => {

    if (req.url === '/lista') {

        const auth = req.headers.authorization;

        if (!auth) {
            res.writeHead(401, {
                'WWW-Authenticate': 'Basic realm="IPTV Server"',
                'Content-Type': 'text/plain'
            });
            return res.end('Autenticação necessária.');
        }

        const base64Credentials = auth.split(' ')[1];
        const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
        const [user, pass] = credentials.split(':');

        // 🔐 Verificação direto no código
        if (user !== USER || pass !== PASS) {
            res.writeHead(401, {
                'WWW-Authenticate': 'Basic realm="IPTV Server"',
                'Content-Type': 'text/plain'
            });
            return res.end('Usuário ou senha incorretos.');
        }

        const filePath = path.join(__dirname, 'lista.m3u8');

        if (!fs.existsSync(filePath)) {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            return res.end('Arquivo lista.m3u8 não encontrado.');
        }

        res.writeHead(200, {
            'Content-Type': 'application/x-mpegURL',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'no-cache'
        });

        fs.createReadStream(filePath).pipe(res);

    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Servidor IPTV rodando 🚀');
    }

});

server.listen(PORT, '0.0.0.0', () => {
    console.log("=================================");
    console.log("✅ Servidor iniciado com login!");
    console.log("🌐 Acesse:");
    console.log("👉 http://192.168.0.8:8080/lista");
    console.log("📺 Ou direto no player:");
    console.log("👉 http://vitor:123456@192.168.0.8:8080/lista");
    console.log("=================================");
});