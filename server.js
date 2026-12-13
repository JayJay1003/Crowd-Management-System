const express = require('express');
const SerialPort = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.static('public'));

const PORT = 3000;
const BAUD_RATE = 9600;

let currentCount = 0;
const MAX_CAPACITY = 10;

// Find and open Arduino serial port
const port = new SerialPort.SerialPort({
  path: 'COM3', // Change to your Arduino port (COM3, COM4, etc. on Windows; /dev/ttyUSB0 on Linux)
  baudRate: BAUD_RATE,
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\n' }));

parser.on('data', (data) => {
  if (data.startsWith('COUNT:')) {
    currentCount = parseInt(data.substring(6));
    console.log('People count:', currentCount);
  }
});

port.on('error', (err) => {
  console.error('Serial port error:', err);
});

// API endpoint to get current count
app.get('/api/count', (req, res) => {
  res.json({
    count: currentCount,
    capacity: MAX_CAPACITY,
    overcrowded: currentCount >= MAX_CAPACITY,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});