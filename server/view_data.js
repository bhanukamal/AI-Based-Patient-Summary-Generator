
import http from 'http';

const options = {
    hostname: '127.0.0.1',
    port: 3000,
    path: '/api/handoffs',
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
};

const req = http.request(options, (res) => {
    let body = '';
    res.on('data', (d) => {
        body += d;
    });
    res.on('end', () => {
        try {
            const data = JSON.parse(body);
            console.log("=== STORED HANDOFFS ===");
            console.log(JSON.stringify(data, null, 2));
            console.log("=======================");
        } catch (e) {
            console.log("Raw Response:", body);
        }
    });
});

req.on('error', (error) => {
    console.error('Error fetching data:', error);
});

req.end();
