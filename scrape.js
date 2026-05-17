const https = require('https');

const options = {
    hostname: 'www.knowledgeplatform.com.pk',
    port: 443,
    path: '/',
    method: 'GET',
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5'
    }
};

const req = https.request(options, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        const urls = new Set();
        const regex = /["'](https?:\/\/[^"'\s]+\.(?:jpg|jpeg|png|gif|mp4|webm))["']/gi;
        let match;
        while ((match = regex.exec(data)) !== null) {
            urls.add(match[1]);
        }
        console.log("EXTRACTED MEDIA:");
        console.log(Array.from(urls).join('\n'));
    });
});

req.on('error', (e) => {
    console.error(e);
});
req.end();
