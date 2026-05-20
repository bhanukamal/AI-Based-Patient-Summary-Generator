
import http from 'http';

const data = JSON.stringify({
    patientName: "John Doe",
    roomNumber: "101",
    clinicalStatus: "Stable, resting comfortably."
});

const options = {
    hostname: '127.0.0.1',
    port: 3000,
    path: '/api/generate-summary',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`StatusCode: ${res.statusCode}`);
    let body = '';
    res.on('data', (d) => {
        body += d;
    });
    res.on('end', () => {
        console.log('Response:', body);
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
});

req.write(data);
req.end();
