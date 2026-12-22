const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const FRONTEND = path.join(__dirname, '..', 'frontend');
const doctors = [
  { id: 1, name: 'Dr. Asha Mehta', speciality: 'General physician' },
  { id: 2, name: 'Dr. Rohan Iyer', speciality: 'Cardiologist' },
  { id: 3, name: 'Dr. Sara Khan', speciality: 'Paediatrician' }
];
const appointments = []; // kept in memory, cleared on restart
const files = {
  '/': ['index.html', 'text/html'],
  '/style.css': ['style.css', 'text/css'],
  '/app.js': ['app.js', 'text/javascript']
};

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/api/doctors' && req.method === 'GET') return send(res, 200, doctors);

  if (url === '/api/appointments' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 10000) req.destroy();
    });
    req.on('end', () => {
      try {
        const { name, phone, doctorId, date } = JSON.parse(body);
        const doctor = doctors.find(d => d.id === Number(doctorId));
        if (!name || !phone || !date || !doctor) {
          return send(res, 400, { error: 'Please fill in all fields.' });
        }
        const booking = { id: appointments.length + 1, name, phone, date, doctor: doctor.name };
        appointments.push(booking);
        send(res, 201, booking);
      } catch {
        send(res, 400, { error: 'Invalid request.' });
      }
    });
    return;
  }

  if (!Object.hasOwn(files, url)) return send(res, 404, { error: 'Not found' });
  const [file, type] = files[url];
  res.writeHead(200, { 'Content-Type': type + '; charset=utf-8' });
  fs.createReadStream(path.join(FRONTEND, file)).pipe(res);
}).listen(PORT, () => console.log(`OLEDE running at http://localhost:${PORT}`));
